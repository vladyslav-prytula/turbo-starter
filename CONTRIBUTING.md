# Contributing

Fixes and small improvements are welcome. Please open an issue first for a new tool or a larger change, so that the starter stays small.

## Before you open a pull request

You need Node.js 22 or later and pnpm. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). A hook checks them. Then run:

```sh
pnpm install
pnpm check         # types, lint and tests of every package
pnpm test:starter  # creates a package with the generator and checks it
```

Say in the pull request what was wrong and how you checked the change. One change per pull request is easiest to review.

Please follow the [code of conduct](CODE_OF_CONDUCT.md). For security problems see [SECURITY.md](SECURITY.md).
