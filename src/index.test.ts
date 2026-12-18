// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
import assert from "node:assert/strict"
import test from "node:test"
import { APP_NAME } from "./index.ts"

test("exposes the app name", () => {
  assert.equal(APP_NAME, "Bina")
})
