import { NextResponse } from 'next/server';
import { getPublishedServiceBySlug } from '@/lib/db/store';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const service = getPublishedServiceBySlug(slug);
  if (!service) {
    return NextResponse.json(
      { success: false, error: 'Service not found.' },
      { status: 404 }
    );
  }
  return NextResponse.json({ success: true, data: service });
}
