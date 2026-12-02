import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { POSITIONING, MODULES, ABOUT, CREDENTIALS, EXPERIENCE, CONTACT, LINKS, AXES } from "../codex/js/portfolio.js";
import { portfolioHtml } from "../codex/js/portfolio-view.js";
import { SW_WRITING, SW_SPEAKING } from "../codex/js/speak-write.js";
import { LESSONS } from "../codex/js/listening-lessons.js";

const zh = /[一-鿿]/;
const en = /[A-Za-z]/;

test("the positioning and every unit are in English and Chinese, each with one sample lesson", () => {
  assert.ok(en.test(POSITIONING.titleEn) && zh.test(POSITIONING.titleZh));
  assert.ok(POSITIONING.pillars.length === 4 && POSITIONING.pillars.every((p) => en.test(p.noteEn) && zh.test(p.noteZh)));
  assert.ok(MODULES.length >= 6);
  assert.equal(new Set(MODULES.map((m) => m.id)).size, MODULES.length);
  for (const module of MODULES) {
    assert.ok(en.test(module.title) && zh.test(module.titleZh) && en.test(module.goalEn) && zh.test(module.goalZh), module.id);
    const sample = module.sample;
    assert.ok(sample.minutes >= 45 && sample.minutes <= 90, module.id);
    assert.ok(sample.steps.length >= 4, module.id);
    const total = sample.steps.reduce((sum, [min]) => sum + min, 0);
    assert.equal(total, sample.minutes, `${module.id} steps add up to the lesson length`);
    for (const [, textEn, textZh] of sample.steps) assert.ok(en.test(textEn) && zh.test(textZh), module.id);
    assert.ok(en.test(sample.homeworkEn) && zh.test(sample.homeworkZh) && en.test(sample.assessmentEn) && zh.test(sample.assessmentZh), module.id);
  }
});

test("practice materials point at things that exist on the site", () => {
  const swIds = new Set([...SW_WRITING, ...SW_SPEAKING].map((item) => item.id));
  for (const module of MODULES) {
    for (const material of module.sample.materials) {
      assert.ok(en.test(material.label) && zh.test(material.labelZh), module.id);
      if (material.sw) assert.ok(swIds.has(material.sw), `${module.id}: ${material.sw}`);
      else assert.ok(material.lesson || material.ult, module.id);
    }
  }
  assert.ok(LESSONS.length > 20, "the listening lessons exist");
});

test("the page presents Trade, English and AI side by side", () => {
  assert.deepEqual(AXES.map((a) => a.en), ["Trade", "English", "AI"]);
  for (const axis of AXES) assert.ok(en.test(axis.noteEn) && zh.test(axis.noteZh), axis.en);
  const html = portfolioHtml();
  assert.ok(html.includes("Trade × English × AI") && html.includes("standing next to the trade part"));
});

test("personal details are filled in from facts Paul already published, and the page never invents credentials", () => {
  assert.ok(en.test(ABOUT.en) && zh.test(ABOUT.zh));
  assert.equal(CREDENTIALS.length, 4);
  for (const [a, b] of [...CREDENTIALS, ...EXPERIENCE]) assert.ok(en.test(a) && zh.test(b) && !zh.test(a), a);
  assert.ok(CREDENTIALS.some(([, b]) => b.includes("多益金牌證書")), "the gold certificate Paul asked for");
  assert.deepEqual(EXPERIENCE.map(([, b]) => b), ["國際業務總監", "行銷總監", "財務會計主管", "企業主特助"]);
  assert.ok(!JSON.stringify(EXPERIENCE).includes("銀行"), "the bank role was removed at Paul's request");
  assert.ok(CONTACT.href.startsWith("https://paulstradecraft.com/"));
  assert.ok(LINKS.length === 1 && LINKS[0].href.startsWith("https://"));
  const html = portfolioHtml();
  for (const needle of ["About 關於 Paul", "Credentials 資歷", "Experience 工作經歷", "Contact 聯絡", "Links 連結"]) assert.ok(html.includes(needle), needle);
  assert.ok(html.includes("registered trademark of ETS") && html.includes("not affiliated with or endorsed by ETS"), "trademark note sits with the credential");
  assert.ok(/(TOEIC|多益)/.test(JSON.stringify(CREDENTIALS)) && !/(TOEIC|多益)/.test(ABOUT.en + ABOUT.zh), "the exam name appears only in the credentials, not in the intro");
  assert.ok(MODULES.every((m) => html.includes(m.title)));
  assert.ok(!/teach|tutor|hire|rates?|price/i.test(html.replace(/Sample session/g, "")), "the page does not sound like a teaching service");
});

test("the home page links to the teaching page and the offline shell caches it", () => {
  const app = readFileSync(new URL("../codex/js/app.js", import.meta.url), "utf8");
  const worker = readFileSync(new URL("../codex/sw.js", import.meta.url), "utf8");
  assert.ok(app.includes('data-action="portfolio"') && app.includes('case "portfolio"'));
  assert.ok(worker.includes("js/portfolio.js") && worker.includes("js/portfolio-view.js"));
});
