# Governance

## Roles

| Role       | Who                                       | Access to sensitive resources                                                             |
| ---------- | ----------------------------------------- | ----------------------------------------------------------------------------------------- |
| Maintainer | [TiMO-Abod](https://github.com/TiMO-Abod) | Repository admin, ruleset editor, release publisher (also listed in `.github/CODEOWNERS`) |

There are no other collaborators with write access and no bypass actors on any
ruleset.

Policy: new collaborators always start with the lowest available permissions;
escalated permissions are granted only after an explicit review of the
contributor's history and motivations by the maintainer, and are recorded in
this document.

## Responsibilities

- Review and merge changes: only through pull requests that pass all required
  checks (`docs/STANDARDS.md`); squash merges only, signed commits required.
- Releases: `release-please` opens release PRs; the maintainer signs the
  release commit locally and merges it (see docs/STANDARDS.md "Releases").
- Security: triage reports from GitHub private vulnerability reporting
  (see [SECURITY.md](../SECURITY.md)) and keep the changelog Security section
  current.
- Dependency and action hygiene: weekly Dependabot updates, OpenSSF Scorecard,
  OSV-Scanner reviews.

## Contribution authorization

Contributors assert legal authorization for their changes via the Developer
Certificate of Origin: commits must be created with `git commit -s` (a
`Signed-off-by:` trailer) and are SSH-signed. See
[CONTRIBUTING.md](../CONTRIBUTING.md).
