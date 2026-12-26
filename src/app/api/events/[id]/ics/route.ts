import { NextRequest, NextResponse } from 'next/server';
import * as eventsRepo from '@/db/repositories/events-repo';
import { handleApiError, NotFoundError } from '@/lib/errors';
import { generateEventIcs } from '@/services/domain/ics-generator';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

/**
 * Downloads a localized RFC 5545 `.ics` calendar file for a published guest event.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const localeParam = request.nextUrl.searchParams.get('locale');
    const locale: SupportedLocale =
      localeParam === 'tr' || localeParam === 'en' ? localeParam : 'ar';

    const event = eventsRepo.findById(id);
    if (!event || !event.isPublished) {
      throw new NotFoundError('Event not found');
    }

    const ics = generateEventIcs(event, locale);
    return new NextResponse(ics, {
      status: 200,
      headers: {
        'Content-Type': 'text/calendar; charset=utf-8',
        'Content-Disposition': `attachment; filename="hamzacami-event-${id}.ics"`,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
