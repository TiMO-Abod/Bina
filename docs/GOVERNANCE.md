# Governance

## Roles

| Role       | Who                                       | Access to sensitive resources                                                                        |
| ---------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Maintainer | [TiMO-Abod](https://github.com/TiMO-Abod) | Repository admin, ruleset editor, release publisher (also listed in `.github/CODEOWNERS`)            |
| Maintainer | [TiMO-ViP](https://github.com/TiMO-ViP)   | Write access, code owner, required reviewer for merge approval (also listed in `.github/CODEOWNERS`) |

TiMO-ViP is the second maintainer (write access, code owner). The branch
ruleset requires one approving review for every pull request; Dependabot
keeps its scheduled automation under the required checks.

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

## Second maintainer activation

The OpenSSF Best Practices Gold criteria (bus factor, two-person review,
unassociated contributors) require a second real contributor. The checklist
below activates two-person governance in one pull request when a second
maintainer joins:

1. Invite the collaborator with **write** access (Settings → Collaborators);
   grant **admin** only after the history-and-motivation review recorded
   under Roles.
2. Add them to `.github/CODEOWNERS` and to the Roles table above.
3. Flip the pull-request ruleset to `required_approving_review_count: 1`:
   two-person review becomes mandatory and self-merging ends, which is the
   intended effect.
4. Answer the affected Best Practices criteria (bus factor, two-person
   review, contributors unassociated) in the project's badge form at
   bestpractices.dev (project 18318) with links to this document and the
   merged checklist pull request as justification.
5. Update SECURITY_INSIGHTS.yml contact or contributor fields if any list
   maintainers.

Until then the repository stays solo by policy: the approving-review count
is 0 and merging relies on the required checks plus the branch ruleset.
