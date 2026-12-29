'use client';

import { createGlobalStyle } from 'styled-components';
import { tokens } from './tokens';

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    border-color: ${tokens.colors.border};
  }

  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-size: 16px;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: ${tokens.fonts.body};
    color: ${tokens.colors.textPrimary};
    background-color: ${tokens.colors.surface};
    line-height: 1.65;
    overflow-x: hidden;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${tokens.fonts.display};
    margin: 0;
    line-height: 1.18;
    letter-spacing: -0.015em;
  }

  p {
    margin: 0;
  }

  p strong {
    font-weight: 600;
    color: ${tokens.colors.textPrimary};
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  button, input, textarea, select {
    font-family: inherit;
  }

  :focus-visible {
    outline: 2px solid ${tokens.colors.royalPurple};
    outline-offset: 2px;
  }

  .skip-to-content {
    position: fixed;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
    z-index: 9999;
  }

  .skip-to-content:focus-visible {
    width: auto;
    height: auto;
    margin: 0;
    overflow: visible;
    clip: auto;
    white-space: normal;
    left: 16px;
    top: 16px;
    background: ${tokens.colors.royalPurple};
    color: ${tokens.colors.white};
    padding: 12px 20px;
    border-radius: ${tokens.radii.sm};
    font-weight: 600;
    box-shadow: ${tokens.shadows.md};
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }

    [data-aos] {
      opacity: 1 !important;
      transform: none !important;
      transition: none !important;
    }
  }
`;
