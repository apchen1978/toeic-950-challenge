// 「關於這個作品」畫面（資料在 portfolio.js）。純 HTML 產生，不碰 DOM，方便測試。
import { ABOUT, CREDENTIALS, CREDENTIALS_NOTE, EXPERIENCE, CONTACT, LINKS, AXES, POSITIONING, MODULES } from "./portfolio.js";

const esc = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const AXIS_META = {
  Trade: {
    cls: "port-axis-trade",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></svg>`
  },
  English: {
    cls: "port-axis-english",
    badge: "Well Said",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg>`
  },
  AI: {
    cls: "port-axis-ai",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>`
  }
};

const SKILL_META = {
  Listen: {
    cls: "port-skill-listen",
    chips: ["US", "UK", "CA", "AU"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.8"/><rect x="17" y="13" width="4" height="7" rx="1.8"/></svg>`
  },
  Read: {
    cls: "port-skill-read",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H12v16H5.5A2.5 2.5 0 0 1 3 17.5z"/><path d="M21 6.5A2.5 2.5 0 0 0 18.5 4H12v16h6.5a2.5 2.5 0 0 0 2.5-2.5z"/></svg>`
  },
  Speak: {
    cls: "port-skill-speak",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>`
  },
  Write: {
    cls: "port-skill-write",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/></svg>`
  }
};

function skillKey(label) {
  const head = String(label || "").split(":")[0].trim();
  return SKILL_META[head] ? head : "Listen";
}

function materialButton(material) {
  const label = `${esc(material.label)}<span class="zh-opt" lang="zh-Hant">${esc(material.labelZh)}</span>`;
  if (material.sw) return `<button type="button" class="btn small port-material" data-action="sw-item" data-id="${esc(material.sw)}">${label}</button>`;
  if (material.lesson) return `<button type="button" class="btn small port-material" data-action="lessons">${label}</button>`;
  if (material.ult) return `<button type="button" class="btn small port-material" data-action="ultimate">${label}</button>`;
  return "";
}

function moduleHtml(module, index) {
  const sample = module.sample;
  const num = String(index + 1).padStart(2, "0");
  const skillTags = module.skills.map((skill) => {
    const meta = SKILL_META[skill] || SKILL_META.Listen;
    return `<span class="port-chip ${meta.cls}">${esc(skill)}</span>`;
  }).join("");
  const timeline = sample.steps.map(([min], i) => `<span class="port-seg port-seg-${(i % 5) + 1}" style="flex-grow:${min}" title="${min} min">${min}m</span>`).join("");
  const steps = sample.steps.map(([min, en, zh]) => `<li><span class="port-min">${min} min</span><div class="port-step-body">${esc(en)}<br><span class="zh-line" lang="zh-Hant">${esc(zh)}</span></div></li>`).join("");
  const materials = sample.materials.length
    ? `<div class="port-materials-box"><p class="port-materials"><b>Practice materials 練習素材</b></p><div class="row">${sample.materials.map(materialButton).join("")}</div></div>`
    : "";
  return `<details class="card fold port-module" ${index === 0 ? "open" : ""}>
    <summary class="port-module-head">
      <div class="port-module-title">
        <span class="port-unit-num">${num}</span>
        <div>
          <h3>Unit ${index + 1} · ${esc(module.title)}</h3>
          <span class="fold-hint" lang="zh-Hant">${esc(module.titleZh)}</span>
        </div>
      </div>
      <div class="port-skill-tags">${skillTags}</div>
    </summary>
    <div class="port-module-body">
      <div class="port-goal"><b>Goal 目標</b><p>${esc(module.goalEn)}<br><span class="zh-line" lang="zh-Hant">${esc(module.goalZh)}</span></p></div>
      <div class="port-session-head">
        <h4>Sample session · ${sample.minutes} min — ${esc(sample.topicEn)}<br><span class="zh-line" lang="zh-Hant">示範單元：${esc(sample.topicZh)}</span></h4>
        <div class="port-timeline" aria-hidden="true">${timeline}</div>
      </div>
      <ol class="port-steps">${steps}</ol>
      ${materials}
      <div class="port-footer-grid">
        <div class="port-foot-card"><b>Homework 作業</b><p>${esc(sample.homeworkEn)}<br><span class="zh-line" lang="zh-Hant">${esc(sample.homeworkZh)}</span></p></div>
        <div class="port-foot-card"><b>How we check it 評量重點</b><p>${esc(sample.assessmentEn)}<br><span class="zh-line" lang="zh-Hant">${esc(sample.assessmentZh)}</span></p></div>
      </div>
    </div>
  </details>`;
}

export function portfolioHtml() {
  const about = ABOUT.en || ABOUT.zh ? `<section class="card"><h2>About 關於 Paul</h2><p>${esc(ABOUT.en)}</p><p class="zh-line" lang="zh-Hant">${esc(ABOUT.zh)}</p></section>` : "";
  const credentials = CREDENTIALS.length ? `<section class="card"><h2>Credentials 資歷</h2><ul>${CREDENTIALS.map(([en, zh]) => `<li>${esc(en)}<br><span class="zh-line" lang="zh-Hant">${esc(zh)}</span></li>`).join("")}</ul><p class="muted">${esc(CREDENTIALS_NOTE.en)}<br><span lang="zh-Hant">${esc(CREDENTIALS_NOTE.zh)}</span></p></section>` : "";
  const contact = CONTACT.href ? `<section class="card"><h2>Contact 聯絡</h2><p><a href="${esc(CONTACT.href)}" target="_blank" rel="noopener">${esc(CONTACT.label || CONTACT.href)}</a></p></section>` : "";
  const experience = EXPERIENCE.length ? `<section class="card"><h2>Experience 工作經歷</h2><ul>${EXPERIENCE.map(([en, zh]) => `<li>${esc(en)}<br><span class="zh-line" lang="zh-Hant">${esc(zh)}</span></li>`).join("")}</ul></section>` : "";
  const axes = AXES.map((a) => {
    const meta = AXIS_META[a.en] || AXIS_META.Trade;
    const badge = meta.badge ? `<span class="port-axis-badge">${esc(meta.badge)}</span>` : "";
    return `<li class="port-axis-card ${meta.cls}">
      <div class="port-axis-top"><span class="port-icon">${meta.icon}</span>${badge}</div>
      <h3>${esc(a.en)} <span class="port-zh-sub" lang="zh-Hant">${esc(a.zh)}</span></h3>
      <p>${esc(a.noteEn)}</p>
      <p class="zh-line" lang="zh-Hant">${esc(a.noteZh)}</p>
    </li>`;
  }).join("");
  const links = LINKS.length ? `<section class="card"><h2>Links 連結</h2><ul>${LINKS.map((l) => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul></section>` : "";
  const pillars = POSITIONING.pillars.map((p) => {
    const key = skillKey(p.en);
    const meta = SKILL_META[key];
    const chips = meta.chips ? `<div class="port-accent-chips">${meta.chips.map((c) => `<span>${c}</span>`).join("")}</div>` : "";
    return `<li class="port-pillar-card ${meta.cls}">
      <div class="port-pillar-top"><span class="port-icon">${meta.icon}</span>${chips}</div>
      <h3>${esc(p.en)}</h3>
      <p class="port-pillar-zh" lang="zh-Hant">${esc(p.zh)}</p>
      <p>${esc(p.noteEn)}</p>
      <p class="zh-line" lang="zh-Hant">${esc(p.noteZh)}</p>
    </li>`;
  }).join("");

  return `<section class="card port-hero">
      <div class="port-hero-grid">
        <div class="port-hero-copy">
          <p class="section-kicker">ABOUT · 關於這個作品</p>
          <h1>${esc(POSITIONING.titleEn)}</h1>
          <p class="port-hero-zh" lang="zh-Hant">${esc(POSITIONING.titleZh)}</p>
          <p class="port-hero-lead">${esc(POSITIONING.taglineEn)}</p>
          <p class="zh-line" lang="zh-Hant">${esc(POSITIONING.taglineZh)}</p>
          <div class="port-forwho"><b>Who it is for 適合對象</b><p>${esc(POSITIONING.forWhoEn)}<br><span class="zh-line" lang="zh-Hant">${esc(POSITIONING.forWhoZh)}</span></p></div>
          <div class="row"><button class="btn primary" data-action="home">回首頁</button></div>
        </div>
        <figure class="port-cover">
          <img src="images/portfolio-hero.jpg" alt="Sunlit oak desk with deep-teal headphones, open cream notebook, brass globe, and ceramic espresso cup" loading="eager" decoding="async">
        </figure>
      </div>
      <div class="port-stats">
        <div class="port-stat"><b>4</b><span>Accents · 美英加澳</span></div>
        <div class="port-stat"><b>${MODULES.length}</b><span>Units · 實戰主題</span></div>
        <div class="port-stat"><b>60m</b><span>Session · 示範節奏</span></div>
        <div class="port-stat"><b>EN / 中文</b><span>Bilingual · 雙語支援</span></div>
      </div>
    </section>
    <section class="card port-axes-section">
      <p class="section-kicker">THREE PILLARS · 核心架構</p>
      <h2>Trade × English × AI</h2>
      <ul class="port-axes-grid">${axes}</ul>
      <p class="port-axes-note">Well Said is the English part of this work, standing next to the trade part.<br><span lang="zh-Hant">Well Said 是這個作品裡的英文這一塊，和貿易並列。</span></p>
    </section>
    <section class="card port-learn-section">
      <p class="section-kicker">FOUR SKILLS · 練習方法</p>
      <h2>How we learn 學習方式</h2>
      <ul class="port-pillars-grid">${pillars}</ul>
    </section>
    ${about}${credentials}${experience}
    <section class="card port-map-card">
      <figure class="port-banner">
        <img src="images/portfolio-map-banner.jpg" alt="Overhead study desk with brass compass, sealed cream envelope, teal fountain pen, audio dials, and eucalyptus leaves" loading="lazy" decoding="async">
      </figure>
      <div class="port-map-copy">
        <p class="section-kicker">CURRICULUM · 實戰路徑</p>
        <h2>Learning map 學習地圖 <span class="port-count-pill">${MODULES.length} units</span></h2>
        <p class="muted">Each unit has one sample session (about 60 minutes) and practice materials on this site. Follow them in order, or pick the one you need.<br><span lang="zh-Hant">每個單元有一個示範單元（約 60 分鐘）和本站的練習素材；可以依序學，也可以只挑你需要的。</span></p>
      </div>
    </section>
    ${MODULES.map(moduleHtml).join("")}
    ${links}${contact}`;
}
