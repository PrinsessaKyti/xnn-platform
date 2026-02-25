// POST /api/auth/register
import { NextRequest, NextResponse } from 'next/server';
import { register } from '@/lib/auth';
import { registerSchema } from '@/lib/utils/validation';
import { rateLimit } from '@/lib/middleware/rateLimit';
import { ZodError } from 'zod';

export async function POST(req: NextRequest) {
  // Apply rate limiting
  const rateLimitResponse = await rateLimit('auth')(req);
  if (rateLimitResponse) return rateLimitResponse;

  try {
    const body = await req.json();
    
    // Validate input
    const validatedData = registerSchema.parse(body);
    
    // Attempt registration
    const authResponse = await register({
      email: validatedData.email,
      password: validatedData.password,
      firstName: validatedData.firstName,
      lastName: validatedData.lastName,
    });
    
    if (!authResponse) {
      return NextResponse.json(
        { success: false, error: { code: 'REGISTRATION_FAILED', message: 'Registration failed' } },
        { status: 500 }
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
    }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: error.errors } },
        { status: 400 }
      );
    }
    
    if (error instanceof Error && error.message.includes('already registered')) {
      return NextResponse.json(
        { success: false, error: { code: 'EMAIL_EXISTS', message: error.message } },
        { status: 409 }
      );
    }
    
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'An error occurred during registration' } },
      { status: 500 }
    );
  }
}
