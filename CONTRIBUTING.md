# Contributing to T3

## Prerequisites

- Node.js `>=24` (CI uses Node 26)
- pnpm `12.29.0` — pinned in `package.json` (`packageManager`), so pnpm installs
  the exact version automatically.

## Setup

```bash
git clone https://github.com/TiMO-Abod/T3.git
cd T3
pnpm install
```

## Development workflow

1. Create a branch: `git switch -c feat/short-description`.
2. Make your change and add tests under `src/` (`*.test.ts`).
3. Run the full local gate:

   ```bash
   pnpm run check
   pnpm run typecheck
   pnpm run test
   pnpm run build
   ```

   Use `pnpm run check:fix` to apply safe Biome fixes and
   `pnpm run format` to format files in place.

4. Commit using [Conventional Commits](https://www.conventionalcommits.org/)
   (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`).
5. Push the branch and open a pull request. PRs are **squash-merged** after the
   required check `Node / TypeScript` passes.

Direct pushes to `main` are blocked by the `Protect main` ruleset.

## Tooling rules

- **Formatting and linting** are owned by Biome (`biome.json`). Do not add
  ESLint or Prettier.
- Keep dependencies in the pnpm **catalog** (`pnpm-workspace.yaml`) and refer to
  them with `"catalog:"` in `package.json`.
- Pin GitHub Actions to a full commit SHA (enforced by the repository setting)
  and keep `permissions` minimal.
- Tests use the built-in `node:test` runner and `node:assert/strict`; no test
  framework is required.

## Issue templates

Choose the bug report or feature request form when opening an issue. For
security vulnerabilities, follow [SECURITY.md](SECURITY.md) instead of opening a
public issue.
