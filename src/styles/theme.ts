'use client';

import { createTheme } from '@mui/material/styles';
import { tokens } from './tokens';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: tokens.colors.royalPurple,
      dark: tokens.colors.royalPurpleHover,
      light: tokens.colors.royalPurpleAccent,
      contrastText: tokens.colors.white,
    },
    secondary: {
      main: tokens.colors.gold,
      dark: tokens.colors.goldDark,
      light: tokens.colors.goldLight,
      contrastText: tokens.colors.white,
    },
    info: {
      main: tokens.colors.gold,
      dark: tokens.colors.goldDark,
      contrastText: tokens.colors.white,
    },
    background: {
      default: tokens.colors.surface,
      paper: tokens.colors.white,
    },
    text: {
      primary: tokens.colors.textPrimary,
      secondary: tokens.colors.textMuted,
    },
    divider: tokens.colors.border,
  },
  typography: {
    fontFamily: tokens.fonts.body,
    h1: { fontFamily: tokens.fonts.display, fontWeight: 700 },
    h2: { fontFamily: tokens.fonts.display, fontWeight: 700 },
    h3: { fontFamily: tokens.fonts.display, fontWeight: 700 },
    h4: { fontFamily: tokens.fonts.display, fontWeight: 600 },
    h5: { fontFamily: tokens.fonts.display, fontWeight: 600 },
    h6: { fontFamily: tokens.fonts.display, fontWeight: 600 },
    button: {
      fontFamily: tokens.fonts.body,
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          padding: '10px 22px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: tokens.shadows.sm,
          },
          '&:focus-visible': {
            outline: `2px solid ${tokens.colors.royalPurple}`,
            outlineOffset: '2px',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        fullWidth: true,
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          backgroundColor: tokens.colors.white,
          '& fieldset': {
            borderColor: tokens.colors.border,
          },
          '&:hover fieldset': {
            borderColor: tokens.colors.gold,
          },
          '&.Mui-focused fieldset': {
            borderColor: tokens.colors.royalPurple,
            borderWidth: '2px',
          },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: '12px !important',
          border: `1px solid ${tokens.colors.border}`,
          boxShadow: 'none',
          marginBottom: '12px',
          '&:before': {
            display: 'none',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: '8px',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: '16px',
        },
      },
    },
  },
});
