# Changelog

## Unreleased

- TypeScript 7.1. The Node.js types stay at 24, the version in `.nvmrc`
- [SECURITY.md](SECURITY.md) says how long a report stays private

## 1.0.0 (26 December 2026)

First tagged version.

### Changed

- New major versions of ESLint, Vitest, TypeScript, Changesets, Commitlint and the shared ESLint rules, and new versions of the other tools. The scan for known security problems now finds none
- Node.js 22.22 or later and pnpm 12
- pnpm takes only packages from npm that are at least a week old, and only named packages may run install scripts
- Workflows use actions pinned by hash and start with read-only rights
- The example package has a real function and tests with random input

### Fixed

- Packages made by the generator now pass the lint rules of the starter
- The template for npm packages names the files that the build really makes
- The generator refuses names that npm doesn't accept and paths outside `packages/`
- The root ESLint config could not start, and the pre-commit hook didn't run lint-staged

### Added

- `pnpm test:starter`: creates packages with the generator in a temporary copy and checks them
- MIT license, contribution and security files, CodeQL and weekly update requests

## Before

January to February 2026: first version of the starter.
