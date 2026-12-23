import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
export default defineConfig({
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('.', import.meta.url)) },
      {
        find: /^shiki$/,
        replacement: fileURLToPath(
          new URL('./lib/highlighter.ts', import.meta.url),
        ),
      },
    ],
  },
  test: { include: ['tests/unit/**/*.test.ts'] },
});
