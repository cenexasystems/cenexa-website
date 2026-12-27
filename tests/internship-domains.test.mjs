import test from "node:test";
import assert from "node:assert/strict";
import {
  APPROVED_INTERNSHIP_DOMAINS,
  INTERNSHIP_DOMAINS,
  LEGACY_INTERNSHIP_TRACKS,
} from "../src/lib/internship-domains.ts";

test("internship applications offer current service domains and Other", () => {
  for (const domain of [
    "Website Development",
    "Custom & Billing Software",
    "AI Automation",
    "WhatsApp Chatbot",
    "Digital Marketing",
    "Other",
  ]) {
    assert.ok(INTERNSHIP_DOMAINS.includes(domain));
    assert.ok(APPROVED_INTERNSHIP_DOMAINS.includes(domain));
  }
});

test("legacy internship track values remain accepted for existing applicants", () => {
  for (const track of LEGACY_INTERNSHIP_TRACKS) {
    assert.ok(APPROVED_INTERNSHIP_DOMAINS.includes(track));
    assert.ok(!INTERNSHIP_DOMAINS.includes(track));
  }
});
