import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',     // provides localStorage for the progress tests
    include: ['tests/**/*.test.ts'],
    globals: false
  }
});
