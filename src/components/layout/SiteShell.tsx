import React from 'react';
import { getPublishedServices, getSiteSettings } from '@/lib/db/store';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingWidgets } from './FloatingWidgets';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const services = getPublishedServices();
  const settings = getSiteSettings();

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <Header services={services} settings={settings} />
      <main id="main-content">{children}</main>
      <Footer services={services} settings={settings} />
      <FloatingWidgets settings={settings} />
    </>
  );
}
