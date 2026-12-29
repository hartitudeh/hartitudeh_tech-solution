import React from 'react';
import { getSiteSettings } from '@/lib/db/store';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { LegalPageClient } from '@/components/sections/LegalPageClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Terms of Service',
  description:
    'Terms of Service governing website use, project scoping, print/design approvals, and Tech Academy enquiries for HARTITUDEH TECH SOLUTIONS.',
  path: '/terms',
});

export default function TermsPage() {
  const settings = getSiteSettings();

  return (
    <SiteShell>
      <LegalPageClient
        eyebrow="Legal Information"
        title="Terms of Service"
        subtitle="General terms governing your use of the **HARTITUDEH TECH SOLUTIONS** website and **service enquiries**."
        sections={[
          {
            heading: '1. Scope of Website Information',
            body: 'Information published on this website—including **service descriptions**, **portfolio showcases**, and **Tech Academy course outlines**—is provided for general guidance. Final deliverables, timelines, fees, and terms for any engagement are confirmed in a **written proposal or enrolment confirmation**.',
          },
          {
            heading: '2. Quotes, Pricing & Exclusions',
            body: 'Because digital, creative, video, print, and consultancy needs vary by scope, quotes are issued individually after reviewing your **project brief**. Any third-party costs (such as **domain registration, hosting, commercial licences, or delivery logistics**) are stated explicitly in your proposal.',
          },
          {
            heading: '3. Client Approvals & Intellectual Property',
            body: 'Clients are responsible for ensuring they hold rights to any logos, copy, footage, or imagery supplied for a project. We only display **client projects, logos, or testimonials** publicly after receiving **written permission**.',
          },
          {
            heading: '4. Tech Academy Enrolment',
            body: 'Submitting the online course interest form **registers your interest** and does not constitute a binding enrolment or payment. Confirmed **cohort dates**, **approved tuition fees**, and programme policies are communicated directly by our Academy team.',
          },
          {
            heading: '5. Contact Details',
            body: `Questions regarding these terms may be directed to **${settings.companyName}** at **${settings.email}**, **${settings.primaryPhone}**, or ${settings.address}`,
          },
        ]}
      />
    </SiteShell>
  );
}
