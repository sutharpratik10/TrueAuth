
import { NextRequest, NextResponse } from 'next/server';
import { auth } from "@/auth";
import { validateUserAndSession, clearAuthAndRedirect } from '../../../../../middleware';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ exists: false, error: 'Not authenticated' }, { status: 401 });
    }
    const { userId } = await request.json();
    if (session.user.id !== userId) {
      return NextResponse.json({ exists: false, error: 'Unauthorized' }, { status: 403 });
    }
    // Use shared validation logic from middleware
    const sessionToken = request.cookies.get('session-token')?.value || request.cookies.get('next-auth.session-token')?.value;
    const { userExists, sessionValid, user } = await validateUserAndSession(userId, sessionToken);
    if (!userExists || !sessionValid || (user && user.isActive === false)) {
      // Use shared cookie clearing logic
      return await clearAuthAndRedirect(request);
    }
    return NextResponse.json({
      exists: true,
      user: user ? {
        id: user.id,
        email: user.email,
        isEmailVerified: user.isEmailVerified
      } : undefined
    });
  } catch (error) {
    console.error('[API] Error validating user:', error);
    return NextResponse.json(
      { exists: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}