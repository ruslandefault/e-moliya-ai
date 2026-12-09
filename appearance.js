'use strict';
/* =====================================================================
   Boshqaruv › Ko'rinish: tizim shrifti (turi va o'lchami), ranglar,
   kartochka sarlavhasi foni va burchak radiusi.
   O'zgarishlar darhol qo'llanadi va shu brauzerda (localStorage) saqlanadi.
   ===================================================================== */
ICONS.palette = '<circle cx="13.5" cy="6.5" r="1.2" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1.2" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1.2" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>';
ICONS.type = '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>';

/* [id, nomi, CSS oilasi, Google Fonts parametri (null — yuklash shart emas), izoh] */
const UI_FONTS = [
  ['inter', 'Inter', "'Inter'", null, 'Standart · zamonaviy, aniq raqamlar'],
  ['roboto', 'Roboto', "'Roboto'", 'Roboto:wght@400;500;600;700;800', 'Keng tarqalgan, neytral'],
  ['montserrat', 'Montserrat', "'Montserrat'", 'Montserrat:wght@400;500;600;700;800', 'Geometrik, sarlavhalar uchun yaxshi'],
  ['nunito', 'Nunito Sans', "'Nunito Sans'", 'Nunito+Sans:wght@400;500;600;700;800', 'Yumshoq, o\'qishga qulay'],
  ['manrope', 'Manrope', "'Manrope'", 'Manrope:wght@400;500;600;700;800', 'Ixcham, texnologik uslub'],
  ['golos', 'Golos Text', "'Golos Text'", 'Golos+Text:wght@400;500;600;700;800', 'Kirill yozuvi uchun maxsus'],
  ['plex', 'IBM Plex Sans', "'IBM Plex Sans'", 'IBM+Plex+Sans:wght@400;500;600;700', 'Rasmiy, hujjat uslubi'],
  ['ptsans', 'PT Sans', "'PT Sans'", 'PT+Sans:wght@400;700', 'Klassik, davlat hujjatlari uslubi'],
  ['system', 'Tizim shrifti', "system-ui, 'Segoe UI'", null, 'Qurilmaning o\'z shrifti, yuklanmaydi'],
];
/* [id, nomi, kunduzgi, tungi] */
const UI_COLORS = [
  ['blue', "Ko'k (standart)", '#3b5bfd', '#2f6bff'],
  ['navy', "To'q ko'k", '#1f3fae', '#4f7cff'],
  ['violet', 'Binafsha', '#6d4cf0', '#8b6dff'],
  ['teal', 'Moviy', '#0a8fb0', '#22b8d8'],
  ['green', 'Zumrad', '#0b8f5e', '#22c487'],
  ['orange', "To'q sariq", '#dd5f0a', '#ff8a3d'],
  ['crimson', 'Qizil', '#c42348', '#f0466e'],
  ['slate', 'Grafit', '#3a4f70', '#7891bb'],
];
/* Fon tusi: [id, nomi, kunduzgi tokenlar, tungi tokenlar] */
const UI_BG = [
  ['std', 'Standart', null, null],
  ['neutral', 'Neytral', { bg: '#f1f2f5', 'surface-2': '#f6f7f9', 'surface-3': '#eaecf0', border: '#e3e5ea', 'border-strong': '#d2d6de', grid: '#eef0f3' }, { bg: '#0c0e13', surface: '#14171e', 'surface-2': '#191d26', 'surface-3': '#212633', border: '#252a36', 'border-strong': '#323848', grid: '#1b1f29' }],
  ['warm', 'Iliq', { bg: '#f4f1ea', 'surface-2': '#faf8f3', 'surface-3': '#eee9df', border: '#e6e0d4', 'border-strong': '#d6cebf', grid: '#f0ece4' }, { bg: '#12100c', surface: '#1b1914', 'surface-2': '#221f19', 'surface-3': '#2b2720', border: '#332e26', 'border-strong': '#433c31', grid: '#24211b' }],
  ['cool', 'Sovuq', { bg: '#e8f1f8', 'surface-2': '#f2f7fb', 'surface-3': '#e1ebf3', border: '#d9e5ef', 'border-strong': '#c5d5e3', grid: '#e7eff6' }, { bg: '#04111b', surface: '#0a1a27', 'surface-2': '#0e2232', 'surface-3': '#132b3f', border: '#17304a', 'border-strong': '#22405e', grid: '#11263a' }],
];
const UI_CH = [
  ['soft', 'Yengil rangli', 'Asosiy rangning och tusi'],
  ['solid', "To'q rangli", 'Asosiy rang, oq matn'],
  ['neutral', 'Neytral', 'Kulrang fon'],
  ['none', "Fonsiz", 'Oldingi ko\'rinish'],
];
const UI_RADIUS = [[8, 'Keskin'], [12, "O'rtacha"], [16, 'Standart'], [22, 'Yumaloq']];
const UI_SIZES = [[.9, 'Kichik'], [1, 'Standart'], [1.1, 'Katta'], [1.2, 'Juda katta']];
const UI_STATUS = [['success', 'Ijobiy (yashil)', '#15a46b'], ['warning', 'Ogohlantirish', '#dc9309'], ['danger', 'Xavf (qizil)', '#e5484d']];
/* Orqa fon naqshi: [id, nomi, izoh] — naqshlarning o'zi styles.css da ([data-bgp="..."]) */
const UI_BGP = [
  ['none', 'Naqshsiz', 'Toza, tekis fon'],
  ['grid', "To'rli", 'Kvadrat katakli to\'r'],
  ['tri', "Uchburchakli to'r", 'Teng tomonli uchburchaklar'],
  ['hex', 'Asalari uyasi', 'Olti burchakli to\'r'],
  ['rhomb', "Romb to'r", 'Qiya kesishgan chiziqlar'],
  ['paper', "Millimetr qog'oz", 'Mayda va yirik kataklar'],
  ['dots', 'Nuqtali', 'Tekis nuqtalar qatori'],
  ['diag', 'Qiya chiziqlar', '45° parallel chiziqlar'],
  ['waves', "To'lqinli", 'Mayin to\'lqin chiziqlari'],
  ['plus', 'Plyus belgilar', 'Kichik xochlar to\'ri'],
  ['circuit', 'Mikrosxema', 'Texnologik uslub'],
  ['girih', 'Milliy naqsh', 'Girih: sakkiz qirrali yulduz'],
  ['rings', 'Halqalar', 'Tepadan tarqaluvchi doiralar'],
  ['aurora', "Nur dog'lari", 'Mayin rangli yog\'du'],
];
/* Naqsh kuchi: [nomi, kunduzgi %, tungi %] */
const UI_BGP_A = [['Yengil', 7, 10], ["O'rta", 12, 16], ['Kuchli', 18, 24]];
const UI_BGP_S = [[.75, 'Mayda'], [1, "O'rta"], [1.4, 'Yirik']];
const UI_BGP_C = [['primary', 'Asosiy rang'], ['neutral', 'Neytral']];
/* Gerb yurak urishi (splash va login sahifasi): bitta zarba davomiyligi, soniya */
const UI_BEATS = [[1.2, 'Tez'], [1.6, "O'rtacha"], [2.2, 'Sekin'], [3, 'Juda sekin']];
const UI_BEAT_MIN = 0.8, UI_BEAT_MAX = 4;
const UI_DEF = { font: 'inter', fs: 1, color: 'blue', custom: '', bg: 'std', ch: 'soft', radius: 16, status: {}, bgp: 'none', bgpA: 1, bgpS: 1, bgpC: 'primary', beat: 2.2 };

const UI = (() => { try { return { ...UI_DEF, ...JSON.parse(localStorage.getItem('em-ui') || '{}') }; } catch (e) { return { ...UI_DEF }; } })();
const uiSave = () => { try { localStorage.setItem('em-ui', JSON.stringify(UI)); } catch (e) { /* saqlash shart emas */ } };

function uiFontLink(id, q) {
  if (!q || document.getElementById('emf-' + id)) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.id = 'emf-' + id;
  l.href = `https://fonts.googleapis.com/css2?family=${q}&display=swap`;
  document.head.appendChild(l);
}
/* Rang tokenlari: asosiy rangdan qolganlari hosil qilinadi */
const primVars = (c, dark) => ({
  primary: c,
  'primary-2': `color-mix(in srgb, ${c} 80%, #000)`,
  'primary-soft': dark ? `color-mix(in srgb, ${c} 17%, transparent)` : `color-mix(in srgb, ${c} 12%, #fff)`,
  'brand-a': c,
  'brand-b': `color-mix(in srgb, ${c} ${dark ? 45 : 62}%, #0a1030)`,
});
const cssVars = o => Object.entries(o).map(([k, v]) => `--${k}:${v};`).join('');

function uiApply() {
  const root = document.documentElement, f = UI_FONTS.find(x => x[0] === UI.font) || UI_FONTS[0];
  uiFontLink(f[0], f[3]);
  const L = { font: `${f[2]}, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`, fs: UI.fs, radius: UI.radius + 'px' }, D = {};
  const col = UI.custom ? [0, 0, UI.custom, UI.custom] : UI_COLORS.find(x => x[0] === UI.color);
  if (col && (UI.custom || UI.color !== 'blue')) { Object.assign(L, primVars(col[2], false)); Object.assign(D, primVars(col[3], true)); }
  const bg = UI_BG.find(x => x[0] === UI.bg);
  if (bg && bg[2]) { Object.assign(L, bg[2]); Object.assign(D, bg[3]); }
  Object.entries(UI.status || {}).forEach(([k, c]) => {
    if (!c) return;
    L[k] = c; L[k + '-soft'] = `color-mix(in srgb, ${c} 13%, #fff)`;
    D[k] = c; D[k + '-soft'] = `color-mix(in srgb, ${c} 15%, transparent)`;
  });
  /* Orqa fon naqshi */
  const pa = UI_BGP_A[UI.bgpA] || UI_BGP_A[1], pbase = UI.bgpC === 'neutral' ? 'var(--text)' : 'var(--primary)';
  Object.assign(L, { 'bgp-a': pa[1] + '%', 'bgp-s': UI.bgpS, 'bgp-base': pbase });
  Object.assign(D, { 'bgp-a': pa[2] + '%', 'bgp-s': UI.bgpS, 'bgp-base': pbase });
  if (UI.bgp && UI.bgp !== 'none' && UI_BGP.some(x => x[0] === UI.bgp)) root.dataset.bgp = UI.bgp; else root.removeAttribute('data-bgp');
  let st = document.getElementById('em-ui');
  if (!st) { st = document.createElement('style'); st.id = 'em-ui'; document.head.appendChild(st); }
  st.textContent = `:root{${cssVars(L)}}\n:root[data-theme="dark"]{${cssVars(D)}}`;
  if (UI.ch === 'soft') root.removeAttribute('data-ch'); else root.dataset.ch = UI.ch;
  /* Inline uslub: index.html boshidagi skript ham shu yerga yozadi (splash uchun) */
  root.style.setProperty('--beat', uiBeat() + 's');
  if (typeof redrawCharts === 'function') requestAnimationFrame(redrawCharts);
}
function uiBeat() { const b = +UI.beat; return b >= UI_BEAT_MIN && b <= UI_BEAT_MAX ? b : UI_DEF.beat; }
const beatTxt = b => `${fmt(b)} s · ~${Math.round(60 / b)} zarba/daq`;
function uiSet(patch, msg) {
  Object.assign(UI, patch); uiSave(); uiApply();
  if (state.page === 'settings/appearance') PAGES['settings/appearance'].paint();
  if (msg) toast(msg, 'palette');
}
uiApply();

/* ===================== Sahifa ===================== */
NAV.find(n => n.id === 'settings').pages.push(['settings/appearance', "Ko'rinish: shrift, rang va fon", 'palette']);

PAGES['settings/appearance'] = {
  sections: [['ap-font', 'Shrift turi'], ['ap-size', "Shrift o'lchami"], ['ap-beat', 'Gerb animatsiyasi'], ['ap-color', 'Tizim ranglari'], ['ap-card', 'Kartochkalar'], ['ap-prev', 'Namuna'], ['ap-bgp', 'Orqa fon naqshi']],
  render() {
    const fonts = `<div class="ap-fonts">${UI_FONTS.map(f => `<button class="ap-font" data-font="${f[0]}" style="font-family:${f[2]}, system-ui, sans-serif"><span class="ap-aa">Aa</span><span class="ap-ft"><b>${f[1]}</b><small>${f[4]}</small><em>Moliyaviy monitoring · 1 284.6</em></span>${ic('checkc', 18, 2.2)}</button>`).join('')}</div>`;
    const size = `<div class="ap-size">
        <div class="seg" id="apSizes">${UI_SIZES.map(s => `<button data-fs="${s[0]}">${s[1]}</button>`).join('')}</div>
        <div class="ap-range"><span style="font-size:calc(12px * var(--fs, 1))">A</span><input type="range" id="apFs" min="0.85" max="1.3" step="0.05" aria-label="Shrift o'lchami"><span style="font-size:calc(19px * var(--fs, 1));font-weight:700">A</span><b id="apFsV"></b></div>
        <div class="note info">${ic('info', 16)}<div>O'lcham faqat matnlarga ta'sir qiladi: kartochkalar, jadvallar va diagrammalar joylashuvi o'zgarmaydi. Standart — 14 px.</div></div></div>`;
    const beat = `<div class="ap-beat">
        <div class="ap-beat-emb" aria-hidden="true"><span><img src="emblem.jpg?v=2" alt=""></span></div>
        <div class="ap-beat-ctl">
          <div class="seg" id="apBeats">${UI_BEATS.map(b => `<button data-beat="${b[0]}">${b[1]}</button>`).join('')}</div>
          <div class="ap-range" title="Chapga — sekinroq, o'ngga — tezroq"><span>${ic('clock', 15)}</span><input type="range" id="apBeat" min="${UI_BEAT_MIN}" max="${UI_BEAT_MAX}" step="0.1" aria-label="Gerb urishi tezligi (o'ngga — tezroq)" style="direction:rtl"><span>${ic('zap', 15)}</span><b id="apBeatV"></b></div>
          <div class="note info">${ic('info', 16)}<div>Kirishdagi splash va login sahifasidagi IIV gerbining yurak urishi tezligi. Qiymat — bitta zarba davomiyligi: qancha katta bo'lsa, shuncha sekin.</div></div>
        </div></div>`;
    const colors = `<div class="ap-lbl">Asosiy rang</div>
      <div class="ap-sw">${UI_COLORS.map(c => `<button class="ap-c" data-color="${c[0]}" title="${c[1]}"><i style="--c1:${c[2]};--c2:${c[3]}"></i><span>${c[1]}</span></button>`).join('')}
        <label class="ap-c ap-custom" title="O'z rangingizni tanlang"><i id="apCustomI">${ic('palette', 16, 2)}</i><span>Boshqa rang</span><input type="color" id="apCustom"></label></div>
      <div class="ap-lbl">Fon tusi</div>
      <div class="seg" id="apBg">${UI_BG.map(b => `<button data-bg="${b[0]}">${b[1]}</button>`).join('')}</div>
      <div class="ap-lbl">Holat ranglari <small>diagrammalar, belgilar va ogohlantirishlarda</small></div>
      <div class="ap-st">${UI_STATUS.map(s => `<label class="ap-stc"><input type="color" data-st="${s[0]}"><span><b>${s[1]}</b><small id="apSt-${s[0]}"></small></span><button class="tb-btn" data-st-reset="${s[0]}" title="Standart rang">${ic('refresh', 14)}</button></label>`).join('')}</div>`;
    const cards = `<div class="ap-lbl">Sarlavha foni</div>
      <div class="ap-ch">${UI_CH.map(c => `<button class="ap-chb" data-ch="${c[0]}"><span class="ap-mini ch-${c[0]}"><i></i><s></s><s></s></span><b>${c[1]}</b><small>${c[2]}</small></button>`).join('')}</div>
      <div class="ap-lbl">Burchak radiusi</div>
      <div class="seg" id="apRad">${UI_RADIUS.map(r => `<button data-rad="${r[0]}">${r[1]}</button>`).join('')}</div>`;
    const prev = `<div class="ap-prev">
        <div class="ph-l"><span class="ph-ic">${ic('activity', 20)}</span><div><h1 style="font-size:calc(21px * var(--fs, 1));font-weight:750">E-moliyaviy monitoring</h1><p class="sub-t">Sarlavha, matn va raqamlar shunday ko'rinadi</p></div></div>
        <p style="margin:12px 0">Toshkent viloyatida so'nggi 3 oyda xaridlar hajmi <b>27% ga oshgan</b>. Bir xil tovarlar narxida 38% gacha tafovut aniqlandi.</p>
        <div class="stats"><div class="stat"><span>Jami moliyalashtirish</span><b>8 742.6<small>mlrd</small></b></div><div class="stat on"><span>Ijro</span><b style="color:var(--primary)">81.7%</b></div><div class="stat"><span>Kamchiliklar</span><b>1 284</b></div></div>
        <div style="margin:12px 0">${hbars([{ l: 'Ish haqi', v: 82, c: 'var(--primary)' }, { l: 'Xaridlar', v: 64, c: 'var(--warning)' }, { l: 'Qarzdorlik', v: 41, c: 'var(--danger)' }, { l: "Bank-G'azna", v: 28, c: 'var(--success)' }], { fmt: v => v + '%' })}</div>
        <div class="acts">${riskBadge('crit')}${riskBadge('high')}${riskBadge('mid')}${riskBadge('low')}<span class="badge b-info">Ma'lumot</span></div>
        <div class="acts" style="margin-top:12px"><button class="btn btn-p">${ic('download', 15)} Asosiy tugma</button><button class="btn">${ic('filter', 15)} Oddiy tugma</button><button class="btn btn-ghost">Havola</button></div></div>`;
    const bgp = `<div class="ap-bgp">${UI_BGP.map(p => `<button class="ap-chb" data-bgpv="${p[0]}"><i class="bgp-sw" data-bgp="${p[0]}">${p[0] === 'none' ? ic('x', 18) : ''}</i><b>${p[1]}</b><small>${p[2]}</small></button>`).join('')}</div>
      <div class="ap-bgp-opts" id="apBgpOpts">
        <div><div class="ap-lbl">Naqsh kuchi</div><div class="seg" id="apBgpA">${UI_BGP_A.map((a, i) => `<button data-bgpa="${i}">${a[0]}</button>`).join('')}</div></div>
        <div><div class="ap-lbl">Naqsh o'lchami</div><div class="seg" id="apBgpS">${UI_BGP_S.map(s => `<button data-bgps="${s[0]}">${s[1]}</button>`).join('')}</div></div>
        <div><div class="ap-lbl">Naqsh rangi</div><div class="seg" id="apBgpC">${UI_BGP_C.map(c => `<button data-bgpc="${c[0]}">${c[1]}</button>`).join('')}</div></div>
      </div>`;
    return `${pageHead('palette', "Ko'rinish sozlamalari", "Tizim shrifti, o'lchami, ranglari va orqa fon naqshi — o'zgarishlar darhol qo'llanadi va shu brauzerda saqlanadi",`<button class="btn" id="apReset">${ic('refresh', 16)} Standartga qaytarish</button>`)}
    <div class="grid g-11" id="apRoot">
      <div style="display:flex;flex-direction:column;gap:14px;min-width:0">
        ${card('ap-font', `<span class="card-ic">${ic('type', 18, 2.2)}</span>Shrift turi`, fonts)}
        ${card('ap-size', `<span class="card-ic">${ic('sliders', 18, 2.2)}</span>Shrift o'lchami`, size)}
        ${card('ap-beat', `<span class="card-ic">${ic('activity', 18, 2.2)}</span>Gerb animatsiyasi <small>yurak urishi tezligi</small>`, beat)}
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;min-width:0">
        ${card('ap-color', `<span class="card-ic">${ic('palette', 18, 2.2)}</span>Tizim ranglari`, colors)}
        ${card('ap-card', `<span class="card-ic">${ic('panel', 18, 2.2)}</span>Kartochkalar ko'rinishi`, cards)}
        ${card('ap-prev', `<span class="card-ic">${ic('eye', 18, 2.2)}</span>Namuna <small>jonli ko'rinish</small>`, prev)}
      </div>
    </div>
    <div style="margin-top:14px">${card('ap-bgp', `<span class="card-ic">${ic('grid', 18, 2.2)}</span>Orqa fon naqshi <small>tizimning barcha sahifalari foni</small>`, bgp)}</div>`;
  },
  mount() {
    /* Shriftlar ro'yxatidagi namunalar uchun hammasini yuklab qo'yamiz */
    UI_FONTS.forEach(f => uiFontLink(f[0], f[3]));
    $('#ap-bgp').onclick = e => {
      const t = e.target;
      const p = t.closest('[data-bgpv]'); if (p) return uiSet({ bgp: p.dataset.bgpv }, 'Orqa fon: ' + p.querySelector('b').textContent);
      const a = t.closest('[data-bgpa]'); if (a) return uiSet({ bgpA: +a.dataset.bgpa }, 'Naqsh kuchi: ' + a.textContent);
      const s = t.closest('[data-bgps]'); if (s) return uiSet({ bgpS: +s.dataset.bgps }, "Naqsh o'lchami: " + s.textContent);
      const c = t.closest('[data-bgpc]'); if (c) return uiSet({ bgpC: c.dataset.bgpc }, 'Naqsh rangi: ' + c.textContent);
    };
    $('#apRoot').onclick = e => {
      const t = e.target;
      const f = t.closest('[data-font]'); if (f) return uiSet({ font: f.dataset.font }, 'Shrift: ' + UI_FONTS.find(x => x[0] === f.dataset.font)[1]);
      const s = t.closest('[data-fs]'); if (s) return uiSet({ fs: +s.dataset.fs }, "Shrift o'lchami: " + s.textContent);
      const col = t.closest('[data-color]'); if (col) return uiSet({ color: col.dataset.color, custom: '' }, 'Asosiy rang: ' + col.title);
      const bg = t.closest('[data-bg]'); if (bg) return uiSet({ bg: bg.dataset.bg }, 'Fon tusi: ' + bg.textContent);
      const ch = t.closest('.ap-chb[data-ch]'); if (ch) return uiSet({ ch: ch.dataset.ch }, 'Sarlavha foni: ' + ch.querySelector('b').textContent);
      const r = t.closest('[data-rad]'); if (r) return uiSet({ radius: +r.dataset.rad }, 'Burchak radiusi: ' + r.textContent);
      const bt = t.closest('#apBeats [data-beat]'); if (bt) return uiSet({ beat: +bt.dataset.beat }, `Gerb urishi: ${bt.textContent} (${beatTxt(+bt.dataset.beat)})`);
      const sr = t.closest('[data-st-reset]'); if (sr) { e.preventDefault(); const st = { ...UI.status }; delete st[sr.dataset.stReset]; return uiSet({ status: st }, 'Standart rang tiklandi'); }
    };
    $('#apReset').onclick = () => { Object.assign(UI, JSON.parse(JSON.stringify(UI_DEF))); uiSet({}, "Ko'rinish standartga qaytarildi"); };
    const fs = $('#apFs');
    fs.oninput = () => { UI.fs = +fs.value; uiApply(); this.paint(); };
    fs.onchange = () => { uiSave(); toast(`Shrift o'lchami: ${Math.round(UI.fs * 100)}%`, 'palette'); };
    const bs = $('#apBeat');
    bs.oninput = () => { UI.beat = +bs.value; uiApply(); this.paint(); };
    bs.onchange = () => { uiSave(); toast('Gerb urishi: ' + beatTxt(uiBeat()), 'palette'); };
    const cu = $('#apCustom');
    cu.oninput = () => { UI.custom = cu.value; uiApply(); this.paint(); };
    cu.onchange = () => { uiSave(); toast('Asosiy rang: ' + cu.value, 'palette'); };
    $$('[data-st]').forEach(i => {
      i.oninput = () => { UI.status = { ...UI.status, [i.dataset.st]: i.value }; uiApply(); this.paint(); };
      i.onchange = () => { uiSave(); toast('Holat rangi yangilandi', 'palette'); };
    });
    this.paint();
  },
  /* Tanlangan holatlarni belgilash (sahifani qayta chizmasdan) */
  paint() {
    const on = (sel, attr, v) => $$(sel).forEach(b => b.classList.toggle('on', b.dataset[attr] === String(v)));
    on('[data-font]', 'font', UI.font);
    on('#apSizes [data-fs]', 'fs', UI.fs);
    on('[data-color]', 'color', UI.custom ? '' : UI.color);
    on('#apBg [data-bg]', 'bg', UI.bg);
    on('[data-ch].ap-chb', 'ch', UI.ch);
    on('#apRad [data-rad]', 'rad', UI.radius);
    on('[data-bgpv]', 'bgpv', UI.bgp);
    on('#apBgpA [data-bgpa]', 'bgpa', UI.bgpA);
    on('#apBgpS [data-bgps]', 'bgps', UI.bgpS);
    on('#apBgpC [data-bgpc]', 'bgpc', UI.bgpC);
    const po = $('#apBgpOpts'); if (po) po.classList.toggle('off', UI.bgp === 'none');
    on('#apBeats [data-beat]', 'beat', uiBeat());
    const bs = $('#apBeat'); if (bs) { bs.value = uiBeat(); $('#apBeatV').textContent = beatTxt(uiBeat()); }
    const fs = $('#apFs'); if (fs) { fs.value = UI.fs; $('#apFsV').textContent = `${Math.round(UI.fs * 100)}% · ${fmt(14 * UI.fs)} px`; }
    const cu = $('#apCustom'), cs = getComputedStyle(document.documentElement);
    if (cu) {
      cu.closest('.ap-c').classList.toggle('on', !!UI.custom);
      const hex = UI.custom || ((UI_COLORS.find(x => x[0] === UI.color) || UI_COLORS[0])[document.documentElement.dataset.theme === 'dark' ? 3 : 2]);
      cu.value = hex; $('#apCustomI').style.background = UI.custom || '';
    }
    UI_STATUS.forEach(([k, , d]) => {
      const i = $(`[data-st="${k}"]`); if (!i) return;
      const v = UI.status[k] || toHex(cs.getPropertyValue('--' + k).trim()) || d;
      i.value = v; $('#apSt-' + k).textContent = UI.status[k] ? v + ' · tanlangan' : 'standart';
    });
  },
};
/* "#15a46b" yoki "rgb(..)" → "#rrggbb" (rang tanlagich uchun) */
function toHex(c) {
  if (/^#[0-9a-f]{6}$/i.test(c)) return c;
  const m = c.match(/\d+(\.\d+)?/g);
  return m && m.length >= 3 ? '#' + m.slice(0, 3).map(x => Math.round(+x).toString(16).padStart(2, '0')).join('') : '';
}
