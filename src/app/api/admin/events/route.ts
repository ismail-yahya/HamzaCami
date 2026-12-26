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

const CreateEventSchema = z.object({
  title: LocalizedStringSchema,
  speakerName: LocalizedStringSchema,
  shortNote: LocalizedStringSchema,
  speakerImage: z.string().trim().min(1).nullable().optional(),
  startsAtIso: z.string().datetime({ offset: true }),
  recordedVideoUrl: SafeHttpUrlSchema.nullable().optional(),
  isPublished: z.boolean().optional(),
});

/** Lists all guest events for the admin console. */
export async function GET() {
  try {
    await requireAdminSession();
    const events = eventsRepo.findAll();
    return NextResponse.json({ events }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

/** Creates a new guest event and revalidates the public layout cache. */
export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
    const body = (await request.json()) as unknown;
    const parsed = CreateEventSchema.parse(body);

    const event = eventsRepo.create({
      ...parsed,
      startsAtEpoch: Date.parse(parsed.startsAtIso),
    });

    revalidatePath('/', 'layout');
    return NextResponse.json({ event }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
