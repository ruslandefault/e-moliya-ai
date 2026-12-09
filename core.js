'use strict';
/* ===================== Yordamchi funksiyalar ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sum = a => a.reduce((x, y) => x + y, 0);
const fmt = (n, d = 1) => {
  const neg = n < 0; const s = Math.abs(+n).toFixed(d); const [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (f ? '.' + f : '');
};
const fmt0 = n => fmt(n, 0);
const axFmt = v => fmt(v, v % 1 ? 1 : 0);
const debounce = (f, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };
let _seed = 11;
const rnd = () => (_seed = (_seed * 16807) % 2147483647, (_seed - 1) / 2147483646);
const walk = (n, start, vol, trend = 0) => { let v = start; return Array.from({ length: n }, () => { v = Math.max(1, v + (rnd() - .5) * vol + trend); return +v.toFixed(1); }); };
const uid = () => 'u' + Math.random().toString(36).slice(2, 9);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ===================== Ikonkalar (Lucide uslubida) ===================== */
const ICONS = {
  key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  dash: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  bar: '<path d="M3 3v18h18"/><path d="M7 16v-4"/><path d="M12 16V8"/><path d="M17 16v-7"/>',
  clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  listcheck: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  sliders: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>',
  tup: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
  tdown: '<path d="M7 7l10 10"/><path d="M17 8v9H8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  chev: '<path d="m6 9 6 6 6-6"/>', chevl: '<path d="m15 18-6-6 6-6"/>', chevr: '<path d="m9 18 6-6-6-6"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  clipfile: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  bank: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkc: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  xc: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>',
  play: '<path d="M6 3l14 9-14 9z"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  trend: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
  panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  table: '<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  arrowr: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
};
const ic = (n, s = 18, sw = 1.9) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;

/* ===================== Demo ma'lumotlar ===================== */
const MONTHS = ['Dek 25', 'Yan 26', 'Fev 26', 'Mar 26', 'Apr 26', 'May 26', 'Iyn 26', 'Iyl 26', 'Avg 26', 'Sen 26', 'Okt 26', 'Noy 26'];
const REGIONS = [
  { id: 'qqr', n: "Qoraqalpog'iston R.", s: 'QQR', r: 1, c: 1, ih: 151.3, xr: 84.6, g: .09, risk: 58, org: 412 },
  { id: 'xor', n: 'Xorazm viloyati', s: 'XOR', r: 2, c: 1, ih: 128.6, xr: 71.2, g: .07, risk: 44, org: 318 },
  { id: 'nav', n: 'Navoiy viloyati', s: 'NAV', r: 1, c: 3, ih: 104.9, xr: 66.8, g: .06, risk: 39, org: 276 },
  { id: 'bux', n: 'Buxoro viloyati', s: 'BUX', r: 2, c: 2, ih: 142.1, xr: 79.4, g: .08, risk: 47, org: 344 },
  { id: 'sam', n: 'Samarqand viloyati', s: 'SAM', r: 2, c: 3, ih: 241.9, xr: 138.7, g: .12, risk: 63, org: 521 },
  { id: 'jiz', n: 'Jizzax viloyati', s: 'JIZ', r: 2, c: 4, ih: 98.4, xr: 52.3, g: .07, risk: 41, org: 241 },
  { id: 'qas', n: 'Qashqadaryo viloyati', s: 'QAS', r: 3, c: 3, ih: 189.2, xr: 102.5, g: .10, risk: 56, org: 463 },
  { id: 'sur', n: 'Surxondaryo viloyati', s: 'SUR', r: 3, c: 4, ih: 163.8, xr: 88.1, g: .08, risk: 49, org: 398 },
  { id: 'sir', n: 'Sirdaryo viloyati', s: 'SIR', r: 2, c: 5, ih: 71.2, xr: 39.6, g: .05, risk: 35, org: 187 },
  { id: 'tsh', n: 'Toshkent shahri', s: 'TSH', r: 1, c: 5, ih: 412.6, xr: 246.9, g: .11, risk: 52, org: 736 },
  { id: 'tsv', n: 'Toshkent viloyati', s: 'TSV', r: 1, c: 6, ih: 268.3, xr: 171.4, g: .16, risk: 71, org: 584 },
  { id: 'nam', n: 'Namangan viloyati', s: 'NAM', r: 1, c: 7, ih: 181.5, xr: 97.3, g: .09, risk: 46, org: 442 },
  { id: 'far', n: "Farg'ona viloyati", s: 'FAR', r: 2, c: 6, ih: 228.4, xr: 121.8, g: .19, risk: 67, org: 503 },
  { id: 'and', n: 'Andijon viloyati', s: 'AND', r: 2, c: 7, ih: 196.7, xr: 104.2, g: .08, risk: 43, org: 467 },
];
const shortReg = n => n.replace(' viloyati', '').replace(' shahri', ' sh.');
const ORG_TYPES = ['hududiy boshqarmasi', '1-son quyi tashkilot', '3-son quyi tashkilot', "Ta'minot bo'limi", "O'quv markazi", "Xo'jalik boshqarmasi", 'Tibbiyot muassasasi'];
const riskLvl = r => r >= 70 ? 'crit' : r >= 60 ? 'high' : r >= 45 ? 'mid' : 'low';
const RISK = {
  crit: { t: 'Kritik', c: 'danger', b: 'b-crit' }, high: { t: 'Yuqori', c: 'orange', b: 'b-high' },
  mid: { t: "O'rta", c: 'warning', b: 'b-mid' }, low: { t: 'Past', c: 'success', b: 'b-low' },
};
const riskBadge = k => `<span class="badge ${RISK[k].b}">${RISK[k].t}</span>`;
const heatColor = v => v >= 15 ? 'var(--hm5)' : v >= 10 ? 'var(--hm4)' : v >= 7 ? 'var(--hm3)' : v >= 4 ? 'var(--hm2)' : 'var(--hm1)';

/* ===================== Diagrammalar (toza SVG) ===================== */
const CHARTS = [];
function chart(el, fn, cfg) {
  if (typeof el === 'string') el = document.getElementById(el);
  if (!el) return;
  /* Filtr ulushi: kartochka filtri bo'lsa — o'shaniki, bo'lmasa sahifaniki */
  if (window.scaleCfg) { const k = window.scaleFor ? scaleFor(el) : state.fScale; if (k && (k !== 1 || cfg._o)) scaleCfg(cfg, k); }
  CHARTS.push({ el, fn, cfg }); fn(el, cfg);
}
function redrawCharts() { for (const c of CHARTS) if (c.el.isConnected) c.fn(c.el, c.cfg); }
window.addEventListener('resize', debounce(redrawCharts, 120));
const niceMax = v => { if (v <= 0) return 1; const p = 10 ** Math.floor(Math.log10(v)); const m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; };

function tipBind(el, n, idxOf, xOf, html, top, bottom) {
  const svg = el.querySelector('svg'), tt = el.querySelector('.tt'), hl = el.querySelector('.hover-line');
  svg.addEventListener('mousemove', e => {
    const r = svg.getBoundingClientRect(); const mx = e.clientX - r.left;
    const i = Math.max(0, Math.min(n - 1, idxOf(mx))); const xx = xOf(i);
    if (hl) { hl.setAttribute('x1', xx); hl.setAttribute('x2', xx); hl.style.display = ''; }
    tt.innerHTML = html(i); tt.style.display = 'block';
    const tw = tt.offsetWidth; let left = xx + 14; if (left + tw > r.width) left = xx - tw - 14;
    tt.style.left = left + 'px'; tt.style.top = Math.max(0, e.clientY - r.top - tt.offsetHeight / 2) + 'px';
  });
  svg.addEventListener('mouseleave', () => { tt.style.display = 'none'; if (hl) hl.style.display = 'none'; });
}
const tipRows = (title, rows) => `<b>${title}</b>` + rows.map(r => `<div class="tr"><i class="dot" style="background:${r.c}"></i>${r.n}<b>${r.v}</b></div>`).join('');

function lineChart(el, cfg) {
  const W = Math.max(el.clientWidth, 240), H = cfg.height || 230, pl = cfg.pl ?? 46, pr = 14, pt = 18, pb = 28;
  const n = cfg.labels.length;
  const vals = cfg.series.flatMap(s => s.data.filter(v => v != null)).concat(cfg.band ? cfg.band.hi.filter(v => v != null) : []);
  const min = cfg.min ?? 0, max = cfg.max ?? niceMax(Math.max(...vals) * 1.08);
  const x = i => pl + (n === 1 ? 0 : i * (W - pl - pr) / (n - 1));
  const y = v => pt + (H - pt - pb) * (1 - (v - min) / (max - min));
  const yf = cfg.yfmt || axFmt;
  let g = '', defs = '';
  const ticks = cfg.ticks || 4;
  for (let k = 0; k <= ticks; k++) { const v = min + (max - min) * k / ticks, yy = y(v); g += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" class="gl"/><text x="${pl - 8}" y="${yy + 4}" class="ax" text-anchor="end">${yf(v)}</text>`; }
  const every = Math.max(1, Math.ceil(n / Math.max(2, (W - pl) / 62)));
  cfg.labels.forEach((l, i) => { if (i % every === 0 || i === n - 1) g += `<text x="${x(i)}" y="${H - 8}" class="ax" text-anchor="middle">${l}</text>`; });
  if (cfg.marker != null) { const xx = x(cfg.marker); g += `<line x1="${xx}" x2="${xx}" y1="${pt - 6}" y2="${H - pb}" style="stroke:var(--muted);stroke-dasharray:4 4"/><text x="${xx + 6}" y="${pt}" class="ax" style="font-weight:650">${cfg.markerLabel || ''}</text>`; }
  if (cfg.band) {
    const idx = cfg.band.lo.map((v, i) => v == null ? null : i).filter(i => i != null);
    const top = idx.map(i => `${x(i)},${y(cfg.band.hi[i])}`).join(' '), bot = idx.slice().reverse().map(i => `${x(i)},${y(cfg.band.lo[i])}`).join(' ');
    g += `<polygon points="${top} ${bot}" style="fill:${cfg.band.color};opacity:.15"/>`;
  }
  cfg.series.forEach(s => {
    const pts = s.data.map((v, i) => v == null ? null : [x(i), y(v)]);
    let d = '', on = false; pts.forEach(p => { if (!p) { on = false; return; } d += (on ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); on = true; });
    const valid = pts.filter(Boolean);
    if (s.area && valid.length) {
      const gid = uid();
      defs += `<linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${s.color};stop-opacity:.30"/><stop offset="1" style="stop-color:${s.color};stop-opacity:0"/></linearGradient>`;
      g += `<path d="${d}L${valid.at(-1)[0]},${y(min)}L${valid[0][0]},${y(min)}Z" style="fill:url(#${gid})"/>`;
    }
    g += `<path d="${d}" style="fill:none;stroke:${s.color};stroke-width:${s.width || 2.3}" ${s.dash ? 'stroke-dasharray="6 5"' : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
    if (s.dots !== false) pts.forEach((p, i) => {
      if (!p) return;
      g += `<circle cx="${p[0]}" cy="${p[1]}" r="3.4" style="fill:var(--surface);stroke:${s.color};stroke-width:2.2"/>`;
      if (s.labels) g += `<text x="${p[0]}" y="${p[1] - 10}" class="pl" text-anchor="middle">${(cfg.lfmt || yf)(s.data[i])}</text>`;
    });
  });
  /* Oxirgi qiymat yorlig'i: rangli "pill", bir-biriga tegmasligi uchun surib qo'yiladi */
  if (cfg.endBadge) {
    const bs = cfg.series.map(s => { const i = s.data.length - 1; return { s, v: s.data[i], y: y(s.data[i]) }; }).filter(b => b.v != null).sort((a, b) => a.y - b.y);
    bs.forEach((b, k) => { if (k && b.y - bs[k - 1].y < 20) b.y = bs[k - 1].y + 20; });
    bs.forEach(b => { const t = (cfg.lfmt || yf)(b.v), w = t.length * 6.6 + 12, bx = Math.min(W - w - 2, x(n - 1) - w / 2); g += `<g class="end-badge"><rect x="${bx}" y="${b.y - 22}" width="${w}" height="18" rx="6" style="fill:${b.s.color}"/><text x="${bx + w / 2}" y="${b.y - 9}" text-anchor="middle" style="fill:#fff;font-size:calc(11px * var(--fs, 1));font-weight:750">${t}</text></g>`; });
  }
  el.innerHTML = `<svg width="${W}" height="${H}">${defs ? `<defs>${defs}</defs>` : ''}${g}<line class="hover-line" y1="${pt}" y2="${H - pb}" style="display:none"/></svg><div class="tt"></div>`;
  const step = (W - pl - pr) / Math.max(n - 1, 1);
  tipBind(el, n, mx => Math.round((mx - pl) / step), x,
    i => tipRows(cfg.labels[i], cfg.series.filter(s => s.data[i] != null).map(s => ({ c: s.color, n: s.name, v: (cfg.tfmt || (v => fmt(v)))(s.data[i]) }))));
}

function barChart(el, cfg) {
  const W = Math.max(el.clientWidth, 240), H = cfg.height || 230, pl = cfg.pl ?? 46, pr = 10, pt = 20, pb = cfg.pb ?? 30;
  const n = cfg.labels.length, m = cfg.series.length;
  const max = cfg.max ?? niceMax(Math.max(...cfg.series.flatMap(s => s.data)) * 1.1);
  const y = v => pt + (H - pt - pb) * (1 - v / max);
  const slot = (W - pl - pr) / n, gap = 3;
  const bw = Math.min(cfg.bw || 26, (slot * .72 - (m - 1) * gap) / m), gw = bw * m + (m - 1) * gap;
  const yf = cfg.yfmt || axFmt;
  let g = '', defs = '';
  const gid = 'bg' + Math.random().toString(36).slice(2, 7);
  const ticks = cfg.ticks || 4;
  for (let k = 0; k <= ticks; k++) { const v = max * k / ticks, yy = y(v); g += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" class="gl"/><text x="${pl - 8}" y="${yy + 4}" class="ax" text-anchor="end">${yf(v)}</text>`; }
  const every = cfg.allLabels ? 1 : Math.max(1, Math.ceil(n / Math.max(2, (W - pl) / 54)));
  cfg.labels.forEach((l, i) => {
    const cx = pl + slot * i + slot / 2;
    /* '\n' bilan ajratilgan yorliq ikki qatorda chiziladi */
    const ls = String(l).split('\n'), ly = H - 9 - (ls.length - 1) * 12;
    if (i % every === 0) g += `<text x="${cx}" y="${ly}" class="ax" text-anchor="middle">${ls.map((t, k) => `<tspan x="${cx}" ${k ? 'dy="12"' : ''}>${t}</tspan>`).join('')}</text>`;
    cfg.series.forEach((s, si) => {
      const v = s.data[i], bx = cx - gw / 2 + si * (bw + gap), by = y(v), bh = Math.max(1, y(0) - by);
      const col = (s.colors && s.colors[i]) || s.color, gr = (cfg.grads && cfg.grads[i]) || s.grad;
      if (gr) defs += `<linearGradient id="${gid}${si}_${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gr[0]}"/><stop offset="1" stop-color="${gr[1]}" stop-opacity=".92"/></linearGradient>`;
      /* Ustun o'q chizig'idan tekis boshlanadi, faqat tepasi yumaloq */
      g += `<path class="bar" d="${barPath(bx, by, bw, bh, Math.min(cfg.rx || 5, bw / 3, bh), m > 1 ? gap / 2 : Math.min(5, bw / 4))}" style="fill:${gr ? `url(#${gid}${si}_${i})` : col};--d:${i * 35}ms"/>`;
      if (cfg.labels_on) g += `<text x="${bx + bw / 2}" y="${by - 6}" class="pl" text-anchor="middle">${(cfg.lfmt || yf)(v)}</text>`;
      /* Qiymat ustun ichida, vertikal oq yozuv */
      if (cfg.labels_in && bh > 40) g += `<text x="${bx + bw / 2}" y="${by + 8}" transform="rotate(-90 ${bx + bw / 2} ${by + 8})" text-anchor="end" dominant-baseline="central" class="pl-in">${(cfg.lfmt || yf)(v)}</text>`;
    });
  });
  g += axisBase(pl, W - pr, y(0));
  /* Birinchi chizishda ustunlar o'qdan yuqoriga o'sib chiqadi */
  el.innerHTML = `<svg width="${W}" height="${H}" class="${cfg._anim ? '' : 'grow'}">${defs ? `<defs>${defs}</defs>` : ''}${g}</svg><div class="tt"></div>`;
  cfg._anim = true;
  tipBind(el, n, mx => Math.floor((mx - pl) / slot), i => pl + slot * i + slot / 2,
    i => tipRows(cfg.full ? cfg.full[i] : cfg.labels[i], cfg.series.map(s => ({ c: (s.colors && s.colors[i]) || s.color, n: s.name, v: (cfg.tfmt || (v => fmt(v)))(s.data[i]) }))));
}

function waterfall(el, cfg) {
  const W = Math.max(el.clientWidth, 240), H = cfg.height || 200, pl = 46, pr = 10, pt = 22, pb = 28;
  let run = 0; const bars = cfg.items.map(it => {
    if (it.type === 'total') { const b = { ...it, a: 0, b: it.v }; run = it.v; return b; }
    const a = run; run += it.v; return { ...it, a: Math.min(a, run), b: Math.max(a, run) };
  });
  const max = niceMax(Math.max(...bars.map(b => b.b)) * 1.08);
  const y = v => pt + (H - pt - pb) * (1 - v / max);
  const slot = (W - pl - pr) / bars.length, bw = Math.min(54, slot * .5);
  let g = '';
  for (let k = 0; k <= 4; k++) { const v = max * k / 4, yy = y(v); g += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" class="gl"/><text x="${pl - 8}" y="${yy + 4}" class="ax" text-anchor="end">${fmt0(v)}</text>`; }
  bars.forEach((b, i) => {
    const cx = pl + slot * i + slot / 2, col = b.type === 'total' ? 'var(--primary)' : b.v >= 0 ? 'var(--success)' : 'var(--danger)';
    const bh = Math.max(2, y(b.a) - y(b.b));
    /* Jami ustunlari o'q chizig'idan tekis boshlanadi; oraliq o'zgarishlar "suzib" turadi va punktir bilan ulanadi */
    g += b.type === 'total' ? `<path class="bar" d="${barPath(cx - bw / 2, y(b.b), bw, bh, 5, 5)}" style="fill:${col};--d:${i * 60}ms"/>` : `<rect class="bar" x="${cx - bw / 2}" y="${y(b.b)}" width="${bw}" height="${bh}" rx="4" style="fill:${col};--d:${i * 60}ms"/>`;
    g += `<text x="${cx}" y="${y(b.b) - 7}" class="pl" text-anchor="middle">${b.type === 'total' ? '' : b.v > 0 ? '+' : ''}${fmt(b.v)}</text>`;
    g += `<text x="${cx}" y="${H - 9}" class="ax" text-anchor="middle">${b.l}</text>`;
    if (i < bars.length - 1) { const nb = bars[i + 1]; const lvl = b.type === 'total' ? b.b : (b.v >= 0 ? b.b : b.a); g += `<line x1="${cx + bw / 2}" x2="${pl + slot * (i + 1) + slot / 2 - bw / 2}" y1="${y(lvl)}" y2="${y(lvl)}" style="stroke:var(--muted);stroke-dasharray:3 3"/>`; void nb; }
  });
  g += axisBase(pl, W - pr, y(0));
  el.innerHTML = `<svg width="${W}" height="${H}" class="${cfg._anim ? '' : 'grow'}">${g}</svg>`;
  cfg._anim = true;
}
/* Tepasi yumaloq ustun; tagi o'q chizig'idan ravon egilib ko'tariladi (f — tag egriligi, px) */
function barPath(x, y, w, h, r, f = 0) {
  r = Math.max(0, Math.min(r, w / 2, h));
  f = Math.max(0, Math.min(f, w / 3, h - r));
  const b = y + h;
  if (!f) return `M${x} ${b}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${b}Z`;
  return `M${x - f} ${b}Q${x} ${b} ${x} ${b - f}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${b - f}Q${x + w} ${b} ${x + w + f} ${b}Z`;
}
/* Ustunlar turadigan asosiy o'q chizig'i */
const axisBase = (x1, x2, yy) => `<line class="ax-base" x1="${x1}" x2="${x2}" y1="${yy}" y2="${yy}"/>`;

function donutSVG(segs, size = 168, center = '', sw = 20) {
  const r = size / 2 - sw / 2 - 4, C = 2 * Math.PI * r, tot = sum(segs.map(s => s.v)), gap = sw > 24 ? 3 : 2; let acc = 0;
  const arcs = segs.map(s => { const len = s.v / tot * C; const el = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" style="stroke:${s.c}" stroke-width="${sw}" stroke-dasharray="${Math.max(0, len - gap)} ${C}" stroke-dashoffset="${-acc}" transform="rotate(-90 ${size / 2} ${size / 2})"><title>${s.n}: ${fmt0(s.v)}</title></circle>`; acc += len; return el; }).join('');
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="flex:none;max-width:100%;height:auto"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" style="stroke:var(--surface-3)" stroke-width="${sw}"/>${arcs}${center}</svg>`;
}
function donut(segs, opts = {}) {
  const tot = sum(segs.map(s => s.v)), big = (opts.size || 168) >= 200;
  const center = `<text x="50%" y="${big ? 49 : 47}%" text-anchor="middle" style="font-size:calc(${big ? 34 : 22}px * var(--fs, 1));font-weight:780;fill:var(--text)">${opts.total || fmt0(tot)}</text><text x="50%" y="${big ? 59 : 60}%" text-anchor="middle" class="ax" style="${big ? 'font-size:calc(13px * var(--fs, 1))' : ''}">${opts.label || 'jami'}</text>`;
  return `<div class="donut-w${big ? ' big' : ''}">${donutSVG(segs, opts.size || 168, center, opts.sw || 20)}<div class="legend">${segs.map(s => `<span><em><i style="background:${s.c}"></i>${s.n}</em><b>${fmt0(s.v)}${opts.pct ? ` <small class="sub-t">${fmt(s.v / tot * 100)}%</small>` : ''}</b></span>`).join('')}</div></div>`;
}
function spark(data, color) {
  const mn = Math.min(...data), mx = Math.max(...data), n = data.length;
  const pts = data.map((v, i) => [i / (n - 1) * 100, 28 - (v - mn) / ((mx - mn) || 1) * 24]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('');
  const gid = uid();
  return `<svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none"><defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${color};stop-opacity:.28"/><stop offset="1" style="stop-color:${color};stop-opacity:0"/></linearGradient></defs><path d="${d}L100,30L0,30Z" style="fill:url(#${gid})"/><path d="${d}" style="fill:none;stroke:${color};stroke-width:1.8" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`;
}
function hbars(items, o = {}) {
  const max = o.max || Math.max(...items.map(i => i.v));
  return items.map(i => `<div class="hb" ${o.lw ? `style="grid-template-columns:${o.lw}px 1fr 70px"` : ''}><span class="hb-l" title="${esc(i.l)}">${i.l}</span><div class="hb-t"><i style="width:${Math.max(1.5, i.v / max * 100)}%;background:${i.c || o.color || 'var(--primary)'}"></i></div><span class="hb-v">${(o.fmt || fmt)(i.v)}</span></div>`).join('');
}
function heatmap(rows, cols, opts = {}) {
  const lw = opts.lw || 120;
  const head = `<div></div>` + cols.map(c => `<div class="cl">${c}</div>`).join('');
  let h = `<div class="hm" style="grid-template-columns:${lw}px repeat(${cols.length},minmax(26px,1fr))">` + head;
  rows.forEach(r => { h += `<div class="rl">${r.n}</div>` + r.v.map((v, i) => { const c = heatColor(v); return `<div class="c ${v >= 4 && v < 10 ? 'lt' : ''}" style="background:linear-gradient(180deg, color-mix(in srgb, ${c} 78%, #fff), ${c})" title="${r.n} · ${cols[i]}: ${v}">${v}</div>`; }).join(''); });
  h += head + `</div>`;
  h += `<div class="hm-legend"><b style="color:var(--text)">Xavf darajasi:</b>${[['var(--hm1)', 'Juda past (1–3)'], ['var(--hm2)', 'Past (4–6)'], ['var(--hm3)', "O'rta (7–9)"], ['var(--hm4)', 'Yuqori (10–14)'], ['var(--hm5)', 'Kritik (15–25)']].map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;
  return h;
}
const legend = items => `<div class="legend">${items.map(i => `<span><i class="${i.t || ''}" style="background:${i.c};border-color:${i.c}"></i>${i.n}</span>`).join('')}</div>`;

/* ===================== UI qismlari ===================== */
function card(id, title, body, right = '', cls = '') {
  /* cs-fit: kartochka balandligi qatordagi qo'shnisiga teng, sig'magan qismi ichida aylantiriladi */
  if (/\bcs-fit\b/.test(cls)) body = `<div class="card-b">${body}</div>`;
  return `<section class="card ${cls}" ${id ? `id="${id}"` : ''}><div class="card-h"><h3>${title}</h3><div class="r">${right}</div></div>${body}</section>`;
}
/* Ichki aylantiriladigan blok oxiriga yetdimi — pastki soya (davomi bor belgisi) shunga qarab */
function cbEdge(b) { b.classList.toggle('more', b.scrollHeight - b.scrollTop - b.clientHeight > 4); }
document.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('card-b')) cbEdge(e.target); }, true);
window.addEventListener('resize', debounce(() => $$('.card-b').forEach(cbEdge), 150));
function kpi(k) {
  return `<div class="card kpi"><div class="kpi-top"><span class="kpi-ic" style="color:var(--${k.c});background:var(--${k.c}-soft)">${ic(k.icon, 19)}</span><span class="kpi-l">${k.l}</span></div>
  <div class="kpi-v">${k.v}<small>${k.u || ''}</small></div>
  <div class="kpi-d ${k.tone || 'neu'}">${ic(k.d >= 0 ? 'tup' : 'tdown', 13, 2.4)} ${k.d > 0 ? '+' : ''}${fmt(k.d)}% <span>${k.note || "2025 ga nisb."}</span></div>
  ${spark(k.sp, `var(--${k.c})`)}</div>`;
}
function pageHead(icon, title, sub, actions = '') {
  return `<div class="ph"><div class="ph-l"><span class="ph-ic">${ic(icon, 20)}</span><div><h1>${title}</h1><p>${sub}</p></div></div><div class="ph-act">${actions}</div></div>`;
}
function filters(extra = '') {
  return `<div class="filters">
    <button class="fsel" data-toast="Davr tanlash oynasi (demo)">${ic('cal', 16)} 01.01.2026 — 27.11.2026</button>
    <label class="fsel"><span class="fl">Manba</span><select data-filter><option>Barcha manbalar</option><option>Budjet</option><option>Budjetdan tashqari</option></select></label>
    <label class="fsel"><span class="fl">Hudud</span><select data-filter="region"><option value="">Respublika</option>${REGIONS.map(r => `<option value="${r.id}">${r.n}</option>`).join('')}</select></label>
    <label class="fsel"><span class="fl">Tashkilot</span><select data-filter><option>Barcha tashkilotlar</option><option>Hududiy boshqarmalar</option><option>Quyi tashkilotlar</option></select></label>
    <button class="fsel" title="Yangilash" data-toast="Ma'lumotlar yangilandi · 27.11.2026 17:02">${ic('refresh', 16)}</button>${extra}
  </div>`;
}
/* Faqat eng yaqin scroll konteyneri ichida aylantirish (scrollIntoView butun sahifani siljitib yuborardi) */
function scrollToEl(el, pad = 14) {
  if (!el) return;
  let p = el.parentElement;
  while (p && !(/(auto|scroll)/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight)) p = p.parentElement;
  if (!p) p = el.closest('.content, .dr-b, .msgs');
  if (!p) return;
  p.scrollTo({ top: el.getBoundingClientRect().top - p.getBoundingClientRect().top + p.scrollTop - pad, behavior: 'smooth' });
}
/* Yon paneldan tanlangan sahifa qismi ~3 s yoritiladi (bir ekranda bir nechta qism bo'lsa ham qaysi biri ekani bilinadi) */
function secHighlight(el) {
  if (!el) return;
  $$('.sec-hl').forEach(x => x.classList.remove('sec-hl'));
  void el.offsetWidth; // animatsiyani qaytadan boshlash uchun
  el.classList.add('sec-hl');
  clearTimeout(secHighlight.t);
  secHighlight.t = setTimeout(() => el.classList.remove('sec-hl'), 3100);
}
/* Sahifa (body) hech qachon siljimasin: faqat ichki kontent aylanadi */
window.addEventListener('scroll', () => { if (window.scrollY || window.scrollX) window.scrollTo(0, 0); });
document.addEventListener('scroll', e => { const t = e.target; if (t && t !== document && (t === document.body || t.id === 'app' || (t.classList && (t.classList.contains('app') || t.classList.contains('main'))))) t.scrollTop = 0; }, true);
function toast(msg, icon = 'checkc') {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = ic(icon, 16) + `<span>${msg}</span>`;
  $('#toasts').appendChild(t); setTimeout(() => { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 320); }, 2600);
}
function openDrawer(html) {
  $('#drawer').innerHTML = html; $('#drawer').classList.add('on'); $('#scrim').classList.add('on');
}
function closeDrawer() { const d = $('#drawer'), s = $('#scrim'); if (d) d.classList.remove('on'); if (s) s.classList.remove('on'); }
function openModal(html) { $('#modal').innerHTML = `<div class="modal">${html}</div>`; $('#modal').classList.add('on'); }
function closeModal() { $('#modal').classList.remove('on'); }
const drHead = (title, sub = '', extra = '') => `<div class="dr-h"><div><div class="sub-t" style="margin-bottom:4px">${sub}</div><h3>${title}</h3>${extra}</div><button class="tb-btn" data-close>${ic('x', 18)}</button></div>`;

/* ===================== Navigatsiya ===================== */
/* Chap menyu tartibi: Bosh sahifa › Monitoring › AI Chat › Qonunchilik › Topshiriqlar › Boshqaruv (oxirida Yordam).
   hub: 'monitoring' | 'settings' — bo'lim menyuda ko'rinmaydi, shu bo'limning yon panelidan ochiladi (manzili o'zgarmaydi). */
const NAV = [
  { id: 'dashboard', icon: 'dash', uz: 'Bosh sahifa', ru: 'Главная', en: 'Overview', t: { uz: 'Rahbariyat paneli', ru: 'Панель руководства', en: 'Executive overview' } },
  { id: 'monitoring', icon: 'activity', uz: 'Monitoring', ru: 'Мониторинг', en: 'Monitoring', t: { uz: 'Real vaqt monitoringi', ru: 'Мониторинг в реальном времени', en: 'Real-time monitoring' } },
  { id: 'chat', icon: 'sparkles', uz: 'AI Chat', ru: 'AI Чат', en: 'AI Chat', t: { uz: 'AI moliyaviy yordamchi', ru: 'AI финансовый ассистент', en: 'AI financial assistant' } },
  { id: 'legal', icon: 'scale', uz: 'Qonunchilik', ru: 'Законы', en: 'Legal', t: { uz: 'Qonunchilik nazorati', ru: 'Правовой контроль', en: 'Legal compliance' } },
  { id: 'tasks', icon: 'listcheck', uz: 'Topshiriqlar', ru: 'Поручения', en: 'Tasks', t: { uz: 'Kamchiliklar ijrosi nazorati', ru: 'Контроль исполнения', en: 'Remediation tracking' } },
  { id: 'settings', icon: 'sliders', uz: 'Boshqaruv', ru: 'Управление', en: 'Admin', t: { uz: 'Boshqaruv', ru: 'Управление', en: 'Admin' } },
  { id: 'analytics', hub: 'monitoring', icon: 'bar', uz: 'Analitika', ru: 'Аналитика', en: 'Analytics', t: { uz: 'Moliyaviy analitika', ru: 'Финансовая аналитика', en: 'Financial analytics' } },
  { id: 'audit', hub: 'monitoring', icon: 'clip', uz: 'Reviziya', ru: 'Ревизия', en: 'Audit', t: { uz: 'Avtomatlashtirilgan reviziya', ru: 'Автоматизированная ревизия', en: 'Automated audit' } },
  { id: 'risks', hub: 'monitoring', icon: 'alert', uz: 'Xavflar', ru: 'Риски', en: 'Risks', t: { uz: 'Xavflar reyestri', ru: 'Реестр рисков', en: 'Risk register' } },
  { id: 'staff', hub: 'settings', icon: 'users', uz: 'Ijrochilar', ru: 'Исполнители', en: 'Staff', t: { uz: 'Ijrochilar faoliyati', ru: 'Деятельность исполнителей', en: 'Staff activity' } },
  { id: 'reports', hub: 'settings', icon: 'file', uz: 'Hisobotlar', ru: 'Отчёты', en: 'Reports', t: { uz: 'AI hisobotlari', ru: 'AI отчёты', en: 'AI reports' } },
];
const state = { page: 'dashboard', lang: 'uz', timers: [], org: { av: 'RES', t: 'Respublika darajasi', s: '14 hudud · 6 092 tashkilot' }, user: { av: 'AK', n: 'A. Karimov', role: 'Rahbariyat' } };
let canAccess = () => true;
/* Xesh: oddiy nom (#analytics-compare); 'settings' -> 'admin' */
const toHash = p => '#' + p.replace(/^settings/, 'admin').replace('/', '-');
const fromHash = h => { h = (h || '').replace(/^#\/?/, ''); const i = h.indexOf('-'); if (i > 0) h = h.slice(0, i) + '/' + h.slice(i + 1); return h.replace(/^admin/, 'settings'); };
let PAGES = {};

function shell() {
  $('#app').innerHTML = `<div class="app" id="shell">
    <nav class="rail">
      <a href="#dashboard" class="logo" title="E-moliyaviy monitoring">${ic('sparkles', 22, 2)}</a>
      ${NAV.filter(n => !n.hub && (canAccess(n.id) || NAV.some(k => k.hub === n.id && canAccess(k.id)))).map(n => `<a href="${toHash(n.id)}" data-nav="${n.id}"><span class="ri">${ic(n.icon, 19)}</span><span class="rl">${n[state.lang]}</span></a>`).join('')}
      <div class="grow"></div>
      <a href="${toHash('settings/guide')}" data-help title="Foydalanuvchi uchun video qo'llanma"><span class="ri">${ic('help', 19)}</span><span class="rl">Yordam</span></a>
    </nav>
    <aside class="sub" id="sub"></aside>
    <div class="main"><header class="topbar" id="topbar"></header><main class="content" id="content"></main></div>
  </div>
  <button class="fab" id="fab">${ic('sparkles', 18, 2)}<span>SI yordamchi</span></button>
  <div class="dd" id="notif"></div>
  <div class="scrim" id="scrim"></div><aside class="drawer" id="drawer"></aside>
  <div class="modal-wrap" id="modal"></div><div class="toasts" id="toasts"></div>`;
}

function renderSub() {
  const nav = NAV.find(n => n.id === state.mod), p = PAGES[state.page];
  const secs = p.sections || [];
  const pages = (nav.pages || []).filter(pg => canAccess(pg[0]));
  /* Monitoring / Boshqaruv va ulardan ochilgan bo'limlar: yon panelda shu bo'limning barcha qismlari (hub.js) */
  const hubId = nav.hub || (typeof HUBS !== 'undefined' && HUBS[nav.id] ? nav.id : null);
  const side = hubId && window.hubSideNav ? hubSideNav(hubId) : null;
  const head = side ? NAV.find(n => n.id === hubId) : nav;
  $('#sub').innerHTML = `
    <div class="brand-card">
      <div class="bc-top"><span class="bc-mark">${ic('shield', 14, 2.4)}</span><span class="t">E-moliyaviy monitoring</span><span class="bc-live" title="Tizim faol"></span></div>
      <div class="org"><span class="av">${state.org.av}</span><div class="org-t"><b title="${esc(state.org.t)}">${state.org.t}</b><small>${state.user.role || 'Foydalanuvchi'}</small></div>
        <button class="bc-sw" data-toast="Tashkilot tanlash oynasi (demo)" title="Tashkilotni o'zgartirish" aria-label="Tashkilotni o'zgartirish">${ic('refresh', 15, 2.2)}</button></div>
      <div class="bc-meta">${state.org.s.split(' · ').map(x => `<span>${x}</span>`).join('')}</div>
    </div>
    <div class="sub-head"><div><h2>${head[state.lang]}</h2><small>${[side ? side.n + " bo'lim" : pages.length ? pages.length + ' sahifa' : '', secs.length ? secs.length + ' qism' : ''].filter(Boolean).join(' · ')}</small></div><button class="sq" id="collapse" title="Panelni yig'ish">${ic('chevl', 16)}</button></div>
    <div class="search-in">${ic('search', 15)}<input id="subQ" autocomplete="off" placeholder="Shu bo'limda qidiring" /><kbd>/</kbd></div>
    ${side ? `<div class="hub-side" id="hubSide">${side.html}` : pages.length ? `<div class="sub-label">SAHIFALAR</div><div class="sub-nav pages">${pages.map(pg => `<a href="${toHash(pg[0])}" class="${pg[0] === state.page ? 'on' : ''}">${ic(pg[2] || 'chevr', 15)}${pg[3] ? `<span>${pg[1]}</span><em class="hub-soon" title="Tez orada: sahifa ishlab chiqilmoqda">${ic('clock', 12, 2.2)}</em>` : pg[1]}</a>`).join('')}</div>` : ''}
    ${secs.length ? `<div class="sub-label">SAHIFA QISMLARI</div>
    <div class="sub-nav">${secs.map((s, i) => `<button data-sec="${s[0]}" class="${i === 0 ? 'on' : ''}"><i></i>${s[1]}</button>`).join('')}</div>` : ''}
    <div class="sub-none sub-t" hidden>Topilmadi</div>
    ${side ? '</div>' : '<div class="grow"></div>'}
    <div class="status-card"><div class="h">${ic('clock', 15)} Ma'lumotlar holati</div>
      <div class="r"><span>Bank</span><b>27.11.2026 17:00</b></div>
      <div class="r"><span>G'azna</span><b>27.11.2026 16:55</b></div>
      <div class="r"><span>CDC oqimi</span><b>real vaqt · 2.1 s</b></div>
      <div class="r"><span>SI serveri</span><b style="color:var(--success)">● faol (ichki)</b></div>
    </div>`;
}

function renderTop() {
  const nav = NAV.find(n => n.id === state.mod);
  const sub = state.page !== state.mod && nav.pages ? (nav.pages.find(p => p[0] === state.page) || [])[1] : '';
  const dark = document.documentElement.dataset.theme === 'dark';
  /* Boshqaruv ichidagi bo'lim: yo'l "Boshqaruv › Bo'lim" ko'rinishida */
  const hub = nav.hub && NAV.find(n => n.id === nav.hub);
  $('#topbar').innerHTML = `
    <button class="tb-btn" id="toggleSub" title="Panel">${ic('panel', 18)}</button>
    <div class="crumb"><span class="ci">${ic(nav.icon, 16)}</span><span class="mod">E-moliyaviy monitoring</span>${ic('chevr', 14)}${hub ? `<span class="mod">${hub[state.lang]}</span>${ic('chevr', 14)}` : ''}${sub ? `${PAGES[nav.id] && PAGES[nav.id].redirect ? `<span class="mod">${nav.t[state.lang]}</span>` : `<a href="${toHash(nav.id)}" class="mod">${nav.t[state.lang]}</a>`}${ic('chevr', 14)}<b>${sub}</b>` : `<b>${nav.t[state.lang]}</b>`}</div>
    <div class="grow"></div>
    <span class="demo-badge">${ic('info', 13)} Demo ma'lumotlar</span>
    <button class="tb-btn soft" data-go="${state.mod === 'legal' ? 'legal/chat' : 'chat'}" title="${state.mod === 'legal' ? 'Qonun doirasidagi AI chat' : 'AI Chat'}">${ic('sparkles', 16)} <span>AI'dan so'rash</span></button>
    <button class="tb-btn" title="Qidiruv" data-go="chat">${ic('search', 18)}</button>
    <button class="tb-btn" id="bell" title="Bildirishnomalar">${ic('bell', 18)}<span class="dot-n">12</span></button>
    <button class="tb-btn" id="themeBtn" title="${dark ? 'Kunduzgi rejim' : 'Tungi rejim'}">${ic(dark ? 'sun' : 'moon', 18)}</button>
    <select class="lang-sel" id="lang" title="Til">${[['uz', "O'zb"], ['ru', 'Рус'], ['en', 'Eng']].map(([v, t]) => `<option value="${v}" ${state.lang === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <button class="user" id="userBtn" title="Profil va rol"><span class="av">${state.user.av}</span><div style="text-align:left"><b>${state.user.n}</b><small>${state.user.role}</small></div>${ic('chev', 14)}</button>
    <button class="tb-btn" title="Chiqish" id="logoutBtn">${ic('logout', 18)}</button>`;
}

function renderNotif() {
  const items = [
    ['crit', 'Takroriy ish haqi hisoblandi', "Toshkent v. — 3-son quyi tashkilot · 2 daqiqa oldin"],
    ['high', 'Xarid summasi limitdan oshdi', 'Samarqand v. hududiy boshqarmasi · 9 daqiqa oldin'],
    ['high', 'Yetkazib beruvchilarda umumiy manzil', "Farg'ona v. Ta'minot bo'limi · 21 daqiqa oldin"],
    ['mid', "Hisobot topshirish muddati yaqinlashmoqda", '47 ta tashkilot · 1 soat oldin'],
  ];
  $('#notif').innerHTML = `<div class="dd-h">Bildirishnomalar <a class="sub-t" data-go="monitoring" style="cursor:pointer;color:var(--primary)">Barchasi</a></div>` +
    items.map(i => `<div class="dd-i" data-go="monitoring"><span class="dot" style="background:var(--${RISK[i[0]].c});margin-top:5px"></span><div><b>${i[1]}</b><div class="sub-t">${i[2]}</div></div></div>`).join('');
}

function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('em-theme', t); } catch (e) { /* saqlash shart emas */ }
  renderTop();
}

function route() {
  let id = (fromHash(location.hash) || 'dashboard').split('?')[0];
  /* Alohida sahifasi yo'q bo'lim (Boshqaruv) — birinchi ochiq ichki sahifaga o'tadi */
  const go = PAGES[id] && PAGES[id].redirect && PAGES[id].redirect();
  if (go) { history.replaceState(null, '', toHash(go)); id = go; }
  state.page = PAGES[id] ? id : 'dashboard';
  state.mod = state.page.split('/')[0];
  state.denied = null;
  if (!canAccess(state.page)) { state.denied = state.page; state.page = 'denied'; }
  state.timers.forEach(clearInterval); state.timers = [];
  CHARTS.length = 0;
  closeDrawer(); closeModal(); $('#notif').classList.remove('on');
  /* Video qo'llanma ochiq bo'lsa — chap menyuda Yordam belgilanadi */
  const help = state.page === 'settings/guide', railId = help ? '' : (NAV.find(n => n.id === state.mod) || {}).hub || state.mod;
  $$('.rail a[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === railId));
  $$('.rail a[data-help]').forEach(a => a.classList.toggle('active', help));
  renderSub(); renderTop();
  const c = $('#content');
  c.innerHTML = PAGES[state.page].render();
  c.scrollTo({ top: 0, behavior: 'instant' });
  $('#fab').classList.toggle('hide', state.mod === 'chat' || state.page === 'legal/chat');
  setTimeout(() => { if (PAGES[state.page].mount) PAGES[state.page].mount(); if (window.applyFilters) applyFilters(); $$('.card-b').forEach(cbEdge); }, 0);
}

function bindGlobal() {
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-toast],[data-go],[data-close],[data-sec],#themeBtn,#toggleSub,#collapse,#bell,#fab,#scrim');
    if (!t) { const nf = $('#notif'); if (nf && !e.target.closest('#notif')) nf.classList.remove('on'); return; }
    if (!$('#shell')) { if (t.hasAttribute('data-close')) { closeModal(); if (t.dataset.toast) toast(t.dataset.toast); } else if (t.dataset.toast) toast(t.dataset.toast, 'info'); return; }
    if (t.id === 'themeBtn') return setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    if (t.id === 'toggleSub' || t.id === 'collapse') { $('#shell').classList.toggle('collapsed'); setTimeout(redrawCharts, 280); return; }
    if (t.id === 'bell') { renderNotif(); $('#notif').classList.toggle('on'); return; }
    if (t.id === 'fab') return openAssistant();
    if (t.id === 'scrim' || t.hasAttribute('data-close')) { closeDrawer(); closeModal(); if (t.dataset.toast) toast(t.dataset.toast); return; }
    if (t.dataset.go) { $('#notif').classList.remove('on'); location.hash = toHash(t.dataset.go); return; }
    if (t.dataset.sec) {
      $$('.sub-nav button').forEach(b => b.classList.toggle('on', b === t));
      const el = document.getElementById(t.dataset.sec);
      scrollToEl(el, 24); secHighlight(el); // 24 px — yoritish halqasi tepada qirqilmasin
      return;
    }
    if (t.dataset.toast) toast(t.dataset.toast, 'info');
  });
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('change', e => {
    if (e.target.id === 'lang') {
      state.lang = e.target.value;
      $$('.rail a[data-nav]').forEach(a => { const n = NAV.find(x => x.id === a.dataset.nav); a.querySelector('.rl').textContent = n[state.lang]; });
      renderSub(); renderTop();
      toast({ uz: "Interfeys tili: O'zbekcha", ru: 'Язык интерфейса: Русский', en: 'Interface language: English' }[state.lang], 'globe');
    } else if (e.target.matches('[data-filter]')) {
      if (e.target.dataset.filter === 'region' && PAGES[state.page].onRegion) PAGES[state.page].onRegion(e.target.value);
      else toast("Filtr qo'llandi", 'filter');
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDrawer(); closeModal(); }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); const s = $('.sub .search-in input'); if (s) s.focus(); }
  });
  /* Yon paneldagi qidiruv: sahifalar, Boshqaruv bo'limlari va sahifa qismlarini nomi bo'yicha saralaydi */
  document.addEventListener('input', e => {
    if (e.target.id !== 'subQ') return;
    const q = e.target.value.trim().toLowerCase(), sub = $('#sub'); if (!sub) return;
    let any = false;
    $$('.sub-nav', sub).forEach(nav => {
      let vis = 0;
      [...nav.children].filter(el => el.matches('a, button')).forEach(a => {
        const ok = !q || (a.dataset.hubq || a.textContent).toLowerCase().includes(q);
        a.hidden = !ok; if (ok) vis++;
        const k = a.nextElementSibling; if (k && k.classList.contains('hub-kids')) k.hidden = !ok;
      });
      nav.hidden = !vis; if (vis) any = true;
      const lb = nav.previousElementSibling; if (lb && lb.classList.contains('sub-label')) lb.hidden = !vis;
    });
    const none = $('.sub-none', sub); if (none) none.hidden = any;
  });
  window.addEventListener('hashchange', route);
}
