import { NextResponse } from 'next/server';
import { getPublishedArticleBySlug } from '@/lib/db/store';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) {
    return NextResponse.json(
      { success: false, error: 'Article not found.' },
      { status: 404 }
    );
  }
  return NextResponse.json({ success: true, data: article });
}
