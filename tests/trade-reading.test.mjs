import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ZH } from "../codex/js/eve-zh.js";

const bank = JSON.parse(readFileSync(new URL("../codex/data/questions.json", import.meta.url), "utf8"));
const app = readFileSync(new URL("../codex/js/app.js", import.meta.url), "utf8");
const groups = bank.groups.filter((group) => group.id.startsWith("g-trade-r"));
const zh = /[一-鿿]/;

test("trade reading: 8 groups, 24 questions, one set, answers spread evenly over A-D", () => {
  assert.equal(groups.length, 8);
  const set = bank.meta.sets.find((item) => item.id === "trade-reading-8");
  assert.deepEqual(set.groupIds, groups.map((group) => group.id));
  const questions = groups.flatMap((group) => group.questions);
  assert.equal(questions.length, 24);
  const positions = [0, 0, 0, 0];
  for (const question of questions) {
    assert.equal(question.options.length, 4, question.id);
    assert.equal(new Set(question.options).size, 4, `${question.id}: options are different`);
    positions[question.answer] += 1;
    assert.ok(question.explanation.length > 20, question.id);
  }
  assert.deepEqual(positions, [6, 6, 6, 6]);
});

test("trade reading: every group has a Chinese translation of each document and each question", () => {
  for (const group of groups) {
    assert.equal(ZH.groups[group.id].docs.length, group.passage.docs.length, group.id);
    assert.ok(ZH.groups[group.id].docs.every((doc) => zh.test(doc)), group.id);
    for (const question of group.questions) {
      const entry = ZH.questions[question.id];
      assert.ok(entry && zh.test(entry.p) && entry.o.length === 4 && entry.o.every((option) => zh.test(option)), question.id);
    }
  }
});

test("trade reading: two-document groups carry a cross-reference question; no exam wording; the home card starts the set", () => {
  for (const group of groups) {
    if (group.passage.docs.length > 1) assert.ok(group.questions.some((question) => question.crossRef === true && /Cross-reference:/.test(question.explanation)), group.id);
  }
  assert.ok(!/(^|[^A-Za-z])(TOEIC|ETS|IELTS)([^A-Za-z]|$)/.test(JSON.stringify(groups)));
  assert.ok(app.includes('data-form="trade-reading-8"'));
});
