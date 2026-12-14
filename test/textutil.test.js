import assert from "node:assert/strict";
import { test } from "node:test";
import { slugify, truncate } from "../src/textutil.js";

test("slugify collapses spaces and punctuation", () => {
  assert.equal(slugify("  Hello,   World! "), "hello-world");
});

test("truncate leaves short text alone", () => {
  assert.equal(truncate("short", 10), "short");
});

test("truncate never exceeds max, ellipsis included", () => {
  assert.equal(truncate("abcdefghij", 8), "abcde...");
  assert.equal(truncate("abcdefghij", 8).length, 8);
});
