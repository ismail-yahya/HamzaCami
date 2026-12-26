import fs from 'node:fs';
import { NextRequest, NextResponse } from 'next/server';
import { handleApiError, NotFoundError } from '@/lib/errors';
import { resolveSafeUploadPath } from '@/services/media/image-service';

/**
 * Streams a validated UUID `.webp` image from `UPLOADS_DIR` with immutable caching.
 */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ filename: string }> },
) {
  try {
    const { filename } = await context.params;
    const filePath = resolveSafeUploadPath(filename);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundError('Image not found');
    }

    const data = fs.readFileSync(filePath);
    return new NextResponse(data, {
      status: 200,
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
