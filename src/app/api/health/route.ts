import { NextResponse } from 'next/server';
import { getSqliteClient } from '@/db';
import { handleApiError } from '@/lib/errors';

/**
 * Healthcheck endpoint verifying Node responsiveness and SQLite connectivity.
 */
export async function GET() {
  try {
    getSqliteClient().prepare('SELECT 1').get();
    return NextResponse.json(
      {
        status: 'ok',
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
