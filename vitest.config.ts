import { configDefaults, defineConfig } from 'vitest/config';

const startupTest = 'tests/unit/office/runtime-startup.test.ts';

export default defineConfig({
  test: {
    globalSetup: ['tests/setup/run-data-root.ts'],
    setupFiles: ['tests/setup/data-root.ts'],
    pool: 'forks',
    isolate: true,
    fileParallelism: true,
    maxWorkers: 2,
    cache: true,
    fsModuleCache: true,
    sequence: { hooks: 'stack' },
    testTimeout: 30000,
    projects: [
      {
        extends: true,
        test: {
          name: 'startup',
          include: [startupTest],
          // The real service startup has a readiness deadline and does I/O in child processes.
          fileParallelism: false,
          sequence: { groupOrder: 1 },
        },
      },
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['tests/unit/**/*.test.ts'],
          exclude: [...configDefaults.exclude, startupTest],
          sequence: { groupOrder: 2 },
        },
      },
    ],
  },
});
