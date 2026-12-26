import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import * as seriesRepo from '@/db/repositories/series-repo';
import { handleApiError } from '@/lib/errors';
import { requireAdminSession } from '@/services/auth/admin-auth';
import {
  LocalizedStringSchema,
  SafeHttpUrlSchema,
} from '@/services/domain/locale-fallback';
import { deleteStoredImage } from '@/services/media/image-service';

const HHmmRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

const UpdateSeriesSchema = z.object({
  title: LocalizedStringSchema.optional(),
  teacherName: LocalizedStringSchema.optional(),
  description: LocalizedStringSchema.optional(),
  coverImage: z.string().trim().min(1).nullable().optional(),
  dayOfWeek: z.number().int().min(0).max(6).optional(),
  timingMode: z.enum(['AfterMaghrib', 'AfterIsha', 'FixedTime']).optional(),
  fixedTime: z.string().regex(HHmmRegex).nullable().optional(),
  playlistUrl: SafeHttpUrlSchema.nullable().optional(),
  status: z.enum(['Active', 'Paused', 'Hidden']).optional(),
  displayOrder: z.number().int().min(0).optional(),
});

/** Updates an existing lecture series. */
export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body = (await request.json()) as unknown;
    const parsed = UpdateSeriesSchema.parse(body);
    const series = seriesRepo.update(id, parsed);
    revalidatePath('/', 'layout');
    return NextResponse.json({ series }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

/** Deletes a lecture series and cleans up its stored cover image. */
export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const deleted = seriesRepo.deleteById(id);
    deleteStoredImage(deleted.coverImage);
    revalidatePath('/', 'layout');
    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
