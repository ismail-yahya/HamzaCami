import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { getEnv } from '@/lib/env';
import { UnauthorizedError } from '@/lib/errors';

/** Name of the signed admin session cookie. */
export const ADMIN_SESSION_COOKIE_NAME = 'hamza_admin_session';

const SESSION_DURATION_MS = 24 * 60 * 60 * 1000;

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const hashA = sha256Buffer(a);
  const hashB = sha256Buffer(b);
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Verifies submitted admin credentials against `.env` using constant-time SHA-256 comparison.
 */
export function verifyAdminCredentials(
  username: string,
  password: string,
): boolean {
  const env = getEnv();
  const userMatches = timingSafeStringEqual(username, env.ADMIN_USERNAME);
  const passMatches = timingSafeStringEqual(password, env.ADMIN_PASSWORD);
  return userMatches && passMatches;
}

/**
 * Creates a stateless HMAC-SHA256 signed session token valid for 24 hours.
 */
export function signSessionToken(nowMs = Date.now()): string {
  const env = getEnv();
  const expiresAt = nowMs + SESSION_DURATION_MS;
  const payload = Buffer.from(
    JSON.stringify({ sub: 'admin', exp: expiresAt }),
    'utf8',
  ).toString('base64url');

  const signature = crypto
    .createHmac('sha256', env.SESSION_SECRET)
    .update(payload, 'utf8')
    .digest('base64url');

  return `${payload}.${signature}`;
}

/**
 * Verifies an HMAC-SHA256 signed session token and checks expiration.
 */
export function verifySessionToken(
  token: string | undefined,
  nowMs = Date.now(),
): boolean {
  if (!token) {
    return false;
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return false;
  }

  const [payload, signature] = parts;
  if (!payload || !signature) {
    return false;
  }

  const env = getEnv();
  const expectedSig = crypto
    .createHmac('sha256', env.SESSION_SECRET)
    .update(payload, 'utf8')
    .digest('base64url');

  if (!timingSafeStringEqual(signature, expectedSig)) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    ) as { sub?: string; exp?: number };
    return (
      decoded.sub === 'admin' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > nowMs
    );
  } catch {
    return false;
  }
}

/**
 * Sets the `HttpOnly` signed admin session cookie on the current response.
 */
export async function setAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const token = signSessionToken();
  cookieStore.set(ADMIN_SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DURATION_MS / 1000,
  });
}

/**
 * Clears the admin session cookie on the current response.
 */
export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}

/**
 * Returns `true` if the current request carries a valid admin session cookie.
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/**
 * Ensures the current request has a valid admin session, throwing `UnauthorizedError` otherwise.
 */
export async function requireAdminSession(): Promise<void> {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    throw new UnauthorizedError('Admin authentication required');
  }
}
