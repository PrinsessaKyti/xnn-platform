// POST /api/auth/logout
import { NextRequest, NextResponse } from 'next/server';
import { logout, getCurrentUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser(req);
    const refreshToken = req.cookies.get('refresh_token')?.value;
    
    if (user) {
      await logout(user.id, refreshToken);
    }
    
    return NextResponse.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'An error occurred during logout' } },
      { status: 500 }
    );
  }
}
