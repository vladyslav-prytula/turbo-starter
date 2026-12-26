import { config } from '@repo/eslint-config/base.mjs'

// Root config only lints repo-root files. Each package has its own eslint.config.mjs
// extending @repo/eslint-config; Turbo runs lint per package.
export default config({
  // Not every tool needs a place in the catalog, and the generator templates use some that no package has yet.
  pnpm: false,
  // The rules for tests expect Vitest. The root tests use the test runner of Node.js.
  test: false,
  ignores: [
    'packages/**',
    'apps/**',
    '**/node_modules/**',
    '**/dist/**',
    '**/build/**',
    '**/.turbo/**',
    '**/coverage/**',
    'pnpm-lock.yaml',
    '*.config.cjs',
    '**/*.md',
    '.vscode/**',
  ],
})
