import { Platform } from 'react-native';

export const theme = {
  colors: {
    background: '#0f0f0f',
    surface: '#1c1c1c',
    primary: '#7c3aed',
    secondary: '#22d3ee',
    text: '#f1f1f1',
    muted: '#888888',
    accent: '#ff6b6b',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 6,
    md: 12,
    lg: 20,
  },
  fontSize: {
    sm: 14,
    md: 16,
    lg: 22,
    xl: 28,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  }
});
