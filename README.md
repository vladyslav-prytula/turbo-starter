# Monorepo Starter

[![CI](https://github.com/vladyslav-prytula/turbo-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/vladyslav-prytula/turbo-starter/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A TypeScript monorepo starter with pnpm workspaces, Turborepo, Changesets, and shared tooling. Use this as a base when starting a new monorepo project.

![The main lines of a pnpm check run: typecheck, lint and test pass in the example package](docs/check.png)

**Status:** kept up to date, last updated in December 2026. Maintained by [Vladyslav Prytula](https://vladyslav-prytula.github.io/).

## Stack

- **Package manager:** pnpm (workspaces + catalog)
- **Build orchestration:** Turborepo
- **Releases:** Changesets (versioning + changelog + publish)
- **Linting:** ESLint **per package** — each package has its own `eslint.config.mjs` extending shared `@repo/eslint-config`; root config only lints repo-root files
- **Testing:** Vitest, with random input from fast-check in the example package
- **Safe installs:** pnpm takes only packages from npm that are at least a week old, and only named packages may run install scripts
- **TypeScript:** Shared `@repo/typescript-config` (base, nextjs, react-library, node-library)
- **Git hooks:** Husky + lint-staged + Commitlint (conventional commits)
- **CI:** GitHub Actions (lint, typecheck, test, build, CodeQL; release workflow with Changesets)

## Requirements

- Node.js ≥ 22.22 (the starter itself uses 24, see `.nvmrc`)
- pnpm ≥ 12

## Installation

```sh
git clone https://github.com/vladyslav-prytula/turbo-starter.git my-project
cd my-project
pnpm install
```

## Usage

```sh
pnpm check   # typecheck, lint and test every package
pnpm build   # build all packages
pnpm gen     # create a new package
```

Create a package without questions, for example an internal one named `@acme/prices`:

```sh
pnpm exec turbo gen pkg-basic --args prices / acme "Prices in one place"
pnpm install
pnpm check
```

## Project structure

```text
.
├── apps/                 # Applications (Next.js, etc.) — add as needed
├── packages/              # Shared libraries and packages
│   └── example/           # Example internal package (replace or remove)
├── tooling/               # Shared configs (consumed by packages)
│   ├── eslint-config/    # @repo/eslint-config
│   └── typescript-config/ # @repo/typescript-config
├── turbo/
│   └── generators/       # Turbo codegen (pnpm gen)
├── tests/                 # Creates packages with the generator and checks them
├── examples/              # What the example package shows
├── docs/                  # Your own documentation goes here
├── .changeset/           # Changeset config and pending changes
├── .github/workflows/     # CI and release workflows
└── .husky/               # Git hooks
```

## Linting (per package)

ESLint is configured **per package**: each package has its own `eslint.config.mjs` that extends `@repo/eslint-config`. The root `eslint.config.mjs` only lints repo-root files (e.g. `turbo/`, config files); it ignores `packages/` and `apps/`. When you run `pnpm run lint` or `pnpm run lint:fix`, Turbo runs the lint script in each package using that package’s config. New packages from `pnpm gen` get an `eslint.config.mjs` template.

## Adding packages

Use Turbo generators (recommended):

```bash
# Internal package (src only, not published)
pnpm gen
# Choose "pkg-basic", set name, path, scope (e.g. myorg), description

# Publishable package (builds to dist/, publishable to npm)
pnpm gen
# Choose "pkg-publishable", set name, path, scope, description
```

Or copy `packages/example` and adjust name, scope, and code. A package in a deeper folder, such as `packages/sdk/client`, needs its own line in `pnpm-workspace.yaml`: `- packages/sdk/*`.

## Releasing (Changesets)

**Flow:** Add a changeset → commit it with your PR → merge to `main` → Release workflow opens a "Version Packages" PR → merge that PR → packages are published to npm.

**Best practices:**

- **One release branch:** Release workflow runs only on `main` (single source of truth for versions).
- **One changeset per logical change:** Run `pnpm changeset`, pick affected packages and bump type (patch/minor/major), write a short summary.
- **Commit the changeset in the same PR** as the code change.
- **Publish:** Set up [trusted publishing](https://docs.npmjs.com/trusted-publishers/) for each package, or add the secret `NPM_TOKEN` to the repo. Publishable packages use `prepublishOnly: "pnpm build"` so they build before publish.

Full details and config options: [.changeset/README.md](.changeset/README.md).

## Scripts (root)

| Script | Description |
| --- | --- |
| `pnpm build` | Build all packages |
| `pnpm dev` | Run dev in all packages (persistent) |
| `pnpm lint` / `pnpm lint:fix` | Lint / fix |
| `pnpm typecheck` | Type-check all packages |
| `pnpm test` | Run tests |
| `pnpm test:coverage` | Tests with coverage |
| `pnpm clean` | Remove build artifacts |
| `pnpm changeset` | Add a changeset |
| `pnpm version-packages` | Apply changesets (version bump) |
| `pnpm release` | Publish to npm (run after version-packages in CI) |
| `pnpm check` | typecheck + lint + test |
| `pnpm test:starter` | Create packages with the generator and check them |
| `pnpm validate` | check + commitlint on last commit |
| `pnpm gen` | Run Turbo generators (new packages) |
| `pnpm run ci` | typecheck, lint, test, build (CI pipeline) |

## Git hooks (Husky)

- **pre-commit:** Block direct commits to `main`/`master`; lint-staged runs ESLint on staged files
- **commit-msg:** Commitlint enforces conventional commits (e.g. `feat(scope): message`)
- **pre-push:** typecheck + lint (tests can be enabled in `.husky/pre-push`)

## Customization

1. **Rename repo:** Change `name` in root `package.json` and update README.
2. **Scope:** New packages default to scope `myorg` in generators; change in `turbo/generators/config.ts` or when running `pnpm gen`.
3. **Branches:** CI runs on `main` and `develop`; **Release (Changesets) runs on `main` only**. Adjust in `.github/workflows/*` and `.changeset/config.json`.
4. **Commitlint:** Optional scope is allowed; tighten in `commitlint.config.cjs` if you want required scopes.
5. **Tooling:** Extend `tooling/eslint-config` and `tooling/typescript-config` for your rules and tsconfig variants.

## Contributing

Fixes and small improvements are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). You can use the starter for anything, also for closed projects.
