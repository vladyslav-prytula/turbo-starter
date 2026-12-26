# Examples

[`packages/example`](../packages/example) is a small internal package that is ready to copy. It lives in `packages/` so that lint, typecheck and test cover it like any other package.

| File | What it shows |
| --- | --- |
| [`package.json`](../packages/example/package.json) | The scripts that Turborepo calls, and versions from the shared catalog |
| [`src/index.ts`](../packages/example/src/index.ts) | One function, `slugify`, exported as TypeScript without a build |
| [`test/index.test.ts`](../packages/example/test/index.test.ts) | Ordinary examples, and random texts from fast-check |
| [`eslint.config.mjs`](../packages/example/eslint.config.mjs), [`tsconfig.json`](../packages/example/tsconfig.json) | How a package uses the shared rules |

Run only this package:

```sh
pnpm exec turbo run test --filter=@myorg/example
```

Remove it when you have your own packages:

```sh
rm -r packages/example
pnpm install
```

## A package for npm

`pnpm gen` with `pkg-publishable` creates a package that is built to `dist/` as ES modules and CommonJS. `pnpm test:starter` creates one in a temporary copy, builds it and checks that every file named in its `package.json` exists.
