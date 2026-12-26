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

const HHmmRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

const CreateSeriesSchema = z
  .object({
    title: LocalizedStringSchema,
    teacherName: LocalizedStringSchema,
    description: LocalizedStringSchema,
    coverImage: z.string().trim().min(1).nullable().optional(),
    dayOfWeek: z.number().int().min(0).max(6),
    timingMode: z.enum(['AfterMaghrib', 'AfterIsha', 'FixedTime']),
    fixedTime: z.string().regex(HHmmRegex).nullable().optional(),
    playlistUrl: SafeHttpUrlSchema.nullable().optional(),
    status: z.enum(['Active', 'Paused', 'Hidden']).optional(),
    displayOrder: z.number().int().min(0).optional(),
  })
  .refine(
    (data) => data.timingMode !== 'FixedTime' || Boolean(data.fixedTime),
    {
      message: 'fixedTime (HH:mm) is required when timingMode is FixedTime',
      path: ['fixedTime'],
    },
  );

/** Lists all lecture series ordered by `displayOrder`. */
export async function GET() {
  try {
    await requireAdminSession();
    const series = seriesRepo.findAll();
    return NextResponse.json({ series }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

/** Creates a new lecture series. */
export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
    const body = (await request.json()) as unknown;
    const parsed = CreateSeriesSchema.parse(body);
    const series = seriesRepo.create(parsed);
    revalidatePath('/', 'layout');
    return NextResponse.json({ series }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
