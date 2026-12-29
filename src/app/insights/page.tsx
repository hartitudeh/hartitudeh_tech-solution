import React from 'react';
import { getPublishedArticles, getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { InsightsListClient } from '@/components/sections/InsightsListClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Insights, Tips & Technology Guides',
  description:
    'Practical articles from HARTITUDEH TECH SOLUTIONS on web development, branding, print quality, IT consultancy, and digital skills training in Lagos.',
  path: '/insights',
});

export default function InsightsPage() {
  const articles = getPublishedArticles();
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <InsightsListClient articles={articles} settings={settings} />
    </SiteShell>
  );
}
