// POST /api/auth/refresh
import { NextRequest, NextResponse } from 'next/server';
import { refreshAccessToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const refreshToken = req.cookies.get('refresh_token')?.value;
    
    if (!refreshToken) {
      return NextResponse.json(
        { success: false, error: { code: 'NO_REFRESH_TOKEN', message: 'No refresh token provided' } },
        { status: 401 }
      );
    }
    
    const authResponse = await refreshAccessToken(refreshToken);
    
    if (!authResponse) {
      return NextResponse.json(
        { success: false, error: { code: 'INVALID_REFRESH_TOKEN', message: 'Invalid or expired refresh token' } },
        { status: 401 }
      );
    }
    
    // Set new cookies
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
    console.error('Token refresh error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'An error occurred during token refresh' } },
      { status: 500 }
    );
  }
}
