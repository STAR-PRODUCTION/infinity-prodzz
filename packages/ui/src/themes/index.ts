// ============================================================
// APT System - Theme Exports
// ============================================================

export { tamaguiConfig, default } from './tamagui.config';
export type { APTTamaguiConfig } from './tamagui.config';

// APT Brand color palette for direct use
export const APT_COLORS = {
  primary: '#1a1a2e',
  secondary: '#16213e',
  accent: '#0f3460',
  highlight: '#e94560',
  success: '#27ae60',
  warning: '#f39c12',
  danger: '#e74c3c',
  info: '#3498db',
  white: '#ffffff',
  black: '#000000',
  gray: {
    50: '#f8f9fa',
    100: '#f1f3f5',
    200: '#e9ecef',
    300: '#dee2e6',
    400: '#ced4da',
    500: '#adb5bd',
    600: '#868e96',
    700: '#495057',
    800: '#343a40',
    900: '#212529',
  },
} as const;

// App-specific brand colors
export const APP_BRAND_COLORS = {
  admin: '#1a1a2e',
  cashier: '#16213e',
  tablet: '#0f3460',
  restaurant: '#533483',
  hotel: '#e94560',
} as const;
