import react from '@vitejs/plugin-react';
import { defaultClientConditions } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    // These are the conditions Vite uses for the browser anyway. They are set explicitly because Vitest replaces them by
    // the conditions of Node.js otherwise. Then the tests would load the server-builds of Lit, on which the elements of
    // "@material/web" behave like during server-side-rendering (for example a select ignores a value which is set).
    conditions: [...defaultClientConditions],
  },
  build: {
    // The folder-name is the one ScriptCollection expects for the build-result of a web-application.
    outDir: 'Other/Artifacts/BuildResult_WebApplication',
    emptyOutDir: true,
    sourcemap: mode === 'Development',
    minify: mode !== 'Development',
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/test-setup.ts'],
    server: {
      deps: {
        // Processed by Vite (instead of being loaded by Node.js directly) these packages are resolved with the conditions
        // above, see "resolve.conditions".
        inline: ['@material/web', 'lit', 'lit-html', 'lit-element', '@lit/reactive-element'],
      },
    },
    coverage: {
      // The build-pipeline expects the cobertura-file at "Other/Artifacts/TestCoverage".
      provider: 'istanbul',
      reportsDirectory: 'Other/Artifacts/TestCoverage',
      reporter: ['cobertura', 'text-summary'],
      // Without this files which no test imports would be missing in the report instead of counting as uncovered.
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/test-setup.ts', 'src/test-support.tsx'],
    },
  },
}));
