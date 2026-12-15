import localFont from 'next/font/local';

/**
 * HBS brand fonts, self-hosted through next/font (no request to Google at runtime,
 * automatic size-adjusted fallbacks so text doesn't shift when fonts load).
 * If your site already loads these fonts in its root layout with the same CSS variable
 * names, delete this file and the className on the page wrapper.
 */
export const fraunces = localFont({
  src: [
    { path: '../fonts/Fraunces-Variable.woff2', style: 'normal', weight: '100 900' },
    { path: '../fonts/Fraunces-Variable-Italic.woff2', style: 'italic', weight: '100 900' },
  ],
  variable: '--font-fraunces',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

export const interTight = localFont({
  src: [
    { path: '../fonts/InterTight-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/InterTight-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/InterTight-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/InterTight-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter-tight',
  display: 'swap',
  adjustFontFallback: 'Arial',
  fallback: ['system-ui', 'Arial', 'sans-serif'],
});

export const jetbrainsMono = localFont({
  src: [{ path: '../fonts/JetBrainsMono-500.woff2', weight: '500', style: 'normal' }],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: false, // small labels only; not needed for first paint
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
});

export const fontVariables = `${fraunces.variable} ${interTight.variable} ${jetbrainsMono.variable}`;
