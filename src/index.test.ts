// Copyright the T3 contributors.
// SPDX-License-Identifier: MIT
import assert from "node:assert/strict"
import test from "node:test"
import { APP_NAME } from "./index.ts"

test("exposes the app name", () => {
  assert.equal(APP_NAME, "T3")
})
