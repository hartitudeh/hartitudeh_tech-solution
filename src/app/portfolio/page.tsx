import React from 'react';
import { getPublishedProjects, getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { PortfolioGalleryClient } from '@/components/sections/PortfolioGalleryClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Portfolio & Case Studies',
  description:
    'Explore HARTITUDEH TECH SOLUTIONS project showcases across Web Development, Branding, Graphics, Video Editing, Print Publishing, and IT Consultancy.',
  path: '/portfolio',
});

export default function PortfolioPage() {
  const projects = getPublishedProjects();
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <PortfolioGalleryClient projects={projects} settings={settings} />
    </SiteShell>
  );
}
