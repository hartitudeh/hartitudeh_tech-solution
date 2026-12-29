import type { MetadataRoute } from 'next';
import {
  getPublishedArticles,
  getPublishedCourses,
  getPublishedProjects,
  getPublishedServices,
} from '@/lib/db/store';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/team',
    '/services',
    '/portfolio',
    '/academy',
    '/academy/register',
    '/insights',
    '/contact',
    '/request-a-quote',
    '/privacy-policy',
    '/terms',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }));

  const serviceRoutes = getPublishedServices().map((svc) => ({
    url: `${SITE_URL}/services/${svc.slug}`,
    lastModified: new Date(svc.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const projectRoutes = getPublishedProjects().map((proj) => ({
    url: `${SITE_URL}/portfolio/${proj.slug}`,
    lastModified: new Date(proj.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const courseRoutes = getPublishedCourses().map((course) => ({
    url: `${SITE_URL}/academy/courses/${course.slug}`,
    lastModified: new Date(course.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const articleRoutes = getPublishedArticles().map((art) => ({
    url: `${SITE_URL}/insights/${art.slug}`,
    lastModified: new Date(art.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...courseRoutes,
    ...articleRoutes,
  ];
}
