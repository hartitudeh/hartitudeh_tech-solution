import { NextResponse } from 'next/server';
import { getPublishedArticles } from '@/lib/db/store';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const query = searchParams.get('q') || undefined;
  const articles = getPublishedArticles({ category, query });
  return NextResponse.json({ success: true, data: articles });
}
