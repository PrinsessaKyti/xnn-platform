// Authentication and authorization middleware
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, hasPermission, hasClearance } from '@/lib/auth';
import { Permission } from '@/types';

// Public routes that don't require authentication
const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/articles',
  '/article/',
  '/world',
  '/business',
  '/tech',
  '/science',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/faq',
  '/api/auth/',
  '/api/articles/public',
  '/api/categories',
  '/api/regions',
  '/api/tags',
  '/api/broadcast/schedule',
  '/api/game/',
  '/_next/',
  '/favicon.ico',
  '/images/',
  '/uploads/',
];

// Check if route is public
function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route)
  );
}

// Main auth middleware
export async function authMiddleware(req: NextRequest): Promise<NextResponse | null> {
  const { pathname } = req.nextUrl;
  
  // Allow public routes
  if (isPublicRoute(pathname)) {
    return null;
  }
  
  // Check for authenticated user
  const user = await getCurrentUser(req);
  
  if (!user) {
    // Redirect to login for protected routes
    if (pathname.startsWith('/admin') || pathname.startsWith('/dashboard')) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    
    // Return 401 for API routes
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
        { status: 401 }
      );
    }
    
    return null;
  }
  
  // Check admin routes
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    if (!hasPermission(user, 'manage:users')) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json(
          { success: false, error: { code: 'FORBIDDEN', message: 'Admin access required' } },
          { status: 403 }
        );
      }
      return NextResponse.redirect(new URL('/', req.url));
    }
  }
  
  // Check editor routes
  if (pathname.startsWith('/editor') || pathname.startsWith('/api/editor')) {
    if (!hasPermission(user, 'create:article')) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json(
          { success: false, error: { code: 'FORBIDDEN', message: 'Editor access required' } },
          { status: 403 }
        );
      }
      return NextResponse.redirect(new URL('/', req.url));
    }
  }
  
  // Check intelligence routes
  if (pathname.startsWith('/intel') || pathname.startsWith('/api/intel')) {
    if (!hasClearance(user, 1)) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json(
          { success: false, error: { code: 'FORBIDDEN', message: 'Clearance required' } },
          { status: 403 }
        );
      }
      return NextResponse.redirect(new URL('/', req.url));
    }
  }
  
  // Add user info to request headers for downstream use
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-user-id', user.id);
  requestHeaders.set('x-user-role', user.role?.slug || '');
  requestHeaders.set('x-user-clearance', user.clearanceLevel.toString());
  
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

// Permission check middleware factory
export function requirePermission(permission: Permission) {
  return async (req: NextRequest): Promise<NextResponse | null> => {
    const user = await getCurrentUser(req);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
        { status: 401 }
      );
    }
    
    if (!hasPermission(user, permission)) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Permission denied' } },
        { status: 403 }
      );
    }
    
    return null;
  };
}

// Multiple permissions check
export function requireAnyPermission(...permissions: Permission[]) {
  return async (req: NextRequest): Promise<NextResponse | null> => {
    const user = await getCurrentUser(req);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
        { status: 401 }
      );
    }
    
    const hasAny = permissions.some(p => hasPermission(user, p));
    
    if (!hasAny) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Permission denied' } },
        { status: 403 }
      );
    }
    
    return null;
  };
}

// Clearance check middleware
export function requireClearance(level: number) {
  return async (req: NextRequest): Promise<NextResponse | null> => {
    const user = await getCurrentUser(req);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
        { status: 401 }
      );
    }
    
    if (!hasClearance(user, level)) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Insufficient clearance level' } },
        { status: 403 }
      );
    }
    
    return null;
  };
}

// Subscription check middleware
export function requireSubscription(tier: 'premium' | 'enterprise' = 'premium') {
  return async (req: NextRequest): Promise<NextResponse | null> => {
    const user = await getCurrentUser(req);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
        { status: 401 }
      );
    }
    
    const tiers = ['free', 'premium', 'enterprise'];
    const userTierIndex = tiers.indexOf(user.subscriptionTier);
    const requiredTierIndex = tiers.indexOf(tier);
    
    if (userTierIndex < requiredTierIndex) {
      return NextResponse.json(
        { success: false, error: { code: 'PAYMENT_REQUIRED', message: 'Subscription required' } },
        { status: 402 }
      );
    }
    
    return null;
  };
}
