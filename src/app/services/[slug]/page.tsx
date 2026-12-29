import React from 'react';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getPublishedProjects,
  getPublishedServiceBySlug,
  getSiteSettings,
} from '@/lib/db/store';
import { buildPageMetadata, buildServiceJsonLd } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { ServiceDetailClient } from '@/components/sections/ServiceDetailClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getPublishedServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found',
      description: 'Requested service page was not found.',
      path: `/services/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: service.seo.metaTitle || service.title,
    description: service.seo.metaDescription || service.intro,
    path: `/services/${service.slug}`,
    ogImage: service.heroImage,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === 'tech-academy') {
    redirect('/academy');
  }

  const service = getPublishedServiceBySlug(slug);
  if (!service) notFound();

  const settings = getSiteSettings();
  const relatedProjects = getPublishedProjects().filter(
    (p) => p.serviceSlug === service.slug
  );
  const serviceJsonLd = buildServiceJsonLd(service, settings);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailClient
        service={service}
        relatedProjects={relatedProjects}
        settings={settings}
      />
    </SiteShell>
  );
}
