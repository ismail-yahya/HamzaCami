import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import { handleApiError } from '@/lib/errors';
import { requireAdminSession } from '@/services/auth/admin-auth';
import { LocalizedStringSchema } from '@/services/domain/locale-fallback';
import { deleteStoredImage } from '@/services/media/image-service';

const UpdateScholarSchema = z.object({
  name: LocalizedStringSchema.optional(),
  image: z.string().trim().min(1).nullable().optional(),
  displayOrder: z.number().int().min(0).optional(),
});

/** Updates an existing visiting guest scholar. */
export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const previous = scholarsRepo.findById(id);
    const body = (await request.json()) as unknown;
    const parsed = UpdateScholarSchema.parse(body);

    const scholar = scholarsRepo.update(id, parsed);

    if (
      previous?.image &&
      parsed.image !== undefined &&
      parsed.image !== previous.image
    ) {
      deleteStoredImage(previous.image);
    }

    revalidatePath('/', 'layout');
    return NextResponse.json({ scholar }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

/** Deletes a visiting guest scholar and cleans up its uploaded photo. */
export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const deleted = scholarsRepo.deleteById(id);
    deleteStoredImage(deleted.image);
    revalidatePath('/', 'layout');
    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
