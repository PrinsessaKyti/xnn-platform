// POST /api/auth/login
import { NextRequest, NextResponse } from 'next/server';
import { login } from '@/lib/auth';
import { loginSchema } from '@/lib/utils/validation';
import { rateLimit } from '@/lib/middleware/rateLimit';
import { ZodError } from 'zod';

export async function POST(req: NextRequest) {
  // Apply rate limiting
  const rateLimitResponse = await rateLimit('auth')(req);
  if (rateLimitResponse) return rateLimitResponse;

  try {
    const body = await req.json();
    
    // Validate input
    const validatedData = loginSchema.parse(body);
    
    // Attempt login
    const authResponse = await login(validatedData);
    
    if (!authResponse) {
      return NextResponse.json(
        { success: false, error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' } },
        { status: 401 }
      );
    }
    
    // Set cookies
    const { setAuthCookies } = await import('@/lib/auth');
    setAuthCookies(authResponse.accessToken, authResponse.refreshToken);
    
    return NextResponse.json({
      success: true,
      data: {
        user: authResponse.user,
        expiresAt: authResponse.expiresAt,
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: error.errors } },
        { status: 400 }
      );
    }
    
    if (error instanceof Error && error.message.includes('locked')) {
      return NextResponse.json(
        { success: false, error: { code: 'ACCOUNT_LOCKED', message: error.message } },
        { status: 423 }
      );
    }
    
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'An error occurred during login' } },
      { status: 500 }
    );
  }
}
