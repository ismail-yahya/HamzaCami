import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import * as submissionsRepo from '@/db/repositories/submissions-repo';
import { handleApiError } from '@/lib/errors';
import { logger } from '@/lib/logger';

const CreateSubmissionSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  contactInfo: z.string().trim().min(5).max(160),
  requestCategory: z.string().trim().min(1).max(60),
  message: z.string().trim().min(5).max(2000),
  submittedLocale: z.enum(['ar', 'tr', 'en']).default('ar'),
});

/**
 * Creates a public registration or contact submission.
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as unknown;
    const parsed = CreateSubmissionSchema.parse(body);
    const created = submissionsRepo.create(parsed);

    logger.info('submissions', 'Public submission created', {
      id: created.id,
      requestCategory: parsed.requestCategory,
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
