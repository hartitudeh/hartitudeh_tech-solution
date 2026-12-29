import React from 'react';
import { getPublishedCourses, getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { CourseRegisterForm } from '@/components/forms/CourseRegisterForm';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Register Course Interest — Tech Academy',
  description:
    'Register your interest in HARTITUDEH Tech Academy practical courses in coding, graphics design, video editing, Microsoft Office, and branding.',
  path: '/academy/register',
});

export default async function AcademyRegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
  const courses = getPublishedCourses();
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <CourseRegisterForm
        courses={courses}
        preselectedCourse={course || ''}
        settings={settings}
      />
    </SiteShell>
  );
}
