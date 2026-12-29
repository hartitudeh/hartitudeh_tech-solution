import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getPublishedProjectBySlug,
  getPublishedProjects,
  getSiteSettings,
} from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { ProjectDetailClient } from '@/components/sections/ProjectDetailClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: 'Case Study Not Found',
      description: 'Requested portfolio project was not found.',
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${project.title} — Case Study`,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    ogImage: project.coverImage,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);
  if (!project) notFound();

  const settings = getSiteSettings();
  const related = getPublishedProjects()
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

  return (
    <SiteShell>
      <ProjectDetailClient
        project={project}
        related={related}
        settings={settings}
      />
    </SiteShell>
  );
}
