import assert from "node:assert/strict";
import { test } from "node:test";
import { mean } from "../src/stats.js";

test("mean of numbers", () => {
  assert.equal(mean([1, 2, 3]), 2);
  assert.equal(mean([]), 0);
});
