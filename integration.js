'use strict';
/* =====================================================================
   Integratsiya bo'limi:
   · Ichki integratsiya — E-Moliya ichidagi modullar va ma'lumot manbalari
   · Tashqi integratsiya — moliya va iqtisodiyot sohasidagi elektron platformalar katalogi
   Holatlar, raqamlar va sinxronlash vaqtlari — demo.
   ===================================================================== */
ICONS.puzzle = '<path d="M15.39 4.39a1 1 0 0 0 1.68-.47 2.5 2.5 0 1 1 3.01 3.01 1 1 0 0 0-.47 1.68l1.68 1.68a2.41 2.41 0 0 1 0 3.42l-1.61 1.61a.98.98 0 0 1-.84.28.97.97 0 0 1-.73-.6 2.5 2.5 0 1 0-3.21 3.21c.29.11.51.38.6.73a.98.98 0 0 1-.28.84l-1.61 1.61a2.41 2.41 0 0 1-3.42 0l-1.68-1.68a1 1 0 0 0-1.68.47 2.5 2.5 0 1 1-3.01-3.01 1 1 0 0 0 .47-1.68l-1.68-1.68a2.41 2.41 0 0 1 0-3.42l1.61-1.61a.98.98 0 0 1 .84-.28c.35.09.62.31.73.6a2.5 2.5 0 1 0 3.21-3.21.97.97 0 0 1-.6-.73.98.98 0 0 1 .28-.84l1.61-1.61a2.41 2.41 0 0 1 3.42 0z"/>';
ICONS.receipt = '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>';
ICONS.filetext = '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>';
ICONS.pie = '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>';
ICONS.box = '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>';
ICONS.checksq = '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>';
ICONS.landmark = '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>';
ICONS.userg = '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>';

/* Menyuga qo'shish: Reviziyadan keyin, Monitoringdan oldin */
NAV.splice(NAV.findIndex(n => n.id === 'monitoring'), 0, {
  id: 'integration', icon: 'puzzle', uz: 'Integratsiya', ru: 'Интеграция', en: 'Integration',
  t: { uz: 'Integratsiya', ru: 'Интеграция', en: 'Integration' },
  pages: [['integration', 'Ichki integratsiya', 'server'], ['integration/external', 'Tashqi integratsiya', 'globe']],
});

/* ===================== Tashqi integratsiya ===================== */
/* t: gov = davlat tizimi, priv = xususiy platforma */
const EXT_SYS = [
  { n: 'my.soliq.uz', u: 'https://my.soliq.uz', d: 'Elektron soliq xizmatlari', t: 'gov', i: 'receipt', m: 'API (REST, OAuth 2.0)', f: 'Har 15 daqiqada', data: ["STIR bo'yicha soliq qarzi", 'Elektron hisob-fakturalar (ESF)', 'Soliq hisobotlari'], q: 18420, ms: 320 },
  { n: 'Didox.uz', u: 'https://didox.uz', d: 'Elektron hujjat va hisob-fakturalar', t: 'priv', i: 'filetext', m: 'API (REST)', f: 'Real vaqt (webhook)', data: ['Elektron hisob-fakturalar', 'Shartnomalar', 'Bajarilgan ishlar dalolatnomalari'], q: 9640, ms: 410 },
  { n: 'UzASBO', u: 'https://uzasbo.uz', d: 'Budjet muassasalari buxgalteriyasi', t: 'priv', i: 'bar', m: 'API (SOAP)', f: 'Har soatda', data: ['Memorial orderlar', 'Asosiy vositalar harakati', 'Ish haqi vedomostlari'], q: 12870, ms: 540 },
  { n: 'Openbudget.uz', u: 'https://openbudget.uz', d: "Ochiq budjet ma'lumotlari", t: 'gov', i: 'pie', m: "Ochiq ma'lumotlar API", f: 'Kuniga 1 marta', data: ['Budjet ijrosi', 'Tashabbusli budjet loyihalari'], q: 310, ms: 680 },
  { n: 'cbu.uz', u: 'https://cbu.uz', d: 'Markaziy bank axborot resurslari', t: 'gov', i: 'landmark', m: "Ochiq ma'lumotlar API", f: 'Kuniga 2 marta', data: ['Valyuta kurslari', 'Qayta moliyalash stavkasi', 'Bank rekvizitlari (MFO)'], q: 96, ms: 190 },
  { n: 'uzex.uz', u: 'https://uzex.uz', d: 'Respublika tovar-xomashyo birjasi', t: 'gov', i: 'trend', m: 'API (REST)', f: 'Har 30 daqiqada', data: ['Birja kotirovkalari', 'Savdo natijalari'], q: 2140, ms: 360 },
  { n: 'xarid.uzex.uz', u: 'https://xarid.uzex.uz', d: 'Elektron davlat xaridlari', t: 'gov', i: 'cart', m: 'API (REST)', f: 'Har 15 daqiqada', data: ["Xarid e'lonlari", 'Takliflar va g\'oliblar', 'Shartnomalar'], q: 7380, ms: 450 },
  { n: 'XT-Xarid', u: 'https://xt-xarid.uz', d: 'Davlat xaridlari va tenderlar', t: 'priv', i: 'gavel', m: 'API (REST)', f: 'Har 30 daqiqada', data: ["Tender e'lonlari", 'Takliflar', 'Shartnomalar'], q: 3260, ms: 510 },
  { n: 'E-Birja', u: 'https://e-birja.uz', d: 'Elektron savdo platformasi', t: 'priv', i: 'box', m: 'API (REST)', f: 'Har soatda', data: ['Savdo lotlari', 'Bitimlar'], q: 1180, ms: 470 },
  { n: 'E-Auksion', u: 'https://e-auksion.uz', d: 'Elektron auksionlar', t: 'gov', i: 'gavel', m: 'API (REST)', f: 'Har soatda', data: ['Auksion lotlari', 'Sotuv natijalari'], q: 860, ms: 390 },
  { n: 'my.gov.uz', u: 'https://my.gov.uz', d: 'Davlat xizmatlari portali', t: 'gov', i: 'checksq', m: 'Idoralararo integratsiya (MEO)', f: "So'rov bo'yicha", data: ['Davlat xizmatlari arizalari', "Ma'lumotnomalar"], q: 540, ms: 820 },
  { n: 'orginfo.uz', u: 'https://orginfo.uz', d: "Korxonalar va tashkilotlar ma'lumotlari", t: 'priv', i: 'building', m: 'API (REST)', f: "So'rov bo'yicha", data: ['Rekvizitlar', "Ta'sischilar va rahbarlar", 'Faoliyat turlari'], q: 4210, ms: 300 },
];
const EXT_T = { gov: 'Davlat tizimi', priv: 'Xususiy platforma' };

PAGES['integration/external'] = {
  sections: [['ig-cat', 'Platformalar katalogi']],
  f: 'all', q: '',
  render() {
    const seg = [['all', 'Barcha tizimlar', 'grid'], ['gov', 'Davlat tizimlari', 'landmark'], ['priv', 'Xususiy platformalar', 'userg']];
    return `${pageHead('puzzle', 'Tashqi integratsiya', 'Moliya va iqtisodiyot sohasidagi elektron platformalar katalogi')}
    <div class="ig-bar">
      <label class="ig-search">${ic('search', 18)}<input id="igQ" type="search" placeholder="Tizim nomi yoki manzilini qidirish..." value="${esc(this.q)}" autocomplete="off" /></label>
      <div class="ig-seg" id="igSeg">${seg.map(s => `<button data-f="${s[0]}" class="${this.f === s[0] ? 'on' : ''}">${ic(s[2], 17)}<span>${s[1]}</span></button>`).join('')}</div>
    </div>
    <div class="ig-grid" id="ig-cat"></div>`;
  },
  mount() {
    this.draw();
    $('#igQ').oninput = debounce(e => { this.q = e.target.value.trim(); this.draw(); }, 120);
    $('#igSeg').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; this.f = b.dataset.f; $$('#igSeg button').forEach(x => x.classList.toggle('on', x === b)); this.draw(); };
    const grid = $('#ig-cat');
    const open = e => { if (e.target.closest('a')) return; const c = e.target.closest('[data-ig]'); if (c) this.open(EXT_SYS[+c.dataset.ig]); };
    grid.onclick = open;
    grid.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-ig]')) { e.preventDefault(); open(e); } };
  },
  draw() {
    const q = this.q.toLowerCase();
    const list = EXT_SYS.map((s, i) => [s, i]).filter(([s]) => (this.f === 'all' || s.t === this.f) && (!q || (s.n + ' ' + s.u + ' ' + s.d).toLowerCase().includes(q)));
    $('#ig-cat').innerHTML = list.length ? list.map(([s, i]) => `
      <article class="ig-card" data-ig="${i}" tabindex="0" aria-label="${esc(s.n)} — batafsil">
        <span class="ig-logo">${ic(s.i, 30, 1.7)}</span>
        <div class="ig-body">
          <div class="ig-top"><b class="ig-name">${esc(s.n)}</b><span class="badge b-low">Faol</span></div>
          <a class="ig-url" href="${s.u}" target="_blank" rel="noopener noreferrer">${ic('ext', 14)}<span>${s.u}</span></a>
          <div class="ig-desc">${esc(s.d)}</div>
        </div>
        <span class="ig-go">${ic('arrowr', 17)}</span>
      </article>`).join('')
      : `<div class="ig-empty">${ic('search', 22)}<b>Hech narsa topilmadi</b><span>Boshqa nom yoki manzil bilan qidirib ko'ring.</span></div>`;
  },
  open(s) {
    const hrs = Array.from({ length: 24 }, (_, h) => Math.round(s.q / 24 * (.35 + Math.sin((h - 6) / 24 * Math.PI * 2 - Math.PI / 2) * -.3 + .65 * hr(s.n, h))));
    openDrawer(`${drHead(s.n, 'Tashqi integratsiya', `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="badge b-low">Faol</span><span class="tag">${EXT_T[s.t]}</span></div>`)}
      <div class="dr-b">
        <div class="ig-dr-head"><span class="ig-logo">${ic(s.i, 30, 1.7)}</span><div><b>${esc(s.d)}</b><a class="ig-url" href="${s.u}" target="_blank" rel="noopener noreferrer">${ic('ext', 14)}<span>${s.u}</span></a></div></div>
        <div>
          <div class="kv"><span>Ulanish usuli</span><b>${s.m}</b></div>
          <div class="kv"><span>Yangilanish</span><b>${s.f}</b></div>
          <div class="kv"><span>So'nggi sinxronlash</span><b>27.11.2026 ${16 + (hr(s.n, 7) > .5 ? 1 : 0)}:${String(Math.round(hr(s.n, 8) * 59)).padStart(2, '0')}</b></div>
          <div class="kv"><span>Bugungi so'rovlar</span><b>${fmt0(s.q)}</b></div>
          <div class="kv"><span>O'rtacha javob vaqti</span><b>${s.ms} ms</b></div>
          <div class="kv"><span>Muvaffaqiyatli javoblar</span><b>${fmt(99 - hr(s.n, 9) * 1.4, 1)}%</b></div>
        </div>
        <div><div class="sec-t" style="margin-bottom:8px">Almashinadigan ma'lumotlar</div><div style="display:flex;gap:6px;flex-wrap:wrap">${s.data.map(d => `<span class="tag">${d}</span>`).join('')}</div></div>
        <div><div class="sec-t" style="margin-bottom:4px">So'rovlar · so'nggi 24 soat</div>${spark(hrs, 'var(--primary)')}</div>
        <div class="note info">${ic('info', 16)}<div>Ma'lumotlar faqat o'qish rejimida olinadi va E-Moliya SI tahlillarida (reviziya, xavflar, affillanganlik) ishlatiladi.</div></div>
      </div>
      <div class="dr-f"><a class="btn btn-p" href="${s.u}" target="_blank" rel="noopener noreferrer">${ic('ext', 15)} Saytni ochish</a><button class="btn" data-toast="${esc(s.n)}: ulanish tekshirildi — ${s.ms} ms (demo)">${ic('refresh', 15)} Ulanishni tekshirish</button></div>`);
  },
};

/* ===================== Ichki integratsiya ===================== */
/* [nom, tavsif, usul, kechikish, bugungi yozuvlar, holat, ikonka] */
const INT_SYS = [
  ["Bank-G'azna", "To'lov topshiriqnomalari va hisobvaraq qoldiqlari", 'CDC oqimi', 'real vaqt · 2.1 s', 1284330, 'ok', 'bank'],
  ['Buxgalteriya', 'Memorial orderlar va bosh kitob', 'CDC oqimi', 'real vaqt · 3.4 s', 642180, 'ok', 'book'],
  ['Ish haqi', 'Hisoblash vedomostlari, ustama va mukofotlar', 'ETL (paket)', 'har 30 daqiqa', 218940, 'ok', 'wallet'],
  ['Kadrlar', 'Shtat jadvali, buyruqlar, lavozimlar', 'API', 'har 15 daqiqa', 31260, 'ok', 'users'],
  ['Xaridlar', 'Xarid rejalari, shartnomalar, yetkazib beruvchilar', 'API', 'har 15 daqiqa', 48710, 'ok', 'cart'],
  ['E-Hisobotlar', 'Choraklik va yillik moliyaviy hisobotlar', 'ETL (paket)', 'kuniga 2 marta', 12490, 'ok', 'file'],
  ['Hujjat aylanishi', 'Birlamchi hujjatlar va ilovalar', 'API', 'har 10 daqiqa', 96320, 'ok', 'clipfile'],
  ['Pensiya', "Pensiya va nafaqa to'lovlari", 'ETL (paket)', 'kuniga 1 marta', 8740, 'warn', 'coins'],
  ['Audit jurnali', "Foydalanuvchi amallari va o'zgarishlar tarixi", 'CDC oqimi', 'real vaqt · 1.2 s', 402870, 'ok', 'history'],
];
const INT_ST = { ok: ['b-low', 'Faol'], warn: ['b-mid', 'Kechikish'], off: ['b-crit', "Uzilgan"] };

PAGES.integration = {
  sections: [['ii-kpi', 'Umumiy holat'], ['ii-src', 'Ulangan manbalar']],
  render() {
    const total = sum(INT_SYS.map(r => r[4])), warn = INT_SYS.filter(r => r[5] !== 'ok').length;
    const stat = (icon, l, v, c, note) => `<div class="card kpi"><div class="kpi-top"><span class="kpi-ic" style="color:var(--${c});background:var(--${c}-soft)">${ic(icon, 19)}</span><span class="kpi-l">${l}</span></div><div class="kpi-v">${v}</div><div class="sub-t">${note}</div></div>`;
    return `${pageHead('server', 'Ichki integratsiya', "E-Moliya modullari va ichki ma'lumot manbalarining SI serveriga ulanish holati", `<button class="btn" data-toast="Barcha ichki manbalar qayta sinxronlandi (demo)">${ic('refresh', 16)} Sinxronlash</button><button class="btn btn-p" data-go="integration/external">${ic('globe', 16)} Tashqi tizimlar</button>`)}
    <div class="grid g-kpi" id="ii-kpi">
      ${stat('db', 'Ulangan manbalar', INT_SYS.length + ' ta', 'primary', `${INT_SYS.length - warn} ta faol · ${warn} ta kechikishda`)}
      ${stat('activity', "Bugungi yozuvlar", fmt0(total), 'success', '27.11.2026 · 17:02 holatiga')}
      ${stat('zap', "CDC kechikishi", '2.1 s', 'cyan', "o'rtacha, real vaqt oqimlari")}
      ${stat('globe', 'Tashqi tizimlar', EXT_SYS.length + ' ta', 'purple', `${EXT_SYS.filter(s => s.t === 'gov').length} davlat · ${EXT_SYS.filter(s => s.t === 'priv').length} xususiy`)}
    </div>
    <div class="grid">
      ${card('ii-src', 'Ulangan manbalar <small>SI serveri faqat o\'qish rejimida ulanadi</small>', `<div class="tbl-w"><table class="tbl"><thead><tr><th>Manba</th><th>Usul</th><th>Yangilanish</th><th class="num">Bugungi yozuvlar</th><th>Holat</th></tr></thead><tbody>
        ${INT_SYS.map(r => `<tr><td><div style="display:flex;gap:10px;align-items:center"><span class="kpi-ic" style="width:32px;height:32px;border-radius:9px;color:var(--primary);background:var(--primary-soft)">${ic(r[6], 16)}</span><div><div class="t-main">${r[0]}</div><div class="t-sub">${r[1]}</div></div></div></td><td><span class="tag">${r[2]}</span></td><td class="sub-t">${r[3]}</td><td class="num">${fmt0(r[4])}</td><td><span class="badge ${INT_ST[r[5]][0]}">${INT_ST[r[5]][1]}</span></td></tr>`).join('')}
        </tbody></table></div>
        <div class="note warn" style="margin-top:12px">${ic('alert', 16)}<div><b>Pensiya</b> manbasi so'nggi paketni 26.11.2026 23:40 da yubordi — keyingi yuklash 28.11.2026 00:00 da kutilmoqda.</div></div>`)}
    </div>`;
  },
};
