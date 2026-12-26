import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import * as eventsRepo from '@/db/repositories/events-repo';
import { handleApiError } from '@/lib/errors';
import { requireAdminSession } from '@/services/auth/admin-auth';
import {
  LocalizedStringSchema,
  SafeHttpUrlSchema,
} from '@/services/domain/locale-fallback';
import { deleteStoredImage } from '@/services/media/image-service';

const UpdateEventSchema = z.object({
  title: LocalizedStringSchema.optional(),
  speakerName: LocalizedStringSchema.optional(),
  shortNote: LocalizedStringSchema.optional(),
  speakerImage: z.string().trim().min(1).nullable().optional(),
  startsAtIso: z.string().datetime({ offset: true }).optional(),
  recordedVideoUrl: SafeHttpUrlSchema.nullable().optional(),
  isPublished: z.boolean().optional(),
});

/** Updates an existing guest event. */
export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body = (await request.json()) as unknown;
    const parsed = UpdateEventSchema.parse(body);

    const event = eventsRepo.update(id, {
      ...parsed,
      ...(parsed.startsAtIso
        ? { startsAtEpoch: Date.parse(parsed.startsAtIso) }
        : {}),
    });

    revalidatePath('/', 'layout');
    return NextResponse.json({ event }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

/** Deletes a guest event and cleans up its stored speaker image. */
export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const deleted = eventsRepo.deleteById(id);
    deleteStoredImage(deleted.speakerImage);
    revalidatePath('/', 'layout');
    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
