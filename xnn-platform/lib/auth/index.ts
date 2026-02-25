// Authentication utilities
import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify, JWTPayload } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import { User, Role, Permission, AuthResponse, LoginCredentials, RegisterData } from '@/types';

// Constants
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'your-secret-key-change-in-production'
);

const REFRESH_SECRET = new TextEncoder().encode(
  process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-change-in-production'
);

const ACCESS_TOKEN_EXPIRY = '15m'; // 15 minutes
const REFRESH_TOKEN_EXPIRY = '7d'; // 7 days

// Password hashing
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// JWT Token generation
export async function generateAccessToken(user: User): Promise<string> {
  const token = await new SignJWT({
    userId: user.id,
    email: user.email,
    role: user.role?.slug,
    permissions: user.role?.permissions,
    clearanceLevel: user.clearanceLevel,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(ACCESS_TOKEN_EXPIRY)
    .setSubject(user.id)
    .sign(JWT_SECRET);
  
  return token;
}

export async function generateRefreshToken(userId: string): Promise<string> {
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(REFRESH_TOKEN_EXPIRY)
    .setSubject(userId)
    .sign(REFRESH_SECRET);
  
  return token;
}

// JWT Token verification
export async function verifyAccessToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch (error) {
    return null;
  }
}

export async function verifyRefreshToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, REFRESH_SECRET);
    return payload;
  } catch (error) {
    return null;
  }
}

// Cookie helpers
export function setAuthCookies(accessToken: string, refreshToken: string): void {
  const cookieStore = cookies();
  
  cookieStore.set('access_token', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 15 * 60, // 15 minutes
    path: '/',
  });
  
  cookieStore.set('refresh_token', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60, // 7 days
    path: '/',
  });
}

export function clearAuthCookies(): void {
  const cookieStore = cookies();
  cookieStore.delete('access_token');
  cookieStore.delete('refresh_token');
}

export function getAccessTokenFromCookies(): string | undefined {
  const cookieStore = cookies();
  return cookieStore.get('access_token')?.value;
}

export function getRefreshTokenFromCookies(): string | undefined {
  const cookieStore = cookies();
  return cookieStore.get('refresh_token')?.value;
}

// Get current user from request
export async function getCurrentUser(req?: NextRequest): Promise<User | null> {
  let token: string | undefined;
  
  if (req) {
    // Get from request headers (API routes)
    const authHeader = req.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      // Get from cookies
      token = req.cookies.get('access_token')?.value;
    }
  } else {
    // Get from cookies (Server Components)
    token = getAccessTokenFromCookies();
  }
  
  if (!token) return null;
  
  const payload = await verifyAccessToken(token);
  if (!payload?.userId) return null;
  
  // Fetch user from database
  const result = await query<User>(
    `SELECT u.*, r.id as "roleId", r.name as "roleName", r.slug as "roleSlug", 
            r.permissions as "rolePermissions", r.level as "roleLevel"
     FROM users u
     JOIN roles r ON u.role_id = r.id
     WHERE u.id = $1 AND u.is_active = true AND u.deleted_at IS NULL`,
    [payload.userId]
  );
  
  if (result.rows.length === 0) return null;
  
  const user = result.rows[0];
  return {
    ...user,
    role: {
      id: user.roleId,
      name: user.roleName,
      slug: user.roleSlug,
      permissions: user.rolePermissions,
      level: user.roleLevel,
    },
  } as User;
}

// Check permissions
export function hasPermission(user: User, permission: Permission): boolean {
  if (!user.role?.permissions) return false;
  if (user.role.permissions.includes('*')) return true;
  return user.role.permissions.includes(permission);
}

export function hasAnyPermission(user: User, permissions: Permission[]): boolean {
  return permissions.some(p => hasPermission(user, p));
}

export function hasAllPermissions(user: User, permissions: Permission[]): boolean {
  return permissions.every(p => hasPermission(user, p));
}

// Check clearance level
export function hasClearance(user: User, requiredLevel: number): boolean {
  return user.clearanceLevel >= requiredLevel;
}

// Role checks
export function isAdmin(user: User): boolean {
  return user.role?.slug === 'admin' || user.role?.slug === 'super_admin';
}

export function isEditor(user: User): boolean {
  return isAdmin(user) || user.role?.slug === 'editor';
}

export function isJournalist(user: User): boolean {
  return isEditor(user) || user.role?.slug === 'journalist';
}

export function isSubscriber(user: User): boolean {
  return user.subscriptionTier !== 'free';
}

// Login function
export async function login(credentials: LoginCredentials): Promise<AuthResponse | null> {
  // Find user by email
  const result = await query<User>(
    `SELECT u.*, r.id as "roleId", r.name as "roleName", r.slug as "roleSlug",
            r.permissions as "rolePermissions", r.level as "roleLevel"
     FROM users u
     JOIN roles r ON u.role_id = r.id
     WHERE u.email = $1 AND u.is_active = true AND u.deleted_at IS NULL`,
    [credentials.email.toLowerCase()]
  );
  
  if (result.rows.length === 0) return null;
  
  const user = result.rows[0];
  
  // Check if account is locked
  if (user.lockedUntil && new Date(user.lockedUntil) > new Date()) {
    throw new Error('Account is temporarily locked. Please try again later.');
  }
  
  // Verify password
  const isValidPassword = await verifyPassword(credentials.password, user.passwordHash);
  
  if (!isValidPassword) {
    // Increment login attempts
    await query(
      'UPDATE users SET login_attempts = login_attempts + 1 WHERE id = $1',
      [user.id]
    );
    
    // Lock account after 5 failed attempts
    if ((user.loginAttempts || 0) >= 4) {
      const lockUntil = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
      await query(
        'UPDATE users SET locked_until = $1 WHERE id = $2',
        [lockUntil, user.id]
      );
    }
    
    return null;
  }
  
  // Reset login attempts and update last login
  await query(
    'UPDATE users SET login_attempts = 0, locked_until = NULL, last_login_at = CURRENT_TIMESTAMP WHERE id = $1',
    [user.id]
  );
  
  // Generate tokens
  const accessToken = await generateAccessToken(user as User);
  const refreshToken = await generateRefreshToken(user.id);
  
  // Store refresh token in database
  await query(
    `INSERT INTO user_sessions (user_id, token, refresh_token, expires_at)
     VALUES ($1, $2, $3, CURRENT_TIMESTAMP + INTERVAL '7 days')`,
    [user.id, accessToken, refreshToken]
  );
  
  return {
    user: {
      ...user,
      role: {
        id: user.roleId,
        name: user.roleName,
        slug: user.roleSlug,
        permissions: user.rolePermissions,
        level: user.roleLevel,
      },
    } as User,
    accessToken,
    refreshToken,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
  };
}

// Register function
export async function register(data: RegisterData): Promise<AuthResponse | null> {
  // Check if email already exists
  const existingUser = await query(
    'SELECT id FROM users WHERE email = $1 AND deleted_at IS NULL',
    [data.email.toLowerCase()]
  );
  
  if (existingUser.rows.length > 0) {
    throw new Error('Email already registered');
  }
  
  // Hash password
  const passwordHash = await hashPassword(data.password);
  
  // Get default role (subscriber)
  const roleResult = await query('SELECT id FROM roles WHERE slug = $1', ['subscriber']);
  const roleId = roleResult.rows[0]?.id;
  
  // Create user
  const result = await query<User>(
    `INSERT INTO users (email, password_hash, first_name, last_name, role_id, email_verified)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [data.email.toLowerCase(), passwordHash, data.firstName, data.lastName, roleId, false]
  );
  
  const user = result.rows[0];
  
  // TODO: Send verification email
  
  // Generate tokens
  const accessToken = await generateAccessToken(user as User);
  const refreshToken = await generateRefreshToken(user.id);
  
  return {
    user: user as User,
    accessToken,
    refreshToken,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  };
}

// Logout function
export async function logout(userId: string, refreshToken?: string): Promise<void> {
  // Delete session from database
  if (refreshToken) {
    await query('DELETE FROM user_sessions WHERE user_id = $1 AND refresh_token = $2', [userId, refreshToken]);
  } else {
    await query('DELETE FROM user_sessions WHERE user_id = $1', [userId]);
  }
  
  // Clear cookies
  clearAuthCookies();
}

// Refresh token function
export async function refreshAccessToken(refreshToken: string): Promise<AuthResponse | null> {
  // Verify refresh token
  const payload = await verifyRefreshToken(refreshToken);
  if (!payload?.userId) return null;
  
  // Check if refresh token exists in database
  const sessionResult = await query(
    'SELECT * FROM user_sessions WHERE refresh_token = $1 AND expires_at > CURRENT_TIMESTAMP',
    [refreshToken]
  );
  
  if (sessionResult.rows.length === 0) return null;
  
  // Get user
  const result = await query<User>(
    `SELECT u.*, r.id as "roleId", r.name as "roleName", r.slug as "roleSlug",
            r.permissions as "rolePermissions", r.level as "roleLevel"
     FROM users u
     JOIN roles r ON u.role_id = r.id
     WHERE u.id = $1 AND u.is_active = true AND u.deleted_at IS NULL`,
    [payload.userId]
  );
  
  if (result.rows.length === 0) return null;
  
  const user = result.rows[0];
  
  // Generate new tokens
  const newAccessToken = await generateAccessToken(user as User);
  const newRefreshToken = await generateRefreshToken(user.id);
  
  // Update session in database
  await query(
    'UPDATE user_sessions SET token = $1, refresh_token = $2, expires_at = CURRENT_TIMESTAMP + INTERVAL \'7 days\' WHERE refresh_token = $3',
    [newAccessToken, newRefreshToken, refreshToken]
  );
  
  return {
    user: {
      ...user,
      role: {
        id: user.roleId,
        name: user.roleName,
        slug: user.roleSlug,
        permissions: user.rolePermissions,
        level: user.roleLevel,
      },
    } as User,
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  };
}

// Password reset
export async function createPasswordResetToken(email: string): Promise<string | null> {
  const result = await query('SELECT id FROM users WHERE email = $1 AND is_active = true', [email.toLowerCase()]);
  
  if (result.rows.length === 0) return null;
  
  const userId = result.rows[0].id;
  const token = crypto.randomUUID();
  
  await query(
    `INSERT INTO password_resets (user_id, token, expires_at)
     VALUES ($1, $2, CURRENT_TIMESTAMP + INTERVAL '1 hour')`,
    [userId, token]
  );
  
  return token;
}

export async function resetPassword(token: string, newPassword: string): Promise<boolean> {
  const result = await query(
    'SELECT user_id FROM password_resets WHERE token = $1 AND expires_at > CURRENT_TIMESTAMP AND used_at IS NULL',
    [token]
  );
  
  if (result.rows.length === 0) return false;
  
  const userId = result.rows[0].user_id;
  const passwordHash = await hashPassword(newPassword);
  
  await query('UPDATE users SET password_hash = $1 WHERE id = $2', [passwordHash, userId]);
  await query('UPDATE password_resets SET used_at = CURRENT_TIMESTAMP WHERE token = $1', [token]);
  
  return true;
}
