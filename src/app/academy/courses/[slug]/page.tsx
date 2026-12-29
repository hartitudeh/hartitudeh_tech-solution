import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPublishedCourseBySlug, getSiteSettings } from '@/lib/db/store';
import { buildCourseJsonLd, buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { CourseDetailClient } from '@/components/sections/CourseDetailClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getPublishedCourseBySlug(slug);
  if (!course) {
    return buildPageMetadata({
      title: 'Course Not Found',
      description: 'Requested course page was not found.',
      path: `/academy/courses/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${course.title} — Tech Academy`,
    description: course.summary,
    path: `/academy/courses/${course.slug}`,
    ogImage: course.coverImage,
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getPublishedCourseBySlug(slug);
  if (!course) notFound();

  const settings = getSiteSettings();
  const courseJsonLd = buildCourseJsonLd(course, settings);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <CourseDetailClient course={course} settings={settings} />
    </SiteShell>
  );
}
