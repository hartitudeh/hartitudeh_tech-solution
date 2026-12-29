import React from 'react';
import { getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { AboutPageClient } from '@/components/sections/AboutPageClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'About HARTITUDEH TECH SOLUTIONS',
  description:
    'Discover the story, leadership, mission, vision, values, milestones, and core capabilities of HARTITUDEH TECH SOLUTIONS—led by Founder & CEO Adeyemi Pelumi Obaloluwa.',
  path: '/about',
  ogImage: '/assets/ceo-pelumi.jpg',
});

export default function AboutPage() {
  const settings = getSiteSettings();
  return (
    <SiteShell>
      <AboutPageClient settings={settings} />
    </SiteShell>
  );
}
