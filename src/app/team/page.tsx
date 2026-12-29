import React from 'react';
import { getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { TeamPageClient } from '@/components/sections/TeamPageClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Our Team & Leadership',
  description:
    'Meet the Founder, engineers, designers, AI & cybersecurity specialists, video directors, and Tech Academy educators behind HARTITUDEH TECH SOLUTIONS.',
  path: '/team',
  ogImage: '/assets/ceo-pelumi.jpg',
});

export default function TeamPage() {
  const settings = getSiteSettings();
  return (
    <SiteShell>
      <TeamPageClient settings={settings} />
    </SiteShell>
  );
}
