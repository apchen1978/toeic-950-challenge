import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SW_WRITING, SW_SPEAKING } from "../codex/js/speak-write.js";
import { swListHtml, swItemHtml, findSwItem } from "../codex/js/sw-view.js";

const zh = /[一-鿿]/;
const en = /[A-Za-z]/;

test("every writing and speaking item has English and Chinese for the prompt, model, phrases and self-check", () => {
  const all = [...SW_WRITING, ...SW_SPEAKING];
  assert.equal(new Set(all.map((item) => item.id)).size, all.length, "ids are unique");
  for (const item of all) {
    assert.ok(en.test(item.title) && zh.test(item.titleZh), item.id);
    assert.ok(item.model.length && item.model.length === item.modelZh.length, `${item.id} model lines line up`);
    assert.ok(item.model.some((line) => en.test(line)) && item.modelZh.some((line) => zh.test(line)), item.id);
    assert.ok(item.phrases.length >= 3 && item.phrases.every(([a, b]) => en.test(a) && zh.test(b)), item.id);
    assert.equal(item.checklist.length, item.checklistZh.length, item.id);
    assert.ok(item.checklist.length >= 3, item.id);
  }
  for (const item of SW_WRITING) {
    assert.equal(item.incoming.length, item.incomingZh.length, `${item.id} prompt lines line up`);
    assert.equal(item.tasks.length, item.tasksZh.length, item.id);
    assert.ok(item.tasks.length >= 3 && item.minutes >= 10, item.id);
  }
  for (const item of SW_SPEAKING) {
    assert.equal(item.prompt.length, item.promptZh.length, `${item.id} prompt lines line up`);
    assert.ok(item.prepSec > 0 && item.speakSec >= 15, item.id);
  }
});

test("the list and the item pages render the right controls", () => {
  const list = swListHtml({});
  for (const item of [...SW_WRITING, ...SW_SPEAKING]) assert.ok(list.includes(`data-id="${item.id}"`), item.id);
  const writing = swItemHtml(SW_WRITING[0].id, {});
  assert.ok(writing.includes('id="sw-text"') && writing.includes('data-action="sw-timer"') && writing.includes("自評清單"));
  const speaking = swItemHtml(SW_SPEAKING[0].id, {});
  assert.ok(speaking.includes('data-action="sw-speak"') && speaking.includes('id="sw-playback"') && speaking.includes("參考範例"));
  assert.ok(findSwItem("s-conference-schedule").table.rows.length >= 4);
  assert.ok(swItemHtml("s-conference-schedule", {}).includes("<table>"));
});

test("the home page links to Speak & Write and the offline shell caches its files", () => {
  const app = readFileSync(new URL("../codex/js/app.js", import.meta.url), "utf8");
  const worker = readFileSync(new URL("../codex/sw.js", import.meta.url), "utf8");
  assert.ok(app.includes('data-action="sw-open"') && app.includes('case "sw-item"') && app.includes("swAction(d.action, d)"));
  assert.ok(worker.includes("js/speak-write.js") && worker.includes("js/sw-view.js"));
  const bank = JSON.parse(readFileSync(new URL("../codex/data/questions.json", import.meta.url), "utf8"));
  for (const item of SW_SPEAKING.filter((x) => x.image)) assert.ok(readFileSync(new URL(`../codex/${item.image}`, import.meta.url)).length > 1000, item.image);
  assert.ok(bank.groups.length > 0);
});
