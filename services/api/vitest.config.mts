import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'test/', 'dist/'],
    },
    include: ['test/**/*.test.ts', 'src/**/*.spec.ts'],
    alias: {
      '@': '/src',
    },
  },
});