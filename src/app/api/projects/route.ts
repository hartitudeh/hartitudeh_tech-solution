import { NextResponse } from 'next/server';
import { getPublishedProjects } from '@/lib/db/store';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const page = Math.max(1, Number(searchParams.get('page') || 1));
  const limit = Math.min(24, Math.max(1, Number(searchParams.get('limit') || 12)));

  const all = getPublishedProjects(category);
  const start = (page - 1) * limit;
  const items = all.slice(start, start + limit);

  return NextResponse.json({
    success: true,
    data: {
      items,
      total: all.length,
      page,
      limit,
    },
  });
}
