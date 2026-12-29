import React from 'react';
import { getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { LegalPageClient } from '@/components/sections/LegalPageClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy Policy for HARTITUDEH TECH SOLUTIONS explaining enquiry data collection, purpose, retention, and privacy contact routes.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <LegalPageClient
        eyebrow="Legal & Data Protection"
        title="Privacy Policy"
        subtitle="How **HARTITUDEH TECH SOLUTIONS** collects, uses, stores, and protects **enquiry information** submitted through our website."
        sections={[
          {
            heading: '1. Information We Collect',
            body: 'When you submit a **contact form**, **project quote request**, or **Tech Academy course interest form**, we collect only the details you voluntarily provide—such as your name, email address, phone/WhatsApp number, organisation name, project brief, optional attachment metadata, and the page source of your enquiry.',
          },
          {
            heading: '2. How We Use Your Information',
            body: 'We use your contact details strictly to **respond to your enquiry**, prepare requested **project proposals**, share **Tech Academy intake schedules**, and coordinate ongoing client support. We **never sell, rent, or publicly display** your enquiries or uploaded briefs.',
          },
          {
            heading: '3. Data Storage, Security & Retention',
            body: 'Enquiry records are stored securely inside **restricted administrative systems** accessible only to authorised HARTITUDEH TECH SOLUTIONS personnel under **role-based permissions**. We retain records only as long as reasonably necessary to follow up, fulfil services, or meet legal obligations.',
          },
          {
            heading: '4. Analytics & Cookies',
            body: '**Essential cookies** are used solely for secure administrative authentication where applicable. Any optional website analytics are configured to avoid **unnecessary personal data collection**.',
          },
          {
            heading: '5. Your Privacy Rights & Contact Route',
            body: `You may request **access to, correction of, or deletion of** your enquiry records at any time by emailing **${settings.email}** or calling **${settings.primaryPhone}**. Office address: ${settings.address}`,
          },
        ]}
      />
    </SiteShell>
  );
}
