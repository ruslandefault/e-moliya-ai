'use strict';
/* =====================================================================
   Filtrlar: davr, manba, hudud, tashkilot.
   Demo: aniq hisob emas — ekrandagi KPI, jadval raqamlari va diagrammalar
   tanlangan filtr ulushiga qarab mutanosib o'zgaradi.
   ===================================================================== */
const F_PERIODS = [
  ['y26', '2026 yil (yan–noy)', 1, '01.01.2026 – 27.11.2026'],
  ['q3', '2026 III chorak', .27, '01.07.2026 – 30.09.2026'],
  ['oct', '2026 oktabr', .095, '01.10.2026 – 31.10.2026'],
  ['nov', '2026 noyabr', .088, '01.11.2026 – 27.11.2026'],
  ['y25', '2025 yil', .91, '01.01.2025 – 31.12.2025'],
];
const F_SOURCES = [['all', 'Barcha manbalar', 1], ['bud', 'Budjet', .815], ['ext', 'Budjetdan tashqari', .185]];
const F_ORGS = [['all', 'Barcha tashkilotlar', 1], ['hb', 'Hududiy boshqarmalar', .22], ['qt', 'Quyi tashkilotlar', .61], ['oth', 'Boshqa muassasalar', .17]];
state.f = { p: 'y26', s: 'all', r: '', o: 'all' };
state.fScale = 1;
const fGet = (list, k) => list.find(x => x[0] === k) || list[0];

filters = function (extra = '') {
  const f = state.f, opt = (list, cur) => list.map(x => `<option value="${x[0]}" ${x[0] === cur ? 'selected' : ''}>${x[1]}</option>`).join('');
  return `<div class="filters">
    <label class="fsel" title="Davr">${ic('cal', 16)}<select data-f="p">${opt(F_PERIODS, f.p)}</select></label>
    <label class="fsel"><span class="fl">Manba</span><select data-f="s">${opt(F_SOURCES, f.s)}</select></label>
    <label class="fsel"><span class="fl">Hudud</span><select data-filter="region" data-f="r"><option value="">Respublika</option>${REGIONS.map(r => `<option value="${r.id}" ${r.id === f.r ? 'selected' : ''}>${r.n}</option>`).join('')}</select></label>
    <label class="fsel"><span class="fl">Tashkilot</span><select data-f="o">${opt(F_ORGS, f.o)}</select></label>
    <button class="fsel" id="fReset" title="Filtrlarni tozalash">${ic('refresh', 16)}</button>${extra}
  </div>`;
};

function filterScale() {
  const f = state.f, reg = REGIONS.find(r => r.id === f.r);
  return fGet(F_PERIODS, f.p)[2] * fGet(F_SOURCES, f.s)[2] * (reg ? reg.ih / TOT_IH : 1) * fGet(F_ORGS, f.o)[2];
}

/* Diagramma ma'lumotlarini masshtablash (asl qiymatlar cfg._o da saqlanadi) */
function scaleCfg(cfg, k) {
  if (cfg.max != null || cfg.noscale) return;
  if (!cfg._o) cfg._o = { s: cfg.series ? cfg.series.map(s => s.data.slice()) : null, items: cfg.items ? cfg.items.map(i => i.v) : null, min: cfg.min, band: cfg.band ? { lo: cfg.band.lo.slice(), hi: cfg.band.hi.slice() } : null };
  const sc = v => v == null ? v : +(v * k).toFixed(1);
  if (cfg._o.s) cfg.series.forEach((s, i) => { s.data = cfg._o.s[i].map(sc); });
  if (cfg._o.items) cfg.items.forEach((it, i) => { it.v = sc(cfg._o.items[i]); });
  if (cfg._o.min != null) cfg.min = cfg._o.min * k;
  if (cfg._o.band) { cfg.band.lo = cfg._o.band.lo.map(sc); cfg.band.hi = cfg._o.band.hi.map(sc); }
}

/* Matndagi raqamlarni masshtablash (asl matn WeakMap da saqlanadi) */
const F_ORIG = new WeakMap();
const NUM_RE = /([+−-]?)(\d{1,3}(?: \d{3})+|\d+)(\.\d+)?(\s*%)?/g;
function scaleText(el, k, key) {
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n, j = 0;
  while ((n = tw.nextNode())) {
    if (!F_ORIG.has(n)) F_ORIG.set(n, n.nodeValue);
    const o = F_ORIG.get(n);
    if (!/\d/.test(o) || /\d\/\d|\d{2}\.\d{2}\.|\d:\d/.test(o)) continue;
    n.nodeValue = k === 1 ? o : o.replace(NUM_RE, (m, sg, int, dec, pct) => {
      const v = parseFloat((sg === '−' ? '-' : sg) + int.replace(/ /g, '') + (dec || ''));
      const d = dec ? dec.length - 1 : 0;
      let nv;
      if (pct) { nv = v + (hr(key + '|' + j++) - .5) * 9; if (!sg && v >= 0 && v <= 100) nv = Math.min(100, Math.max(0, nv)); }
      else nv = v * k;
      let s = fmt(Math.abs(nv), d);
      if (nv < 0) s = '−' + s; else if (sg === '+') s = '+' + s;
      return s + (pct || '');
    });
  }
}

function applyFilters() {
  const root = $('#content');
  if (!root || !root.querySelector('.filters')) { state.fScale = 1; return; }
  const k = filterScale(), key = JSON.stringify(state.f);
  state.fScale = k;
  root.querySelectorAll('.kpi-v, td.num, .stat b, .hb-v').forEach((el, i) => { if (!el.closest('.reg-d, [data-noscale], #k-reg')) scaleText(el, k, key + i); });
  CHARTS.forEach(c => { if (c.el.isConnected && root.contains(c.el)) { scaleCfg(c.cfg, k); c.fn(c.el, c.cfg); } });
  const p = root.querySelector('.ph p');
  if (p) {
    if (!p.dataset.orig) p.dataset.orig = p.textContent;
    const reg = REGIONS.find(r => r.id === state.f.r), org = fGet(F_ORGS, state.f.o);
    p.textContent = `${fGet(F_PERIODS, state.f.p)[3]} · ${fGet(F_SOURCES, state.f.s)[1]} · ${reg ? reg.n : "Respublika bo'yicha"}${org[0] !== 'all' ? ' · ' + org[1] : ''}`;
  }
  /* Faol filtrlar soni — tozalash tugmasida belgi */
  const n = ['p', 's', 'r', 'o'].filter(x => state.f[x] !== { p: 'y26', s: 'all', r: '', o: 'all' }[x]).length;
  const rb = $('#fReset'); if (rb) rb.classList.toggle('f-on', n > 0);
}

document.addEventListener('change', e => {
  const s = e.target.closest('select[data-f]');
  if (!s) return;
  state.f[s.dataset.f] = s.value;
  applyFilters();
  const label = s.dataset.f === 'r' ? (s.value ? REGIONS.find(r => r.id === s.value).n : 'Respublika') : s.options[s.selectedIndex].text;
  toast(`Filtr: ${label}`, 'filter');
});
document.addEventListener('click', e => {
  if (!e.target.closest('#fReset')) return;
  const r = state.role && ROLE_DEF[state.role] && ROLE_DEF[state.role].region;
  state.f = { p: 'y26', s: 'all', r: r || '', o: 'all' };
  route(); toast('Filtrlar tozalandi', 'refresh');
});
