import type { Metadata } from 'next';
import type { Article, Course, Service, SiteSettings } from '@/types';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

function cleanPlainText(input: string): string {
  return input.replace(/\*\*([^*]+)\*\*/g, '$1');
}

export function buildPageMetadata({
  title,
  description,
  path = '/',
  ogImage = '/images/hero-studio.jpg',
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const canonicalUrl = new URL(path, SITE_URL).toString();
  const cleanTitle = cleanPlainText(title);
  const cleanDescription = cleanPlainText(description);
  const fullTitle = cleanTitle.includes('HARTITUDEH TECH SOLUTIONS')
    ? cleanTitle
    : `${cleanTitle} | HARTITUDEH TECH SOLUTIONS`;

  return {
    title: fullTitle,
    description: cleanDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: fullTitle,
      description: cleanDescription,
      siteName: 'HARTITUDEH TECH SOLUTIONS',
      locale: 'en_NG',
      images: [
        {
          url: new URL(ogImage, SITE_URL).toString(),
          width: 1200,
          height: 630,
          alt: cleanTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: cleanDescription,
      images: [new URL(ogImage, SITE_URL).toString()],
    },
  };
}

export function buildOrganizationJsonLd(settings: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: settings.companyName,
    slogan: settings.tagline,
    url: SITE_URL,
    email: settings.email,
    telephone: `+234${settings.primaryPhone.replace(/^0/, '')}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ikota Villa Estate, Behind Mega Chicken, Ajah',
      addressLocality: 'Lagos',
      addressRegion: 'Lagos State',
      addressCountry: 'NG',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Nigeria',
    },
  };
}

export function buildServiceJsonLd(service: Service, settings: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.intro,
    provider: {
      '@type': 'Organization',
      name: settings.companyName,
      url: SITE_URL,
    },
    areaServed: 'Lagos, Nigeria',
    url: new URL(`/services/${service.slug}`, SITE_URL).toString(),
  };
}

export function buildCourseJsonLd(course: Course, settings: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.summary,
    provider: {
      '@type': 'Organization',
      name: `${settings.companyName} Tech Academy`,
      url: new URL('/academy', SITE_URL).toString(),
    },
    educationalLevel: course.level,
  };
}

export function buildArticleJsonLd(article: Article, settings: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.author || settings.companyName,
    },
    publisher: {
      '@type': 'Organization',
      name: settings.companyName,
    },
  };
}
