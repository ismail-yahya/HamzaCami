import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import * as submissionsRepo from '@/db/repositories/submissions-repo';
import { handleApiError } from '@/lib/errors';
import { requireAdminSession } from '@/services/auth/admin-auth';

const FilterQuerySchema = z.object({
  category: z.string().trim().min(1).max(60).optional(),
  status: z.enum(['New', 'Contacted', 'Resolved', 'Archived']).optional(),
});

/** Lists registration submissions with optional category and status filters. */
export async function GET(request: NextRequest) {
  try {
    await requireAdminSession();
    const parsed = FilterQuerySchema.parse({
      category: request.nextUrl.searchParams.get('category') ?? undefined,
      status: request.nextUrl.searchParams.get('status') ?? undefined,
    });
    const submissions = submissionsRepo.findFiltered(parsed);
    return NextResponse.json({ submissions }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
