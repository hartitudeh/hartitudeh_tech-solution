import React from 'react';
import { SiteShell } from '@/components/layout/SiteShell';
import { NotFoundClient } from '@/components/sections/NotFoundClient';

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundClient />
    </SiteShell>
  );
}
