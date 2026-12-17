# SSH-signed commits and tags, enforced by the ruleset

- Status: Accepted
- Date: 2026-12-17

## Context

Squash merge commits are created and signed by GitHub, but locally created
commits and release tags were unsigned.

## Decision

Require signed commits on `main` (`required_signatures` rule in the
`Protect main` ruleset). Locally, generate a dedicated ed25519 SSH signing
key, register it as a signing key on the GitHub account, and set
`gpg.format=ssh`, `user.signingkey` (pointing at the private key file;
Windows Git silently skips signing when given the `.pub` path),
`commit.gpgsign=true`, `tag.gpgsign=true`.
Manually created tags must be signed annotated tags (`git tag -s`); tags
created by release-please go through the GitHub API.

## Consequences

- Contributors must configure a signing key; documented in CONTRIBUTING.md.
- Squash-only merges keep the signed GitHub web-flow commit as the only commit
  on `main`.
