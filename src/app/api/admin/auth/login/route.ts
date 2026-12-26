import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError, UnauthorizedError } from '@/lib/errors';
import { logger } from '@/lib/logger';
import {
  setAdminSessionCookie,
  verifyAdminCredentials,
} from '@/services/auth/admin-auth';

const LoginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

/**
 * Authenticates the single admin user against `.env` credentials.
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as unknown;
    const { username, password } = LoginSchema.parse(body);

    if (!verifyAdminCredentials(username, password)) {
      throw new UnauthorizedError('Invalid username or password');
    }

    await setAdminSessionCookie();
    logger.info('admin-auth', 'Admin login succeeded');
    return NextResponse.json({ authenticated: true }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
