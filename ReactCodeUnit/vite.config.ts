import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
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
    coverage: {
      // The build-pipeline expects the cobertura-file at "Other/Artifacts/TestCoverage".
      provider: 'istanbul',
      reportsDirectory: 'Other/Artifacts/TestCoverage',
      reporter: ['cobertura', 'text-summary'],
      // Without this files which no test imports would be missing in the report instead of counting as uncovered.
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}'],
    },
  },
}));
