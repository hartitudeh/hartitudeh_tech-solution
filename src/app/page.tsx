import React from 'react';
import { getPublishedServices, getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { HomePageClient } from '@/components/sections/HomePageClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Hartitudeh Tech Solutions | Bringing Imaginations to Life.',
  description:
    '15 full-spectrum technology & creative divisions: Web & Software Development, Mobile Apps, Branding, Printing (documents, banners, roll-ups & Ikota doorstep delivery), Digital Marketing, AI & Automation, Cybersecurity, Networking, ICT Training, Cloud & DevOps, IT Support, Data Analytics, Video & E-commerce.',
  path: '/',
  ogImage: '/assets/slide-tech.jpg',
});

export default function HomePage() {
  const services = getPublishedServices();
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <HomePageClient services={services} settings={settings} />
    </SiteShell>
  );
}
