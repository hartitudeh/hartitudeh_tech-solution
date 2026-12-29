import type { Metadata } from 'next';
import StyledComponentsRegistry from '@/lib/registry/StyledComponentsRegistry';
import { AppProviders } from '@/lib/providers/AppProviders';
import { getSiteSettings } from '@/lib/db/store';
import { buildOrganizationJsonLd } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'HARTITUDEH TECH SOLUTIONS | Bringing Imaginations to Life.',
    template: '%s | HARTITUDEH TECH SOLUTIONS',
  },
  description:
    'A complete technology and creative solutions partner in Ajah, Lagos offering Software & Web Development, Graphics Design & Branding, Video Editing, Printing, Tech Academy & IT Consultancy.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();
  const orgJsonLd = buildOrganizationJsonLd(settings);

  return (
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Playfair+Display:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <StyledComponentsRegistry>
          <AppProviders>{children}</AppProviders>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
