import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { siteSettings, type SiteSettingsRow } from '@/db/schema';
import { NotFoundError } from '@/lib/errors';

/** Domain representation of singleton site settings. */
export interface SiteSettings {
  id: number;
  fajrIqamaOffset: number;
  dhuhrIqamaOffset: number;
  asrIqamaOffset: number;
  maghribIqamaOffset: number;
  ishaIqamaOffset: number;
  phoneNumber: string;
  whatsappUrl: string;
  email: string;
  socialLinks: Record<string, string>;
  impactStats: Record<string, string | number>;
  updatedAt: number;
}

/** Input payload for updating singleton site settings. */
export interface UpdateSiteSettingsInput {
  fajrIqamaOffset?: number;
  dhuhrIqamaOffset?: number;
  asrIqamaOffset?: number;
  maghribIqamaOffset?: number;
  ishaIqamaOffset?: number;
  phoneNumber?: string;
  whatsappUrl?: string;
  email?: string;
  socialLinks?: Record<string, string>;
  impactStats?: Record<string, string | number>;
}

function mapRow(row: SiteSettingsRow): SiteSettings {
  return {
    id: row.id,
    fajrIqamaOffset: row.fajrIqamaOffset,
    dhuhrIqamaOffset: row.dhuhrIqamaOffset,
    asrIqamaOffset: row.asrIqamaOffset,
    maghribIqamaOffset: row.maghribIqamaOffset,
    ishaIqamaOffset: row.ishaIqamaOffset,
    phoneNumber: row.phoneNumber,
    whatsappUrl: row.whatsappUrl,
    email: row.email,
    socialLinks: JSON.parse(row.socialLinksJson) as Record<string, string>,
    impactStats: JSON.parse(row.impactStatsJson) as Record<
      string,
      string | number
    >,
    updatedAt: row.updatedAt,
  };
}

/** Reads the singleton `site_settings` row (`id = 1`). */
export function getSettings(): SiteSettings {
  const row = getDb()
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.id, 1))
    .get();
  if (!row) {
    throw new NotFoundError('Site settings row (id=1) not found');
  }
  return mapRow(row);
}

/** Updates the singleton `site_settings` row (`id = 1`). */
export function updateSettings(input: UpdateSiteSettingsInput): SiteSettings {
  const existing = getSettings();
  const row = getDb()
    .update(siteSettings)
    .set({
      fajrIqamaOffset: input.fajrIqamaOffset ?? existing.fajrIqamaOffset,
      dhuhrIqamaOffset: input.dhuhrIqamaOffset ?? existing.dhuhrIqamaOffset,
      asrIqamaOffset: input.asrIqamaOffset ?? existing.asrIqamaOffset,
      maghribIqamaOffset:
        input.maghribIqamaOffset ?? existing.maghribIqamaOffset,
      ishaIqamaOffset: input.ishaIqamaOffset ?? existing.ishaIqamaOffset,
      phoneNumber: input.phoneNumber ?? existing.phoneNumber,
      whatsappUrl: input.whatsappUrl ?? existing.whatsappUrl,
      email: input.email ?? existing.email,
      socialLinksJson:
        input.socialLinks !== undefined
          ? JSON.stringify(input.socialLinks)
          : JSON.stringify(existing.socialLinks),
      impactStatsJson:
        input.impactStats !== undefined
          ? JSON.stringify(input.impactStats)
          : JSON.stringify(existing.impactStats),
      updatedAt: Date.now(),
    })
    .where(eq(siteSettings.id, 1))
    .returning()
    .get();

  if (!row) {
    throw new NotFoundError('Site settings row (id=1) not found');
  }
  return mapRow(row);
}
