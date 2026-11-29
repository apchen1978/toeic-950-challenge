import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALL_MEETING_PHRASES, MEETING_GROUPS } from "../codex/js/meeting-kit.js";

test("meeting kit has 6 groups and 24 unique bilingual phrases", () => {
  assert.equal(MEETING_GROUPS.length, 6);
  assert.equal(ALL_MEETING_PHRASES.length, 24);
  const ids = new Set();
  for (const p of ALL_MEETING_PHRASES) {
    assert.ok(p.id && p.en && p.zh && p.cue && p.groupId);
    assert.ok(!ids.has(p.id), `duplicate id ${p.id}`);
    ids.add(p.id);
  }
});

test("home page links to Meeting Kit & Phrasebook and offline shell caches its modules", () => {
  const app = readFileSync(new URL("../codex/js/app.js", import.meta.url), "utf8");
  const sw = readFileSync(new URL("../codex/sw.js", import.meta.url), "utf8");
  assert.match(app, /data-action="mk-open"/);
  assert.match(app, /data-action="mk-saved"/);
  assert.match(sw, /"js\/meeting-kit\.js"/);
  assert.match(sw, /"js\/meeting-view\.js"/);
});
