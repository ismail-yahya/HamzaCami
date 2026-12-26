import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import * as settingsRepo from '@/db/repositories/settings-repo';
import { handleApiError } from '@/lib/errors';
import { requireAdminSession } from '@/services/auth/admin-auth';
import { SafeHttpUrlSchema } from '@/services/domain/locale-fallback';

const UpdateSettingsSchema = z.object({
  fajrIqamaOffset: z.number().int().min(0).max(90).optional(),
  dhuhrIqamaOffset: z.number().int().min(0).max(60).optional(),
  asrIqamaOffset: z.number().int().min(0).max(60).optional(),
  maghribIqamaOffset: z.number().int().min(0).max(60).optional(),
  ishaIqamaOffset: z.number().int().min(0).max(60).optional(),
  phoneNumber: z.string().trim().max(40).optional(),
  whatsappUrl: z.union([z.literal(''), SafeHttpUrlSchema]).optional(),
  email: z.union([z.literal(''), z.string().trim().email()]).optional(),
  socialLinks: z.record(z.string(), SafeHttpUrlSchema).optional(),
  impactStats: z
    .record(z.string(), z.union([z.string(), z.number()]))
    .optional(),
});

/** Reads singleton site settings for the admin console. */
export async function GET() {
  try {
    await requireAdminSession();
    const settings = settingsRepo.getSettings();
    return NextResponse.json({ settings }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

/** Updates singleton site settings and revalidates cached public pages. */
export async function PUT(request: NextRequest) {
  try {
    await requireAdminSession();
    const body = (await request.json()) as unknown;
    const parsed = UpdateSettingsSchema.parse(body);
    const settings = settingsRepo.updateSettings(parsed);
    revalidatePath('/', 'layout');
    return NextResponse.json({ settings }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
