// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
import assert from "node:assert/strict"
import test from "node:test"
import fc from "fast-check"
import {
  CONVENTIONAL_TYPES,
  isConventionalCommitMessage,
  parseConventionalCommit,
} from "./conventional.ts"

const typeArb = fc.constantFrom(...CONVENTIONAL_TYPES)
const scopeArb = fc.option(fc.stringMatching(/^[a-z0-9._/-]{1,20}$/), { nil: null })
const descriptionArb = fc
  .string({ minLength: 1, maxLength: 60 })
  .filter(
    (value) =>
      !/\s/.test(value[0] as string) &&
      !/\s/.test(value.at(-1) as string) &&
      !value.includes("\n") &&
      !value.includes("\r"),
  )

test("round-trips every well-formed header", () => {
  fc.assert(
    fc.property(
      typeArb,
      scopeArb,
      fc.boolean(),
      descriptionArb,
      (type, scope, bang, description) => {
        const header = `${type}${scope === null ? "" : `(${scope})`}${bang ? "!" : ""}: ${description}`
        assert.deepEqual(parseConventionalCommit(header), {
          type,
          scope,
          description,
          breaking: bang,
        })
        assert.deepEqual(parseConventionalCommit(`${header}\n\nbody line`), {
          type,
          scope,
          description,
          breaking: bang,
        })
      },
    ),
  )
})

test("never throws and only accepts well-formed, known types", () => {
  fc.assert(
    fc.property(fc.string({ maxLength: 200 }), (value) => {
      const parsed = parseConventionalCommit(value)
      if (parsed === null) {
        assert.equal(isConventionalCommitMessage(value) === true, SPECIAL.test(value))
        return
      }
      assert.ok(CONVENTIONAL_TYPES.includes(parsed.type))
      assert.ok(parsed.description.trim() === parsed.description)
    }),
  )
})

test("rejects headers longer than the 100 character limit", () => {
  fc.assert(
    fc.property(fc.string({ minLength: 101, maxLength: 400 }), (value) => {
      assert.equal(parseConventionalCommit(`chore: ${value}`), null)
    }),
  )
})

test("rejects unknown types", () => {
  const unknownTypeArb = fc
    .stringMatching(/^[a-z]{1,10}$/)
    .filter((value) => !(CONVENTIONAL_TYPES as readonly string[]).includes(value))
  fc.assert(
    fc.property(unknownTypeArb, descriptionArb, (type, description) => {
      assert.equal(parseConventionalCommit(`${type}: ${description}`), null)
    }),
  )
})

test("accepts Git-generated headers without parsing them", () => {
  fc.assert(
    fc.property(
      fc.constantFrom("Merge ", "fixup! ", "squash! ", 'Revert "'),
      fc.string({ minLength: 1, maxLength: 60 }).filter((value) => !value.includes("\n")),
      (prefix, rest) => {
        const header = `${prefix}${rest}`
        assert.equal(isConventionalCommitMessage(header), true)
        assert.equal(parseConventionalCommit(header), null)
      },
    ),
  )
})

const SPECIAL = /^(?:Merge |fixup! |squash! |Revert ")/
