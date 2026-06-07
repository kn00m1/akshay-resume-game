import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    globals: false,
    // jsdom in this vitest version exposes a non-functional localStorage;
    // tests/setup.ts installs a faithful in-memory Storage shim.
    setupFiles: ['tests/setup.ts']
  }
});
