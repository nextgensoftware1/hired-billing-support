import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAT_PHI_PATTERNS } from "../lib/chat-phi.js";

const containsLikelyPhi = (text) =>
  CHAT_PHI_PATTERNS.some((pattern) => pattern.test(text));

test("detects common patient and personal identifiers", () => {
  for (const text of [
    "SSN 123-45-6789",
    "DOB 01/02/1990",
    "MRN 12345",
    "member id 123456",
    "policy number 98765",
  ]) {
    assert.equal(containsLikelyPhi(text), true, text);
  }
});

test("does not flag ordinary billing questions", () => {
  assert.equal(containsLikelyPhi("Can you help with denied claims?"), false);
});
