import assert from "node:assert/strict";
import { test } from "node:test";
import { slugify, truncate, wordCount } from "../src/textutil.js";

test("slugify collapses spaces and punctuation", () => {
  assert.equal(slugify("  Hello,   World! "), "hello-world");
});

test("wordCount counts whitespace-separated words", () => {
  assert.equal(wordCount("hello"), 1);
  assert.equal(wordCount("hello world"), 2);
  assert.equal(wordCount("  hello   world  "), 2);
});

test("wordCount of empty or whitespace-only text is 0", () => {
  assert.equal(wordCount(""), 0);
  assert.equal(wordCount("   "), 0);
});

test("truncate leaves short text alone", () => {
  assert.equal(truncate("short", 10), "short");
});

test("truncate never exceeds max, ellipsis included", () => {
  assert.equal(truncate("abcdefghij", 8), "abcde...");
  assert.equal(truncate("abcdefghij", 8).length, 8);
});
