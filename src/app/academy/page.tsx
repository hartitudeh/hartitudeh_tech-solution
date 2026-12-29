import React from 'react';
import { getPublishedCourses, getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { AcademyOverviewClient } from '@/components/sections/AcademyOverviewClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Tech Academy & Practical Skills Training in Lagos',
  description:
    'Beginner-friendly hands-on training in coding & web development, graphics design, video editing, Microsoft Office, and brand packaging at HARTITUDEH Tech Academy in Ajah, Lagos.',
  path: '/academy',
});

export default function AcademyPage() {
  const courses = getPublishedCourses();
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <AcademyOverviewClient courses={courses} settings={settings} />
    </SiteShell>
  );
}
