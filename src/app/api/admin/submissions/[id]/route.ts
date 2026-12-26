import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import * as submissionsRepo from '@/db/repositories/submissions-repo';
import { handleApiError } from '@/lib/errors';
import { logger } from '@/lib/logger';
import { requireAdminSession } from '@/services/auth/admin-auth';

const UpdateStatusSchema = z.object({
  status: z.enum(['New', 'Contacted', 'Resolved', 'Archived']),
});

/** Updates the workflow status of a submission. */
export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body = (await request.json()) as unknown;
    const { status } = UpdateStatusSchema.parse(body);
    const submission = submissionsRepo.updateStatus(id, status);
    return NextResponse.json({ submission }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

/** Permanently deletes a submission for KVKK compliance. */
export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    submissionsRepo.deleteById(id);
    logger.info('submissions', 'Submission permanently deleted', { id });
    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
