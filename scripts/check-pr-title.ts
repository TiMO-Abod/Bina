// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
import { COMMIT_FORMAT_HELP, parseConventionalCommit } from "../src/conventional.ts"

const title = (process.env.PR_TITLE ?? process.argv[2] ?? "").trim()
const parsed = parseConventionalCommit(title)

if (parsed === null) {
  console.error(`Invalid PR title: ${JSON.stringify(title)}`)
  console.error(COMMIT_FORMAT_HELP)
  process.exit(1)
}

const scope = parsed.scope === null ? "" : `(${parsed.scope})`
const breaking = parsed.breaking ? "!" : ""
console.log(`PR title OK: ${parsed.type}${scope}${breaking}: ${parsed.description}`)
