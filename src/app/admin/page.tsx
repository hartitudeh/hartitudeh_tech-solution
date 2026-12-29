import React from 'react';
import { redirect } from 'next/navigation';
import { getSessionFromCookies } from '@/lib/auth/crypto';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Admin CMS Dashboard',
  description: 'Content management and enquiry portal for HARTITUDEH TECH SOLUTIONS.',
  path: '/admin',
  noIndex: true,
});

export default async function AdminPage() {
  const session = await getSessionFromCookies();
  if (!session) {
    redirect('/admin/login');
  }
  return <AdminDashboardClient />;
}
