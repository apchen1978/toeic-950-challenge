import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PREEXAM_PRINCIPLE, PREEXAM_BLOCKS, PREEXAM_WARMUP, PREEXAM_TRAPS, PREEXAM_PACE, PREEXAM_RESCUE, PREEXAM_SOURCES } from "../codex/js/preexam.js";

const app = readFileSync(new URL("../codex/js/app.js", import.meta.url), "utf8");
const zh = /[一-鿿]/;

test("the pre-exam routine runs in time order and every item can be ticked off", () => {
  assert.deepEqual(PREEXAM_BLOCKS.map((block) => block.id), ["leave", "road", "gate", "seat"]);
  const ids = [];
  for (const block of PREEXAM_BLOCKS) {
    assert.match(block.when, zh);
    assert.ok(block.items.length >= 3, block.id);
    for (const item of block.items) { assert.match(item.text, zh, item.id); ids.push(item.id); }
  }
  assert.equal(new Set(ids).size, ids.length, "item ids must be unique because ticks are saved by id");
  assert.match(PREEXAM_PRINCIPLE, zh);
});

test("it never states test-centre rules as fact and tells people to check their exam notice", () => {
  const text = JSON.stringify(PREEXAM_BLOCKS);
  assert.ok(text.includes("考試通知"));
  assert.ok(!/一定要帶|必須攜帶/.test(text));
});

test("the warm-up buttons point at real actions in the app", () => {
  assert.equal(PREEXAM_WARMUP.length, 4);
  for (const { action } of PREEXAM_WARMUP) assert.ok(app.includes(`case "${action}"`), `${action} has no handler`);
});

test("there are ten traps covering listening, grammar and Part 7, plus pacing, rescue tips and sources", () => {
  assert.equal(PREEXAM_TRAPS.length, 10);
  assert.equal(new Set(PREEXAM_TRAPS.map((trap) => trap.id)).size, 10);
  const parts = PREEXAM_TRAPS.map((trap) => trap.part).join(" ");
  for (const part of ["Part 1", "Part 2", "Part 3/4", "Part 5", "Part 7"]) assert.ok(parts.includes(part), part);
  assert.ok(PREEXAM_TRAPS.some((trap) => /insist/.test(trap.body) && /原形/.test(trap.body)));
  assert.ok(PREEXAM_PACE.rows.length >= 4 && PREEXAM_PACE.note.includes("調整"));
  assert.ok(PREEXAM_RESCUE.length >= 3);
  assert.ok(PREEXAM_SOURCES.length >= 4);
  for (const source of PREEXAM_SOURCES) assert.match(source.href, /^https:\/\//);
});

test("the home page opens with the Daily Pick; exam-prep blocks are behind a flag and the long mocks are folded away (Paul, 2026-11-29)", () => {
  assert.ok(app.includes('["nav-ult", "精選"], ["nav-sw", "說與寫"], ["nav-tone", "語氣"], ["nav-meeting", "會議"], ["nav-review", "複習"], ["nav-more", "更多"]'));
  assert.ok(app.includes('["nav-practice", "練習"], ["nav-mock", "整套"]];'));
  assert.ok(app.includes("const EXAM_PREP_UI = false;"), "exam prep UI is switched off");
  assert.ok(app.includes("EXAM_PREP_UI ? preExamCard()") && app.includes("EXAM_PREP_UI ? examPrepBlocks()") && app.includes("EXAM_PREP_UI ? examInfoFolds()"), "exam prep blocks are guarded by the flag");
  const ult = app.indexOf('id="nav-ult"');
  const today = app.indexOf("${todayStrip(");
  const more = app.indexOf('id="nav-more"');
  const mock = app.indexOf('id="nav-mock"');
  assert.ok(ult > 0 && today > ult && more > today && mock > more, "order must be Daily Pick, today, more practice, then the mock fold");
  for (const action of ["preexam-open", "preexam-reset", "start-warmup", "preexam-tick"]) assert.ok(app.includes(action), action);
  assert.ok(app.includes('data-action="ultimate"') && app.includes("function renderUltimate"));
});

test("the visible home page no longer mentions the exam brand or exam-prep wording", () => {
  const page = readFileSync(new URL("../codex/index.html", import.meta.url), "utf8");
  const manifest = readFileSync(new URL("../codex/manifest.webmanifest", import.meta.url), "utf8");
  for (const text of [page, manifest]) assert.ok(!/TOEIC|多益|ETS/i.test(text), "no exam brand in the page shell or manifest");
  const start = app.indexOf('<header class="home-header">');
  const end = app.indexOf(String.fromCharCode(10) + "function ", start);
  const home = app.slice(start, end);
  assert.ok(start > 0 && end > start);
  assert.ok(!/TOEIC|多益|\bETS\b|備考|模考/.test(home), "home template has no exam brand or prep wording");
});
