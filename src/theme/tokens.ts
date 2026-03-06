export const themeTokens = {
  brand: {
    50: '240 246 242',
    100: '222 235 228',
    200: '190 216 201',
    300: '142 187 161',
    400: '98 154 124',
    500: '63 122 93',
    600: '45 86 63',
    700: '31 68 49',
    800: '24 54 39',
    900: '17 38 28',
  },
  accent: {
    100: '248 240 223',
    200: '234 216 175',
    300: '214 192 149',
    400: '190 167 111',
    500: '166 143 78',
  },
  surface: {
    light: {
      base: '247 244 238',
      muted: '239 235 228',
      strong: '255 255 255',
    },
    dark: {
      base: '11 18 14',
      muted: '18 27 20',
      strong: '24 37 28',
    },
  },
  ink: {
    light: {
      50: '250 250 249',
      100: '224 225 221',
      300: '161 166 159',
      500: '93 99 93',
      700: '47 52 48',
      900: '17 24 19',
    },
    dark: {
      50: '17 24 19',
      100: '93 99 93',
      300: '161 166 159',
      500: '210 213 208',
      700: '235 236 233',
      900: '250 250 249',
    },
  },
  fonts: {
    display: 'Cormorant Garamond',
    body: 'Inter',
  },
  radii: {
    sm: '14px',
    md: '22px',
    lg: '32px',
    xl: '40px',
    pill: '999px',
  },
  shadows: {
    soft: '0 12px 45px rgba(15, 23, 42, 0.08)',
    card: '0 22px 70px rgba(11, 18, 32, 0.15)',
  },
} as const;

export function applyThemeTokens() {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  root.style.setProperty('--font-display', themeTokens.fonts.display);
  root.style.setProperty('--font-body', themeTokens.fonts.body);
  root.style.setProperty('--radius-sm', themeTokens.radii.sm);
  root.style.setProperty('--radius-md', themeTokens.radii.md);
  root.style.setProperty('--radius-lg', themeTokens.radii.lg);
  root.style.setProperty('--radius-xl', themeTokens.radii.xl);
  root.style.setProperty('--radius-pill', themeTokens.radii.pill);
  root.style.setProperty('--shadow-soft', themeTokens.shadows.soft);
  root.style.setProperty('--shadow-card', themeTokens.shadows.card);

  Object.entries(themeTokens.brand).forEach(([key, value]) => root.style.setProperty(`--color-brand-${key}`, value));
  Object.entries(themeTokens.accent).forEach(([key, value]) => root.style.setProperty(`--color-accent-${key}`, value));

  Object.entries(themeTokens.surface.light).forEach(([key, value]) => root.style.setProperty(`--color-surface-light-${key}`, value));
  Object.entries(themeTokens.surface.dark).forEach(([key, value]) => root.style.setProperty(`--color-surface-dark-${key}`, value));
  Object.entries(themeTokens.ink.light).forEach(([key, value]) => root.style.setProperty(`--color-ink-light-${key}`, value));
  Object.entries(themeTokens.ink.dark).forEach(([key, value]) => root.style.setProperty(`--color-ink-dark-${key}`, value));
}
