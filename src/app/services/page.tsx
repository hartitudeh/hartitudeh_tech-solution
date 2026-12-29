import React from 'react';
import {
  getPublishedServiceCategories,
  getPublishedServices,
  getSiteSettings,
} from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { ServicesDirectoryClient } from '@/components/sections/ServicesDirectoryClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Services Directory',
  description:
    'Explore HARTITUDEH TECH SOLUTIONS services in Lagos: Software & Web Development, Graphics Design & Branding, Video Editing, Printing, Tech Academy, and IT Consultancy.',
  path: '/services',
});

export default function ServicesPage() {
  const categories = getPublishedServiceCategories();
  const services = getPublishedServices();
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <ServicesDirectoryClient
        categories={categories}
        services={services}
        settings={settings}
      />
    </SiteShell>
  );
}
