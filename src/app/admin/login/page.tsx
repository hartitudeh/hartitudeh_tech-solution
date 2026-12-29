import React from 'react';
import { redirect } from 'next/navigation';
import { getSessionFromCookies } from '@/lib/auth/crypto';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { AdminLoginClient } from '@/components/admin/AdminLoginClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Staff CMS Sign In',
  description: 'Authorised staff login for HARTITUDEH TECH SOLUTIONS CMS.',
  path: '/admin/login',
  noIndex: true,
});

export default async function AdminLoginPage() {
  const session = await getSessionFromCookies();
  if (session) {
    redirect('/admin');
  }
  return <AdminLoginClient />;
}
