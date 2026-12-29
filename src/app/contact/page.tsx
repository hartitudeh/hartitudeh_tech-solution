import React from 'react';
import { getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { ContactPageClient } from '@/components/forms/ContactPageClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Contact Us',
  description:
    'Contact HARTITUDEH TECH SOLUTIONS in Ikota Villa Estate, Ajah, Lagos. Call, WhatsApp, email, or send a general enquiry.',
  path: '/contact',
});

export default function ContactPage() {
  const settings = getSiteSettings();
  return (
    <SiteShell>
      <ContactPageClient settings={settings} />
    </SiteShell>
  );
}
