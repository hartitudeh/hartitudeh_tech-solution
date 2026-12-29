'use client';

import React, { useEffect } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { muiTheme } from '@/styles/theme';
import { tokens } from '@/styles/tokens';
import { GlobalStyles } from '@/styles/GlobalStyles';

export function AppProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 48,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <AppRouterCacheProvider options={{ key: 'mui' }}>
      <MuiThemeProvider theme={muiTheme}>
        <StyledThemeProvider theme={tokens}>
          <GlobalStyles />
          {children}
        </StyledThemeProvider>
      </MuiThemeProvider>
    </AppRouterCacheProvider>
  );
}
