// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
import assert from "node:assert/strict"
import test from "node:test"
import {
  COMMIT_FORMAT_HELP,
  isConventionalCommitMessage,
  parseConventionalCommit,
} from "./conventional.ts"

test("parses a simple Conventional Commit", () => {
  assert.deepEqual(parseConventionalCommit("feat: add login"), {
    type: "feat",
    scope: null,
    description: "add login",
    breaking: false,
  })
})

test("parses scope and breaking marker", () => {
  assert.deepEqual(parseConventionalCommit("fix(api/v2)!: drop legacy route"), {
    type: "fix",
    scope: "api/v2",
    description: "drop legacy route",
    breaking: true,
  })
})

test("inspects only the first line", () => {
  const message = "docs(readme): clarify setup\n\nMore detail on line three."
  assert.equal(parseConventionalCommit(message)?.type, "docs")
})

test("rejects unknown types, missing spaces and empty descriptions", () => {
  for (const header of [
    "feature: add thing",
    "feat:add thing",
    "feat: ",
    "feat(Scope): uppercase scope",
    "feat:  leading spaces",
    "feat(): empty scope",
    "",
  ]) {
    assert.equal(parseConventionalCommit(header), null, header)
  }
})

test("rejects headers longer than 100 characters", () => {
  const longHeader = `chore: ${"x".repeat(100)}`
  assert.equal(parseConventionalCommit(longHeader), null)
})

test("allows Git-generated headers for commit messages only", () => {
  for (const header of [
    'Merge branch "main" into feature',
    "Merge   ",
    'Revert "feat: add login"',
    "fixup! fix(api): validate body",
    "squash! feat: add login",
  ]) {
    assert.equal(isConventionalCommitMessage(header), true, header)
    assert.equal(parseConventionalCommit(header), null, header)
  }
})

test("rejects non-conventional commit messages", () => {
  assert.equal(isConventionalCommitMessage("updated things"), false)
  assert.equal(isConventionalCommitMessage("Feat: uppercase type"), false)
  assert.match(COMMIT_FORMAT_HELP, /Conventional Commits/)
})
