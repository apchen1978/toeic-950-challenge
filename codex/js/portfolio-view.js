// 「關於這個作品」畫面（資料在 portfolio.js）。純 HTML 產生，不碰 DOM，方便測試。
import { ABOUT, CREDENTIALS, CONTACT, LINKS, AXES, POSITIONING, MODULES } from "./portfolio.js";

const esc = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function materialButton(material) {
  const label = `${esc(material.label)}<span class="zh-opt" lang="zh-Hant">${esc(material.labelZh)}</span>`;
  if (material.sw) return `<button type="button" class="btn small port-material" data-action="sw-item" data-id="${esc(material.sw)}">${label}</button>`;
  if (material.lesson) return `<button type="button" class="btn small port-material" data-action="lessons">${label}</button>`;
  if (material.ult) return `<button type="button" class="btn small port-material" data-action="ultimate">${label}</button>`;
  return "";
}

function moduleHtml(module, index) {
  const sample = module.sample;
  const steps = sample.steps.map(([min, en, zh]) => `<li><b>${min} min</b> · ${esc(en)}<br><span class="zh-line" lang="zh-Hant">${esc(zh)}</span></li>`).join("");
  const materials = sample.materials.length ? `<p class="port-materials"><b>Practice materials 練習素材：</b></p><div class="row">${sample.materials.map(materialButton).join("")}</div>` : "";
  return `<details class="card fold port-module" ${index === 0 ? "open" : ""}>
    <summary><h3>Unit ${index + 1} · ${esc(module.title)}</h3><span class="fold-hint" lang="zh-Hant">${esc(module.titleZh)} · ${module.skills.map(esc).join(" / ")}</span></summary>
    <p><b>Goal</b> ${esc(module.goalEn)}<br><span class="zh-line" lang="zh-Hant">目標：${esc(module.goalZh)}</span></p>
    <h4>Sample session · ${sample.minutes} min — ${esc(sample.topicEn)}<br><span class="zh-line" lang="zh-Hant">示範單元：${esc(sample.topicZh)}</span></h4>
    <ol class="port-steps">${steps}</ol>
    ${materials}
    <p><b>Homework</b> ${esc(sample.homeworkEn)}<br><span class="zh-line" lang="zh-Hant">作業：${esc(sample.homeworkZh)}</span></p>
    <p><b>How we check it</b> ${esc(sample.assessmentEn)}<br><span class="zh-line" lang="zh-Hant">評量重點：${esc(sample.assessmentZh)}</span></p>
  </details>`;
}

export function portfolioHtml() {
  const about = ABOUT.en || ABOUT.zh ? `<section class="card"><h2>About 關於 Paul</h2><p>${esc(ABOUT.en)}</p><p class="zh-line" lang="zh-Hant">${esc(ABOUT.zh)}</p></section>` : "";
  const credentials = CREDENTIALS.length ? `<section class="card"><h2>Credentials 資歷</h2><ul>${CREDENTIALS.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></section>` : "";
  const contact = CONTACT.href ? `<section class="card"><h2>Contact 聯絡</h2><p><a href="${esc(CONTACT.href)}" target="_blank" rel="noopener">${esc(CONTACT.label || CONTACT.href)}</a></p></section>` : "";
  const axes = AXES.map((a) => `<li><b>${esc(a.en)}</b> · <span lang="zh-Hant">${esc(a.zh)}</span><br>${esc(a.noteEn)}<br><span class="zh-line" lang="zh-Hant">${esc(a.noteZh)}</span></li>`).join("");
  const links = LINKS.length ? `<section class="card"><h2>Links 連結</h2><ul>${LINKS.map((l) => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul></section>` : "";
  const pillars = POSITIONING.pillars.map((p) => `<li><b>${esc(p.en)}</b> · <span lang="zh-Hant">${esc(p.zh)}</span><br>${esc(p.noteEn)}<br><span class="zh-line" lang="zh-Hant">${esc(p.noteZh)}</span></li>`).join("");
  return `<section class="card port-hero"><p class="section-kicker">ABOUT · 關於這個作品</p><h1>${esc(POSITIONING.titleEn)}</h1><p class="zh-line" lang="zh-Hant">${esc(POSITIONING.titleZh)}</p>
      <p>${esc(POSITIONING.taglineEn)}</p><p class="zh-line" lang="zh-Hant">${esc(POSITIONING.taglineZh)}</p>
      <p><b>Who it is for</b> ${esc(POSITIONING.forWhoEn)}<br><span class="zh-line" lang="zh-Hant">適合對象：${esc(POSITIONING.forWhoZh)}</span></p>
      <div class="row"><button class="btn" data-action="home">回首頁</button></div></section>
    <section class="card"><h2>Trade × English × AI</h2><ul class="port-pillars">${axes}</ul><p class="muted">Well Said is the English part of this work, standing next to the trade part.<br><span lang="zh-Hant">Well Said 是這個作品裡的英文這一塊，和貿易並列。</span></p></section>
    <section class="card"><h2>How we learn 學習方式</h2><ul class="port-pillars">${pillars}</ul></section>
    ${about}${credentials}
    <section class="card"><h2>Learning map 學習地圖 <span class="muted">· ${MODULES.length} units</span></h2><p class="muted">Each unit has one sample session (about 60 minutes) and practice materials on this site. Follow them in order, or pick the one you need.<br><span lang="zh-Hant">每個單元有一個示範單元（約 60 分鐘）和本站的練習素材；可以依序學，也可以只挑你需要的。</span></p></section>
    ${MODULES.map(moduleHtml).join("")}
    ${links}${contact}`;
}
