import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { LESSONS } from '../codex/js/listening-lessons.js';

test('lessons include original audio, transcript, summary and useful phrases', () => {
  assert.equal(LESSONS.length, 39);
  for (const lesson of LESSONS.filter((x) => x.questions)) {
    assert.ok(lesson.questions.length >= 1);
    for (const k of lesson.questions) assert.ok(k.options.length >= 3 && k.answer >= 0 && k.answer < k.options.length && k.explanation, k.id);
  }
  assert.equal(new Set(LESSONS.map(x => x.id)).size, LESSONS.length);
  for (const lesson of LESSONS) {
    assert.ok(lesson.title && lesson.accent && lesson.summary && lesson.transcript);
    assert.ok(lesson.phrases.length >= 3);
    assert.ok(statSync(new URL(`../codex/${lesson.audio}`, import.meta.url)).size > 1000);
  }
});

test("trade-English lessons: 12 originals, accent mix 4/4/2/2, three questions each, Chinese transcript, no exam wording", () => {
  const trade = LESSONS.filter((x) => x.id.startsWith("trade-"));
  assert.equal(trade.length, 12);
  const count = (name) => trade.filter((x) => x.accent === name).length;
  assert.deepEqual([count("英式英語"), count("澳洲英語"), count("美式英語"), count("加拿大英語")], [4, 4, 2, 2]);
  const positions = [0, 0, 0, 0];
  for (const lesson of trade) {
    assert.equal(lesson.questions.length, 3, lesson.id);
    assert.ok(/[一-鿿]/.test(lesson.transcriptZh), lesson.id);
    const lineCount = (text) => text.split(String.fromCharCode(10)).length;
    assert.equal(lineCount(lesson.transcriptZh), lineCount(lesson.transcript), lesson.id);
    for (const k of lesson.questions) { assert.equal(k.options.length, 4, k.id); positions[k.answer] += 1; }
    assert.ok(!/(^|[^A-Za-z])(TOEIC|ETS|IELTS)([^A-Za-z]|$)|Part [1-7]/.test(JSON.stringify(lesson)), lesson.id);
  }
  assert.ok(Math.min(...positions) >= 6, "correct answers are spread across A-D: " + positions);
});
