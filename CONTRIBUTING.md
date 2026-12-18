# Contributing to T3

## Prerequisites

- Node.js `>=24`; `.node-version` pins Node 26 for local version managers.
- pnpm `12.29.0` — pinned in `package.json` (`packageManager`), so pnpm installs
  the exact version automatically.

## Setup

```bash
git clone https://github.com/TiMO-Abod/T3.git
cd T3
pnpm install   # installs dependencies and Lefthook Git hooks
```

## Development workflow

1. Create a branch: `git switch -c feat/short-description` — branch names
   must match `<type>/<slug>` (validated in CI); for parallel work use
   `git worktree add ../t3-lane feat/my-task`.
2. Make your change and add tests under `src/` (`*.test.ts`).
3. Run the full local gate:

   ```bash
   pnpm run verify
   pnpm run audit
   ```

   `verify` runs Biome, TypeScript, Knip, documentation lint + spellcheck,
   coverage thresholds and the build.
   Use `pnpm run check:fix` to apply safe Biome fixes and `pnpm run format` to
   format files in place.

4. Commit using [Conventional Commits](https://www.conventionalcommits.org/)
   (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`, …). The
   `commit-msg` hook validates the header; the same rule applies to the PR title.
5. Push the branch and open a pull request. PRs are **squash-merged** after all
   required checks pass. The PR title becomes the squash commit title.

Direct pushes to `main` are blocked by the `Protect main` ruleset.

## Tooling rules

- **Formatting and linting** are owned by Biome (`biome.json`). Do not add
  ESLint, Prettier or duplicate formatting rules.
- Keep dependencies in the pnpm **catalog** (`pnpm-workspace.yaml`) and refer to
  them with `"catalog:"` in `package.json`. `catalogMode: strict` enforces this.
- Build scripts must be approved in `allowBuilds`; `strictDepBuilds` blocks
  unreviewed install scripts.
- Pin GitHub Actions to a full commit SHA (enforced by the repository setting)
  and keep `permissions` minimal. Pass untrusted values through `env`.
- Tests use the built-in `node:test` runner and `node:assert/strict`; no test
  framework is required. Parsers get fast-check property tests
  (`*.property.test.ts`). Coverage thresholds are 100% for lines, branches and
  functions.
- Commits and tags must be SSH-signed. Generate a dedicated signing key
  (`ssh-keygen -t ed25519 -f ~/.ssh/<signing-key>`), add its public key to
  GitHub (Settings → SSH and GPG keys → Key type: Signing key) and point
  `user.signingkey` at the **private key file**:

  ```bash
  git config --global gpg.format ssh
  git config --global user.signingkey ~/.ssh/<signing-key>
  git config --global commit.gpgsign true
  git config --global tag.gpgsign true
  ```

  Squash-merge commits are signed automatically by GitHub. If you keep email
  privacy enabled, set `user.email` to your noreply address
  (`<id>+<login>@users.noreply.github.com`) so signed commits verify.
- **Developer Certificate of Origin (DCO)**: create commits with
  `git commit -s` so they carry a `Signed-off-by:` trailer asserting you are
  legally authorized to submit the change (license remains MIT).
- Local Git hooks live in `lefthook.yml`; they run Biome and markdownlint on
  staged files and validate the commit message.
- Releases are automated by release-please: merge work as usual and the
  release PR (`chore(release): <version>`) appears; merging it publishes the
  tag, release and attested artifacts (see docs/STANDARDS.md).
- Keep Markdown lint-clean (`pnpm run lint:docs`) and typo-free
  (`pnpm run spellcheck`); run `pnpm run check:fix` before pushing.

## Good first tasks

Small, low-risk tasks for new contributors (pick any and open a PR):

- Improve wording or add examples in `docs/TOOLING.md` / `docs/STANDARDS.md`.
- Add property-based test cases to `src/conventional.property.test.ts`.
- Add an example-based test to `src/conventional.test.ts` for an edge case.
- Extend `cspell.json` words for project vocabulary you use.
- Suggest a new Gold badge item (see [docs/STANDARDS.md](docs/STANDARDS.md)).

## Documentation## Documentation

- [docs/TOOLING.md](docs/TOOLING.md) — tool selection, features and comparisons.
- [docs/STANDARDS.md](docs/STANDARDS.md) — commits, releases, security and
  dependency policy.
- [docs/adr/](docs/adr/) — architecture decision records; add one for any
  significant tool or policy change.
- [CHANGELOG.md](CHANGELOG.md) — Keep a Changelog format; add entries for
  user-visible changes.

## Issue templates

Choose the bug report or feature request form when opening an issue. For
security vulnerabilities, follow [SECURITY.md](SECURITY.md) instead of opening a
public issue.
