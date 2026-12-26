import { NextRequest, NextResponse } from 'next/server';
import { handleApiError, UnsupportedMediaTypeError } from '@/lib/errors';
import { requireAdminSession } from '@/services/auth/admin-auth';
import { processAndStoreImage } from '@/services/media/image-service';

/**
 * Handles authenticated WebP image uploads into `UPLOADS_DIR`.
 */
export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      throw new UnsupportedMediaTypeError('Missing image file field');
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = await processAndStoreImage(buffer);

    return NextResponse.json(
      { filename, url: `/api/uploads/${filename}` },
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
