import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/errors';
import {
  clearAdminSessionCookie,
  requireAdminSession,
} from '@/services/auth/admin-auth';

/**
 * Clears the active admin session cookie.
 */
export async function POST() {
  try {
    await requireAdminSession();
    await clearAdminSessionCookie();
    return NextResponse.json({ authenticated: false }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
