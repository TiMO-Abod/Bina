// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
import { readFileSync } from "node:fs"
import { COMMIT_FORMAT_HELP, isConventionalCommitMessage } from "../src/conventional.ts"

const file = process.argv[2]
if (file === undefined) {
  console.error("Usage: node scripts/check-commit-message.ts <commit-message-file>")
  process.exit(1)
}

const content = readFileSync(file, "utf8")
const lines = content
  .split(/\r?\n/)
  .filter((line) => line.trim().length > 0 && !line.startsWith("#"))
const header = (lines[0] ?? "").trimEnd()

if (!isConventionalCommitMessage(header)) {
  console.error(`Invalid commit message: ${JSON.stringify(header)}`)
  console.error(COMMIT_FORMAT_HELP)
  process.exit(1)
}
