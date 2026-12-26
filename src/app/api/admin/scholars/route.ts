import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import { handleApiError } from '@/lib/errors';
import { requireAdminSession } from '@/services/auth/admin-auth';
import { LocalizedStringSchema } from '@/services/domain/locale-fallback';

const CreateScholarSchema = z.object({
  name: LocalizedStringSchema,
  image: z.string().trim().min(1).nullable().optional(),
  displayOrder: z.number().int().min(0).optional(),
});

/** Lists all visiting guest scholars for the admin console. */
export async function GET() {
  try {
    await requireAdminSession();
    const scholars = scholarsRepo.findAll();
    return NextResponse.json({ scholars }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

/** Creates a new visiting guest scholar and revalidates public pages. */
export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
    const body = (await request.json()) as unknown;
    const parsed = CreateScholarSchema.parse(body);

    const scholar = scholarsRepo.create(parsed);

    revalidatePath('/', 'layout');
    return NextResponse.json({ scholar }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
