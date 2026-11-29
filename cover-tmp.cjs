const fs = require('fs');
const nl = (s) => s.split('\r\n').join('\n');
const rw = (p, fn) => { let s = fs.readFileSync(p, 'utf8'); const c = s.includes('\r\n'); s = nl(s); s = fn(s); fs.writeFileSync(p, c ? s.split('\n').join('\r\n') : s); };
const rep = (s, o, n) => { if (!s.includes(o)) throw new Error('missing ' + o.slice(0, 70)); return s.replace(o, () => n); };

rw('codex/js/app.js', (s) => rep(s, '<h1>Well Said<br><span>Biz English</span></h1>', '<h1><span class="brand-gold">Well Said</span><span class="brand-sub">Biz English</span></h1>'));

rw('codex/index.html', (s) => {
  s = rep(s, '<meta name="theme-color" content="#1f4fd8">', '<meta name="theme-color" content="#204f60">');
  const a = s.indexOf('<link rel="icon" href="data:image/svg+xml,');
  const b = s.indexOf('">', a) + 2;
  if (a < 0) throw new Error('favicon');
  const icon = "<link rel=\"icon\" href=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23184554'/%3E%3Ccircle cx='16' cy='16' r='11' fill='none' stroke='%23d4af37' stroke-width='1.2'/%3E%3Ctext x='15.4' y='21.6' font-size='15' font-family='Georgia,serif' font-style='italic' font-weight='700' text-anchor='middle' fill='%23e2c168'%3EW%3C/text%3E%3C/svg%3E\">";
  return s.slice(0, a) + icon + s.slice(b);
});
rw('codex/manifest.webmanifest', (s) => {
  s = rep(s, '"background_color": "#ffffff"', '"background_color": "#f5f4f0"');
  return rep(s, '"theme_color": "#1f4fd8"', '"theme_color": "#204f60"');
});

rw('codex/styles.css', (s) => s + `
/* Cover: "Well Said" in gold (the gold-certificate idea), "Biz English" keeps the brand teal. */
.home-header { position: relative; padding: 30px 0 28px; border-bottom: 0; margin-bottom: 26px; }
.home-header::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: linear-gradient(90deg, rgba(201, 162, 74, .85), rgba(201, 162, 74, .35) 45%, rgba(201, 162, 74, 0)); }
.home-eyebrow { color: #8a6a1f; letter-spacing: .24em; font-size: .75rem; margin-bottom: 16px; }
.home-eyebrow span { color: rgba(138, 106, 31, .45); }
.home-header h1 { display: flex; flex-direction: column; align-items: flex-start; letter-spacing: -.03em; line-height: 1; }
.home-header h1 .brand-gold { font: italic 700 clamp(2.9rem, 9vw, 4.8rem)/1.02 Georgia, 'Times New Roman', serif; letter-spacing: -.03em; color: #b8893a; padding: 0 .08em .04em 0; }
@supports ((-webkit-background-clip: text) or (background-clip: text)) {
  .home-header h1 .brand-gold { background-image: linear-gradient(100deg, #8a6a1f 0%, #c9a24a 24%, #f2dc8f 48%, #c9a24a 68%, #8a6a1f 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; }
}
.home-header h1 .brand-sub { display: flex; align-items: center; gap: 12px; margin-top: 16px; font: 600 clamp(.95rem, 2.6vw, 1.2rem)/1.2 system-ui, -apple-system, "Segoe UI", "Noto Sans TC", sans-serif; letter-spacing: .3em; text-transform: uppercase; color: var(--brand); }
.home-header h1 .brand-sub::before { content: ""; width: 30px; height: 1px; background: #c9a24a; }
.home-intro { margin-top: 20px; font-size: 1.0625rem; max-width: 34em; }
.home-collab { background: transparent; border-left: 2px solid #c9a24a; border-radius: 0; padding: 4px 0 4px 12px; }
@media (prefers-color-scheme: dark) {
  .home-eyebrow { color: #e1c48a; }
  .home-eyebrow span { color: rgba(225, 196, 138, .45); }
  .home-header h1 .brand-gold { color: #e2c168; }
  @supports ((-webkit-background-clip: text) or (background-clip: text)) {
    .home-header h1 .brand-gold { background-image: linear-gradient(100deg, #b58a2a 0%, #d4af37 26%, #f6e3a1 50%, #d4af37 70%, #b58a2a 100%); }
  }
}
@media (max-width: 640px) {
  .home-header { padding: 20px 0 20px; margin-bottom: 16px; }
  .home-eyebrow { margin-bottom: 10px; letter-spacing: .18em; }
  .home-header h1 .brand-gold { font-size: 3rem; }
  .home-header h1 .brand-sub { margin-top: 12px; letter-spacing: .26em; font-size: .9rem; }
  .home-intro { margin-top: 14px; font-size: 1rem; }
}
`);
rw('codex/sw.js', (s) => rep(s, 'toeic950-codex-v140', 'toeic950-codex-v141'));
rw('tests/shell-cache.test.mjs', (s) => rep(s, 'toeic950-codex-v140', 'toeic950-codex-v141'));
console.log('ok');
