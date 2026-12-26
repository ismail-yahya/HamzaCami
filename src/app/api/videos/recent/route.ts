import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/errors';
import { getRecentVideos } from '@/services/integrations/youtube-rss-adapter';

/**
 * Returns up to 4 recent recorded lectures from the cached YouTube RSS feed.
 */
export async function GET() {
  try {
    const result = await getRecentVideos();
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
