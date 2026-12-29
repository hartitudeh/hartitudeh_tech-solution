// Official HARTITUDEH Color Theme Tokens
// Directly matched to https://hartitudehempire.vercel.app/ CSS variables:
// --background: #F5F7F9 | --foreground / --obsidian: #121B2B | --card: #FFFFFF
// --primary: #19013B | --accent: #370A76 | --gold: #C68910 | --gold-light: #DFA620 | --gold-dark: #A56C09

export const tokens = {
  colors: {
    // Obsidian & Dark Surfaces
    navy: '#121B2B',
    navyDeep: '#020617',
    navyDark: '#0C1220',
    navyLight: '#2A3446',
    navyMuted: '#334155',

    // Primary Brand Royal Purple (mapped cleanly across interactive & link tokens)
    royalPurple: '#19013B',
    royalPurpleHover: '#2C0366',
    royalPurpleAccent: '#370A76',
    electricBlue: '#19013B',
    electricBlueHover: '#2C0366',
    electricBlueSoft: 'rgba(25, 1, 59, 0.08)',

    // Signature Luxury Gold & Amber Highlights
    gold: '#C68910',
    goldLight: '#DFA620',
    goldDark: '#A56C09',
    goldSoft: 'rgba(198, 137, 16, 0.10)',
    goldBorder: 'rgba(198, 137, 16, 0.30)',
    amber: '#FBBF24',
    amberLight: '#FCD34D',
    amberSoft: 'rgba(251, 191, 36, 0.15)',

    // Accent highlights harmonized to Gold/Cobalt
    cyan: '#06B6D4',
    cobalt: '#1099C2',
    teal: '#C68910',
    tealDark: '#A56C09',
    tealSoft: 'rgba(198, 137, 16, 0.10)',

    // Light Surfaces & Text
    white: '#FFFFFF',
    surface: '#F5F7F9',
    surfaceAlt: '#E7EAEF',
    cream: '#F7F5F2',
    textPrimary: '#121B2B',
    textMuted: '#5E6778',
    textOnDark: '#FFFFFF',
    textOnDarkMuted: '#E2E8F0',
    border: '#DCE0E5',
    borderStrong: '#CBD2DB',

    // Semantic Status
    success: '#16A34A',
    warning: '#C68910',
    danger: '#EF4444',
  },
  gradients: {
    goldCta: 'linear-gradient(90deg, #C68910 0%, #DFA620 50%, #C68910 100%)',
    goldSolid: 'linear-gradient(135deg, #C68910 0%, #A56C09 100%)',
    goldText: 'linear-gradient(135deg, #B37C0F 0%, #CF9717 50%, #9B6008 100%)',
    purple: 'linear-gradient(135deg, #19013B 0%, #370A76 100%)',
    purpleBanner: 'linear-gradient(90deg, #19013B 0%, #240254 50%, #19013B 100%)',
    techBadge: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
  },
  fonts: {
    display: '"Playfair Display", Georgia, "Times New Roman", serif',
    heading: '"Playfair Display", Georgia, "Times New Roman", serif',
    body: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  radii: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    pill: '9999px',
  },
  shadows: {
    xs: '0 1px 2px rgba(18, 27, 43, 0.05)',
    sm: '0 4px 16px rgba(18, 27, 43, 0.06)',
    md: '0 10px 40px -10px rgba(18, 27, 43, 0.08)',
    lg: '0 20px 50px -15px rgba(18, 27, 43, 0.16)',
    goldGlow: '0 0 36px -5px rgba(198, 137, 16, 0.55)',
    goldHover: '0 20px 50px -15px rgba(198, 137, 16, 0.22)',
    cyanGlow: '0 0 50px rgba(6, 182, 212, 0.25)',
    focus: '0 0 0 3px rgba(25, 1, 59, 0.28)',
  },
  layout: {
    maxWidth: '1240px',
    headerHeight: '80px',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
} as const;

export type AppTokens = typeof tokens;
