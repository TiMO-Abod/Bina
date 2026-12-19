# Roadmap

What Bina intends to do — and explicitly not do — for the coming year. Merged
work is tracked in [CHANGELOG.md](../CHANGELOG.md); decisions in
[docs/adr/](adr/).

## Shipped (2026)

- Hardened base: pnpm 12 workspace with supply-chain policies, Biome 2, Node
  test runner, 100% coverage with property-based tests.
- Release automation: release-please with signed release branches, attestations
  (build + SBOM), SBOM to GHCR, npm staged publishing through Trusted
  Publishing (OIDC), a `next` prerelease channel.
- Governance: two maintainers (TiMO-Abod, TiMO-ViP) with an enforced
  approving-review ruleset, CODEOWNERS, DCO, SSH signing.
- OpenSSF Best Practices entry 18368 (Passing achieved; Gold data entered,
  level recalculation pending upstream issue #3177); Scorecard, OSV-Scanner,
  CodeQL and Dependency Review running continuously. REUSE compliant.
- Multi-ecosystem package-manager policy with CI enforcement and dormant
  templates for Python (uv), Rust (cargo), Go (go modules).

## Now (in progress)

- Documentation for any environment: this architecture document, a glossary,
  a curated resources list, a design-document template, and an examples
  walkthrough of a complete release.
- Arabic-language README (`README.ar.md`) with the English version canonical.
- npm publishing for `bina 2.0.0` and the first publish of `create-bina`
  (Trusted Publisher setup — see [HANDOFF.md](HANDOFF.md)).

## Next

- Activate the dormant ecosystem templates in CI (uv, cargo, go) once a
  template is adopted for real code, including their security tooling
  (`pip-audit`, `cargo audit`, `govulncheck`).
- Dependabot multi-ecosystem groups once the templates activate, so runtime
  and infrastructure updates are grouped by environment.
- An adoption kit: a short checklist that lets another environment verify it
  inherited the full governance surface (ruleset, contexts, secrets, variables)
  unchanged.
- A benchmark or smoke suite for workspace-level tasks (install, build,
  release) so regressions in developer experience are visible.
- Additional translations beyond Arabic, following the permanent
  `README.<lang>.md` pattern.

## Not doing

- Turning Bina into a product (CLI, framework, or hosted service) — it stays a
  base repository.
- Hosting any infrastructure of its own; everything rides on GitHub, npm and
  GHCR with documented failure modes.
- Adding languages/runtimes to the core package; other ecosystems live in
  dormant templates until actually needed.
- Code signing via HSM or paid PKI; Sigstore attestations plus SSH signing
  cover current threat models.

Maintenance intent: the project is actively maintained by two maintainers;
breaking changes are never silent (Conventional Commits + release-please),
and security reports are triaged per [SECURITY.md](SECURITY.md).
