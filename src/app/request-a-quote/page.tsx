import React from 'react';
import { getPublishedServices, getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { QuotePageClient } from '@/components/forms/QuotePageClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Request a Project Quote',
  description:
    'Request a tailored project quote from HARTITUDEH TECH SOLUTIONS for web development, branding, video editing, printing, or IT consultancy.',
  path: '/request-a-quote',
});

export default async function RequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const services = getPublishedServices();
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <QuotePageClient
        services={services}
        preselectedService={service || ''}
        settings={settings}
      />
    </SiteShell>
  );
}
