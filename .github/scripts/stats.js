'use strict';
// Карточка статистики профиля: языки и проекты по ОТКРЫТЫМ репозиториям FpvPrince и datadiver-ru.
// Запускается GitHub Actions раз в день (.github/workflows/profile.yml), пишет assets/stats.svg и assets/stats-light.svg.
// Без сторонних сервисов: только GitHub API. Закрытые репозитории сюда не попадают.
const fs = require('fs');
const path = require('path');

const OWNERS = [['users', 'FpvPrince'], ['orgs', 'datadiver-ru']];
const token = process.env.GITHUB_TOKEN;
const H = { 'User-Agent': 'profile-stats', Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };

async function get(url) {
  for (let i = 0; ; i++) {
    const r = await fetch(url, { headers: H });
    if (r.ok) return r.json();
    if (i >= 3 || r.status < 500) throw new Error(`${r.status} ${url}`);
    await new Promise((ok) => setTimeout(ok, 2000 * (i + 1))); // временный сбой GitHub – повторяем
  }
}

const COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', Rust: '#dea584', Dart: '#00B4AB', C: '#8a8f99',
  'C++': '#f34b7d', PowerShell: '#4f8fd6', HTML: '#e34c26', CSS: '#7e57c2', Shell: '#89e051', Kotlin: '#A97BFF', Swift: '#F05138',
};

(async () => {
  const repos = [];
  for (const [kind, name] of OWNERS) {
    for (let page = 1; page < 5; page++) {
      const list = await get(`https://api.github.com/${kind}/${name}/repos?per_page=100&type=public&page=${page}`);
      repos.push(...list.filter((r) => !r.fork && !r.private && !r.archived && r.name !== name));
      if (list.length < 100) break;
    }
  }
  const langs = {};
  for (const r of repos) {
    const l = await get(r.languages_url);
    for (const [k, v] of Object.entries(l)) langs[k] = (langs[k] || 0) + v;
  }
  const total = Object.values(langs).reduce((a, b) => a + b, 0) || 1;
  let top = Object.entries(langs).sort((a, b) => b[1] - a[1]);
  const rest = top.slice(6).reduce((a, [, v]) => a + v, 0);
  top = top.slice(0, 6);
  if (rest) top.push(['Другие', rest]);
  const days = repos.map((r) => new Date(r.pushed_at)).sort((a, b) => b - a);
  const last = days[0] ? days[0].toISOString().slice(0, 10).split('-').reverse().join('.') : '–';
  const recent = days.filter(d => Date.now() - d.getTime() < 30 * 86400000).length;
  // Count only public projects with a published release, excluding drafts.
  const releases = [];
  for (const repo of repos.filter(r => r.visibility === 'public')) {
    const list = await get(repo.url + '/releases?per_page=5');
    for (const release of list.filter(x => !x.draft && x.published_at))
      releases.push({ name: repo.name, tag: release.tag_name, date: release.published_at });
  }
  releases.sort((a,b) => b.date.localeCompare(a.date));
  const stat = { recent, releases, repos: repos.length, langs: Object.keys(langs).length, last };
  for (const light of [false, true]) fs.writeFileSync(path.join(__dirname, '..', '..', 'assets', light ? 'stats-light.svg' : 'stats.svg'), render(top, total, stat, light));
  console.log(`repos=${stat.repos} langs=${stat.langs} last=${last}`);
})().catch((e) => { console.error(e.message); process.exit(1); });

// палитра AXIOM RITE: фиолетовый, слоновая кость и их оттенки, «Другие» – графит
const PAL = (light) => light
  ? ['#7a63a8', '#A18ACB', '#0A0A0C', '#c9bce3', '#4b3f6e', '#8a8994', '#c9c8c2']
  : ['#A18ACB', '#ECEBE6', '#7a63a8', '#c9bce3', '#4b3f6e', '#8a8994', '#33333d'];

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function render(top, total, stat, light) {
  const T = light
    ? { bg1: '#ECEBE6', bg2: '#ECEBE6', line: '#cfccc4', ink: '#0A0A0C', mut: '#5c5b66', acc: '#7a63a8', track: '#dcdad3' }
    : { bg1: '#0A0A0C', bg2: '#0A0A0C', line: '#24242C', ink: '#ECEBE6', mut: '#9a99a3', acc: '#A18ACB', track: '#24242C' };
  const W = 600, Hh = 364, x0 = 36, bw = W - 72;
  let x = x0;
  const segs = top.map(([k, v], i) => {
    const w = Math.max(2, (v / total) * bw);
    const s = `<rect class="seg" style="animation-delay:${(i * 0.12).toFixed(2)}s" x="${x.toFixed(1)}" y="96" width="${w.toFixed(1)}" height="12" fill="${PAL(light)[i]}"/>`;
    x += w;
    return s;
  }).join('');
  const legend = top.map(([k, v], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const lx = x0 + col * 180, ly = 140 + row * 26;
    return `<g class="leg" style="animation-delay:${(0.4 + i * 0.08).toFixed(2)}s"><circle cx="${lx + 5}" cy="${ly - 4}" r="5" fill="${PAL(light)[i]}"/><text x="${lx + 16}" y="${ly}" fill="${T.ink}">${esc(k)} <tspan fill="${T.mut}">${((v / total) * 100).toFixed(1)}%</tspan></text></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="Языки открытых проектов">
<style>
text{font:500 13px Manrope,'Segoe UI',system-ui,-apple-system,Arial,sans-serif}
.k{font-size:12px;letter-spacing:.22em}
.seg{transform-box:fill-box;transform-origin:left center;animation:grow .9s cubic-bezier(.2,.7,.2,1) both}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.leg{animation:fade .6s ease-out both}@keyframes fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
</style>
<defs><radialGradient id="bg" cx=".85" cy=".2" r="1"><stop offset="0" stop-color="${T.bg1}"/><stop offset="1" stop-color="${T.bg2}"/></radialGradient>
<clipPath id="bar"><rect x="${x0}" y="96" width="${bw}" height="12" rx="6"/></clipPath></defs>
<rect x=".5" y=".5" width="${W - 1}" height="${Hh - 1}" rx="20" fill="url(#bg)" stroke="${T.line}"/>
<text class="k" x="${x0}" y="46" fill="${T.acc}">AXIOM RITE · ОТКРЫТЫЕ ПРОЕКТЫ</text>
<text x="${x0}" y="74" fill="${T.mut}">${stat.repos} репозиториев · ${stat.langs} языков · последний push ${esc(stat.last)}</text>
<rect x="${x0}" y="96" width="${bw}" height="12" rx="6" fill="${T.track}"/>
<g clip-path="url(#bar)">${segs}</g>
${legend}
<path d="M36 218H564" stroke="${T.line}"/>
<text class="k" x="36" y="247" fill="${T.acc}">ЗА 30 ДНЕЙ</text>
<text x="36" y="291" fill="${T.ink}" style="font-size:34px">${stat.recent}</text>
<text x="36" y="321" fill="${T.mut}">активных проектов</text>
<text class="k" x="214" y="247" fill="${T.acc}">ПОСЛЕДНИЕ РЕЛИЗЫ</text>
${stat.releases.slice(0,3).map(({name,tag,date},i) => `<text x="214" y="${275+i*25}" fill="${T.ink}">${esc((name+' · '+tag).slice(0,32))}</text><text x="564" y="${275+i*25}" text-anchor="end" fill="${T.mut}">${date.slice(0,10)}</text>`).join('') || `<text x="214" y="275" fill="${T.mut}">Нет публичных релизов</text>`}
</svg>`;
}
