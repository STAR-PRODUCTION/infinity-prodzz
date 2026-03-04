// ============================================================
// APT System - Shared Tamagui Theme Configuration
// ============================================================

import { createTamagui } from 'tamagui';
import { createInterFont } from '@tamagui/font-inter';
import { shorthands } from '@tamagui/shorthands';
import { themes, tokens } from '@tamagui/themes';
import { createMedia } from '@tamagui/react-native-media-driver';

// ---------------- Fonts ----------------

const headingFont = createInterFont({
  size: {
    6: 15,
    7: 18,
    8: 21,
    9: 28,
    10: 36,
    11: 44,
    12: 54,
    13: 68,
    14: 84,
    15: 104,
    16: 124,
  },
  weight: {
    6: '400',
    7: '700',
  },
  letterSpacing: {
    5: 2,
    6: 1,
    7: 0,
    8: -1,
    9: -2,
    10: -3,
    12: -4,
    14: -5,
    15: -6,
  },
  face: {
    700: { normal: 'InterBold' },
  },
});

const bodyFont = createInterFont(
  {
    face: {
      700: { normal: 'InterBold' },
    },
  },
  {
    sizeSize: (size) => Math.round(size * 1.1),
    sizeLineHeight: (size) => Math.round(size * 1.1 + (size > 20 ? 10 : 10)),
  }
);

// ---------------- APT Custom Tokens ----------------

const aptTokens = {
  ...tokens,
  color: {
    ...tokens.color,
    // APT Brand Colors
    aptPrimary: '#1a1a2e',
    aptSecondary: '#16213e',
    aptAccent: '#0f3460',
    aptHighlight: '#e94560',
    aptSuccess: '#27ae60',
    aptWarning: '#f39c12',
    aptDanger: '#e74c3c',
    aptInfo: '#3498db',
    // App-specific colors
    adminPrimary: '#1a1a2e',
    cashierPrimary: '#16213e',
    tabletPrimary: '#0f3460',
    restaurantPrimary: '#533483',
    hotelPrimary: '#e94560',
  },
};

// ---------------- Media Queries ----------------

const media = createMedia({
  xs: { maxWidth: 660 },
  sm: { maxWidth: 800 },
  md: { maxWidth: 1020 },
  lg: { maxWidth: 1280 },
  xl: { maxWidth: 1420 },
  xxl: { maxWidth: 1600 },
  gtXs: { minWidth: 660 + 1 },
  gtSm: { minWidth: 800 + 1 },
  gtMd: { minWidth: 1020 + 1 },
  gtLg: { minWidth: 1280 + 1 },
  short: { maxHeight: 820 },
  tall: { minHeight: 820 },
  hoverNone: { hover: 'none' },
  pointerCoarse: { pointer: 'coarse' },
});

// ---------------- Config ----------------

export const tamaguiConfig = createTamagui({
  defaultTheme: 'dark',
  shouldAddPrefersColorThemes: true,
  themeClassNameOnRoot: true,
  shorthands,
  fonts: {
    heading: headingFont,
    body: bodyFont,
  },
  themes,
  tokens: aptTokens,
  media,
});

export default tamaguiConfig;

// TypeScript type for Tamagui config
export type APTTamaguiConfig = typeof tamaguiConfig;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends APTTamaguiConfig {}
}
