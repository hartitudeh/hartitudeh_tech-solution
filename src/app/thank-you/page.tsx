import React from 'react';
import { getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { ThankYouClient } from '@/components/sections/ThankYouClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Submission Confirmed',
  description: 'Thank you for contacting HARTITUDEH TECH SOLUTIONS.',
  path: '/thank-you',
  noIndex: true,
});

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; ref?: string }>;
}) {
  const { type, ref } = await searchParams;
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <ThankYouClient
        type={type || 'contact'}
        referenceId={ref || ''}
        settings={settings}
      />
    </SiteShell>
  );
}
