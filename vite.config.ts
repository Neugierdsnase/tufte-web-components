/// <reference types="vitest/config" />
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

// Each source entry becomes its own output file so consumers can import a
// single component (`tufte-web-components/tufte-sidenote.js`) without pulling
// in the whole library or the server-only SSR module.
const entries = {
  index: 'src/index.ts',
  ssr: 'src/ssr.ts',
  styles: 'src/styles.ts',
  fonts: 'src/fonts.ts',
  'tufte-article': 'src/tufte-article.ts',
  'tufte-paragraph': 'src/tufte-paragraph.ts',
  'tufte-sidenote': 'src/tufte-sidenote.ts',
  'tufte-marginnote': 'src/tufte-marginnote.ts',
  'tufte-epigraph': 'src/tufte-epigraph.ts',
  'tufte-figure': 'src/tufte-figure.ts',
  'tufte-newthought': 'src/tufte-newthought.ts',
};

export default defineConfig({
  build: {
    outDir: 'dist',
    target: 'es2022',
    lib: {
      entry: entries,
      formats: ['es'],
    },
    rollupOptions: {
      // Keep Lit and the server-only SSR runtime external; consumers dedupe
      // their own copy and tree-shake what they don't use.
      external: [/^lit/, /^@lit-labs\/ssr/],
    },
  },
  plugins: [
    dts({
      rollupTypes: false,
      include: ['src'],
      exclude: ['src/**/*.test.ts'],
    }),
  ],
  test: {
    browser: {
      enabled: true,
      provider: 'playwright',
      headless: true,
      name: 'chromium',
    },
    include: ['tests/**/*.test.ts'],
  },
});
