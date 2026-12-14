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
const F_DEF = { p: 'y26', s: 'all', r: '', o: 'all' };
state.f = { ...F_DEF };
state.fScale = 1;
state.cf = {}; /* kartochka filtrlari: { 'sahifa|kartochka': { p, s, r, o } } */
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

function filterScale(f = state.f) {
  const reg = REGIONS.find(r => r.id === f.r);
  return fGet(F_PERIODS, f.p)[2] * fGet(F_SOURCES, f.s)[2] * (reg ? reg.ih / TOT_IH : 1) * fGet(F_ORGS, f.o)[2];
}
/* Sahifa filtri (sahifada umumiy filtr paneli bo'lmasa — standart) */
const pageF = () => ($('#content .filters') ? state.f : F_DEF);
/* Kartochka filtri sahifa filtrining ustiga yoziladi; r = 'all' — aniq "Respublika" */
function cardF(c) {
  const o = state.cf[c.dataset.cfk] || {}, f = { ...pageF() };
  Object.keys(o).forEach(k => { f[k] = k === 'r' && o[k] === 'all' ? '' : o[k]; });
  return f;
}
function scaleFor(el) {
  const c = el && el.closest && el.closest('.card[data-cfk]');
  return filterScale(c ? cardF(c) : pageF());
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
  if (!root) return;
  cfInject(root);
  const hasG = !!root.querySelector('.filters');
  state.fScale = hasG ? filterScale(state.f) : 1;
  root.querySelectorAll('.kpi-v, td.num, .stat b, .hb-v').forEach((el, i) => {
    if (el.closest('.reg-d, [data-noscale], #k-reg')) return;
    const c = el.closest('.card[data-cfk]'), f = c ? cardF(c) : pageF();
    scaleText(el, filterScale(f), JSON.stringify(f) + i);
  });
  CHARTS.forEach(c => { if (c.el.isConnected && root.contains(c.el)) { scaleCfg(c.cfg, scaleFor(c.el)); c.fn(c.el, c.cfg); } });
  if (!hasG) return;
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
  state.f = { ...F_DEF, r: r || '' };
  Object.keys(state.cf).forEach(k => { if (k.startsWith(state.page + '|')) delete state.cf[k]; });
  route(); toast('Filtrlar tozalandi', 'refresh');
});

/* =====================================================================
   Kartochka filtri: har bir kartochka sarlavhasida filtr tugmasi.
   Tanlangan davr / hudud / manba / tashkilot faqat shu kartochkaga
   qo'llanadi va sarlavhada belgi (chip) sifatida ko'rinadi.
   ===================================================================== */
const CF_SKIP = /^(settings|chat|denied)/; /* tizim sozlamalari va chatda ma'no yo'q */
const CF_FIELDS = [['p', 'Davr', F_PERIODS], ['r', 'Hudud', null], ['s', 'Manba', F_SOURCES], ['o', 'Tashkilot', F_ORGS]];
const cfShort = (k, v) => k === 'r' ? (v === 'all' ? 'Respublika' : shortReg(REGIONS.find(r => r.id === v).n)) : fGet(CF_FIELDS.find(x => x[0] === k)[2], v)[1];

function cfInject(root) {
  if (CF_SKIP.test(state.page)) return;
  root.querySelectorAll('.card').forEach((c, i) => {
    const h = c.querySelector(':scope > .card-h');
    if (!h || c.classList.contains('no-cf')) return; /* no-cf: ro'yxat/navigatsiya kartochkalari — filtr ma'nosiz */
    if (!c.dataset.cfk) c.dataset.cfk = state.page + '|' + (c.id || 'i' + i);
    if (!h.querySelector(':scope > .cf-btn, :scope > .r > .cf-btn')) {
      const r = h.querySelector(':scope > .r') || h;
      r.insertAdjacentHTML('beforeend', `<button class="cf-btn" data-cf-open title="Kartochka filtri: davr, hudud, manba" aria-label="Kartochka filtri">${ic('filter', 14, 2.1)}</button>`);
    }
    cfChip(c);
  });
}
function cfChip(c) {
  const h = c.querySelector(':scope > .card-h'), o = state.cf[c.dataset.cfk] || {};
  if (!h) return;
  const keys = CF_FIELDS.map(x => x[0]).filter(k => o[k]), sig = keys.map(k => o[k]).join('|');
  const old = h.querySelector('.cf-chip');
  if ((old ? old.dataset.sig : '') === sig) return; /* o'zgarmagan — DOM ga tegmaymiz (MutationObserver aylanmasin) */
  if (old) old.remove();
  c.classList.toggle('cf-on', keys.length > 0);
  const btn = h.querySelector('.cf-btn');
  if (btn) btn.classList.toggle('on', keys.length > 0);
  if (!keys.length) return;
  btn.insertAdjacentHTML('beforebegin', `<span class="cf-chip" data-sig="${esc(sig)}" title="Faqat shu kartochkaga qo'llangan filtr">${ic('filter', 12, 2.2)}<span>${keys.map(k => esc(cfShort(k, o[k]))).join(' · ')}</span><button data-cf-x title="Kartochka filtrini olib tashlash" aria-label="Kartochka filtrini olib tashlash">${ic('x', 12, 2.4)}</button></span>`);
}

let cfOpen = null; /* { card, btn, pop } */
function cfClose() {
  if (!cfOpen) return;
  cfOpen.btn.classList.remove('open'); cfOpen.pop.remove(); cfOpen = null;
}
function cfShow(btn) {
  const card = btn.closest('.card[data-cfk]');
  if (cfOpen && cfOpen.card === card) return cfClose();
  cfClose();
  const o = state.cf[card.dataset.cfk] || {}, lock = state.role && ROLE_DEF[state.role] && ROLE_DEF[state.role].region;
  const title = (card.querySelector(':scope > .card-h h3') || {}).textContent || '';
  const opt = (list, cur) => list.map(x => `<option value="${x[0]}" ${x[0] === cur ? 'selected' : ''}>${x[1]}</option>`).join('');
  const field = ([k, l, list]) => {
    const inh = `<option value="">Sahifa filtri bo'yicha</option>`;
    if (k !== 'r') return `<label class="form-r">${l}<select data-cf="${k}">${inh}${opt(list, o[k])}</select></label>`;
    if (lock) return `<label class="form-r">${l}<select data-cf="r" disabled><option>${REGIONS.find(x => x.id === lock).n}</option></select></label>`;
    return `<label class="form-r">${l}<select data-cf="r">${inh}<option value="all" ${o.r === 'all' ? 'selected' : ''}>Respublika</option>${REGIONS.map(r => `<option value="${r.id}" ${r.id === o.r ? 'selected' : ''}>${r.n}</option>`).join('')}</select></label>`;
  };
  const pop = document.createElement('div');
  pop.className = 'cf-pop';
  pop.innerHTML = `<div class="cf-h"><span class="cf-h-ic">${ic('filter', 15, 2.2)}</span><div><b>Kartochka filtri</b><small title="${esc(title.trim())}">${esc(title.trim())}</small></div></div>
    <div class="cf-b">${CF_FIELDS.map(field).join('')}</div>
    <div class="cf-f"><button class="btn btn-sm" data-cf-clear>${ic('refresh', 13)} Tozalash</button><button class="btn btn-sm btn-p" data-cf-done>${ic('check', 13)} Tayyor</button></div>`;
  document.body.appendChild(pop);
  btn.classList.add('open');
  cfOpen = { card, btn, pop };
  cfPlace();
}
function cfPlace() {
  if (!cfOpen) return;
  const r = cfOpen.btn.getBoundingClientRect(), p = cfOpen.pop, w = p.offsetWidth, hgt = p.offsetHeight;
  const left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8));
  const top = r.bottom + 8 + hgt > innerHeight - 8 ? Math.max(8, r.top - hgt - 8) : r.bottom + 8;
  p.style.left = left + 'px'; p.style.top = top + 'px';
}
function cfApply(card, msg) {
  applyFilters();
  card.classList.remove('cf-flash'); void card.offsetWidth; card.classList.add('cf-flash');
  if (msg) toast(msg, 'filter');
}

document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-cf-open]')) { e.preventDefault(); return cfShow(t.closest('[data-cf-open]')); }
  const x = t.closest('[data-cf-x]');
  if (x) {
    const card = x.closest('.card[data-cfk]'); delete state.cf[card.dataset.cfk];
    if (cfOpen && cfOpen.card === card) cfClose();
    return cfApply(card, 'Kartochka filtri olib tashlandi');
  }
  if (t.closest('[data-cf-clear]') && cfOpen) {
    const card = cfOpen.card; delete state.cf[card.dataset.cfk]; cfClose();
    return cfApply(card, 'Kartochka filtri tozalandi');
  }
  if (t.closest('[data-cf-done]')) return cfClose();
});
document.addEventListener('change', e => {
  const s = e.target.closest('select[data-cf]');
  if (!s || !cfOpen) return;
  const card = cfOpen.card, k = card.dataset.cfk, o = state.cf[k] || (state.cf[k] = {});
  if (s.value) o[s.dataset.cf] = s.value; else delete o[s.dataset.cf];
  if (!Object.keys(o).length) delete state.cf[k];
  cfApply(card);
  cfPlace();
});
document.addEventListener('mousedown', e => {
  if (cfOpen && !cfOpen.pop.contains(e.target) && !cfOpen.btn.contains(e.target) && !e.target.closest('.xs-menu')) cfClose();
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && cfOpen && !document.querySelector('.xs-menu')) cfClose(); });
/* Aylantirilganda oyna tugmaga ergashadi; tugma ko'rinmay qolsa — yopiladi */
document.addEventListener('scroll', e => {
  if (!cfOpen || cfOpen.pop.contains(e.target) || (e.target.closest && e.target.closest('.xs-menu'))) return;
  const r = cfOpen.btn.getBoundingClientRect();
  if (!cfOpen.btn.isConnected || r.bottom < 0 || r.top > innerHeight) cfClose(); else cfPlace();
}, true);
window.addEventListener('resize', () => cfClose());
window.addEventListener('hashchange', () => cfClose());
/* Sahifa qismlari qayta chizilsa (masalan, tugma bosilganda) — tugmalarni qayta qo'yish */
new MutationObserver(debounce(() => { const c = $('#content'); if (c && $('#shell')) cfInject(c); }, 60)).observe(document.body, { childList: true, subtree: true });
