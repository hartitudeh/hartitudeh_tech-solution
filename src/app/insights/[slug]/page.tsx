import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getPublishedArticleBySlug,
  getPublishedArticles,
  getSiteSettings,
} from '@/lib/db/store';
import { buildArticleJsonLd, buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { ArticleDetailClient } from '@/components/sections/ArticleDetailClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'Requested insights article was not found.',
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: article.seo.metaTitle || article.title,
    description: article.seo.metaDescription || article.excerpt,
    path: `/insights/${article.slug}`,
    ogImage: article.coverImage,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) notFound();

  const settings = getSiteSettings();
  const related = getPublishedArticles()
    .filter((a) => a.id !== article.id)
    .slice(0, 2);
  const jsonLd = buildArticleJsonLd(article, settings);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleDetailClient
        article={article}
        related={related}
        settings={settings}
      />
    </SiteShell>
  );
}
