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

/* Menyuga qo'shish: AI Chat'dan keyin (Qonunchilik › AI Chat › Integratsiya) */
NAV.splice(NAV.findIndex(n => n.id === 'chat') + 1, 0, {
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

/* ===================== Umumiy: qidiruv, filtr va kartalar ===================== */
const IG_ST = { ok: ['b-low', 'Faol'], warn: ['b-mid', 'Kechikish'], off: ['b-crit', 'Uzilgan'] };
function igBar(pg, ph, seg) {
  return `<div class="ig-bar">
    <label class="ig-search">${ic('search', 18)}<input id="igQ" type="search" placeholder="${ph}" value="${esc(pg.q)}" autocomplete="off" /></label>
    <div class="ig-seg" id="igSeg">${seg.map(s => `<button data-f="${s[0]}" class="${pg.f === s[0] ? 'on' : ''}">${ic(s[2], 17)}<span>${s[1]}</span></button>`).join('')}</div>
  </div>`;
}
/* meta — kartadagi ikkinchi qator (manzil havolasi yoki ulanish usuli) */
function igCard(s, i, meta) {
  const st = IG_ST[s.st || 'ok'];
  return `<article class="ig-card" data-ig="${i}" tabindex="0" aria-label="${esc(s.n)} — batafsil">
    <span class="ig-logo">${ic(s.i, 30, 1.7)}</span>
    <div class="ig-body">
      <div class="ig-top"><b class="ig-name">${esc(s.n)}</b><span class="badge ${st[0]}">${st[1]}</span></div>
      ${meta}
      <div class="ig-desc">${esc(s.d)}</div>
    </div>
    <span class="ig-go">${ic('arrowr', 17)}</span>
  </article>`;
}
const igEmpty = () => `<div class="ig-empty">${ic('search', 22)}<b>Hech narsa topilmadi</b><span>Boshqa nom bilan qidirib ko'ring.</span></div>`;
/* Sahifa obyekti: { q, f, items, grid, match(s), text(s), meta(s), open(s) } */
function igMount(pg) {
  const draw = () => {
    const q = pg.q.toLowerCase();
    const list = pg.items.map((s, i) => [s, i]).filter(([s]) => pg.match(s) && (!q || pg.text(s).toLowerCase().includes(q)));
    $('#' + pg.grid).innerHTML = list.length ? list.map(([s, i]) => igCard(s, i, pg.meta(s))).join('') : igEmpty();
  };
  draw();
  $('#igQ').oninput = debounce(e => { pg.q = e.target.value.trim(); draw(); }, 120);
  $('#igSeg').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; pg.f = b.dataset.f; $$('#igSeg button').forEach(x => x.classList.toggle('on', x === b)); draw(); };
  const grid = $('#' + pg.grid);
  const open = e => { if (e.target.closest('a')) return; const c = e.target.closest('[data-ig]'); if (c) pg.open(pg.items[+c.dataset.ig]); };
  grid.onclick = open;
  grid.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-ig]')) { e.preventDefault(); open(e); } };
}
/* 24 soatlik so'rovlar/yozuvlar — barqaror demo qator */
const igHours = (n, total) => Array.from({ length: 24 }, (_, h) => Math.round(total / 24 * (.35 + Math.sin((h - 6) / 24 * Math.PI * 2 - Math.PI / 2) * -.3 + .65 * hr(n, h))));

/* ===================== Tashqi integratsiya ===================== */
PAGES['integration/external'] = {
  sections: [['ig-cat', 'Platformalar katalogi']],
  f: 'all', q: '', items: EXT_SYS, grid: 'ig-cat',
  match(s) { return this.f === 'all' || s.t === this.f; },
  text: s => s.n + ' ' + s.u + ' ' + s.d,
  meta: s => `<a class="ig-url" href="${s.u}" target="_blank" rel="noopener noreferrer">${ic('ext', 14)}<span>${s.u}</span></a>`,
  render() {
    return `${pageHead('puzzle', 'Tashqi integratsiya', 'Moliya va iqtisodiyot sohasidagi elektron platformalar katalogi')}
    ${igBar(this, 'Tizim nomi yoki manzilini qidirish...', [['all', 'Barcha tizimlar', 'grid'], ['gov', 'Davlat tizimlari', 'landmark'], ['priv', 'Xususiy platformalar', 'userg']])}
    <div class="ig-grid" id="ig-cat"></div>`;
  },
  mount() { igMount(this); },
  open(s) {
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
        <div><div class="sec-t" style="margin-bottom:4px">So'rovlar · so'nggi 24 soat</div>${spark(igHours(s.n, s.q), 'var(--primary)')}</div>
        <div class="note info">${ic('info', 16)}<div>Ma'lumotlar faqat o'qish rejimida olinadi va E-Moliya SI tahlillarida (reviziya, xavflar, affillanganlik) ishlatiladi.</div></div>
      </div>
      <div class="dr-f"><a class="btn btn-p" href="${s.u}" target="_blank" rel="noopener noreferrer">${ic('ext', 15)} Saytni ochish</a><button class="btn" data-toast="${esc(s.n)}: ulanish tekshirildi — ${s.ms} ms (demo)">${ic('refresh', 15)} Ulanishni tekshirish</button></div>`);
  },
};

/* ===================== Ichki integratsiya ===================== */
/* k: ulanish turi (filtr uchun) — cdc, api, etl */
const INT_SYS = [
  { n: "Bank-G'azna", d: "To'lov topshiriqnomalari va hisobvaraq qoldiqlari", k: 'cdc', m: 'CDC oqimi', f: 'Real vaqt', lag: '2.1 s', q: 1284330, i: 'bank', data: ["To'lov topshiriqnomalari", 'Hisobvaraq qoldiqlari', "G'azna ijrosi"] },
  { n: 'Buxgalteriya', d: 'Memorial orderlar va bosh kitob', k: 'cdc', m: 'CDC oqimi', f: 'Real vaqt', lag: '3.4 s', q: 642180, i: 'book', data: ['Memorial orderlar', 'Bosh kitob', 'Hisobvaraqlar rejasi'] },
  { n: 'Ish haqi', d: 'Hisoblash vedomostlari, ustama va mukofotlar', k: 'etl', m: 'ETL (paket)', f: 'Har 30 daqiqada', lag: '30 daq', q: 218940, i: 'wallet', data: ['Hisoblash vedomostlari', 'Ustamalar', 'Mukofotlar', 'Ushlanmalar'] },
  { n: 'Kadrlar', d: 'Shtat jadvali, buyruqlar, lavozimlar', k: 'api', m: 'API', f: 'Har 15 daqiqada', lag: '15 daq', q: 31260, i: 'users', data: ['Shtat jadvali', 'Kadrlar buyruqlari', 'Lavozimlar'] },
  { n: 'Xaridlar', d: 'Xarid rejalari, shartnomalar, yetkazib beruvchilar', k: 'api', m: 'API', f: 'Har 15 daqiqada', lag: '15 daq', q: 48710, i: 'cart', data: ['Xarid rejalari', 'Shartnomalar', 'Yetkazib beruvchilar'] },
  { n: 'E-Hisobotlar', d: 'Choraklik va yillik moliyaviy hisobotlar', k: 'etl', m: 'ETL (paket)', f: 'Kuniga 2 marta', lag: '12 soat', q: 12490, i: 'file', data: ['Choraklik hisobotlar', 'Yillik hisobotlar'] },
  { n: 'Hujjat aylanishi', d: 'Birlamchi hujjatlar va ilovalar', k: 'api', m: 'API', f: 'Har 10 daqiqada', lag: '10 daq', q: 96320, i: 'clipfile', data: ['Birlamchi hujjatlar', 'Ilovalar', 'Imzolar'] },
  { n: 'Pensiya', d: "Pensiya va nafaqa to'lovlari", k: 'etl', m: 'ETL (paket)', f: 'Kuniga 1 marta', lag: '24 soat', q: 8740, i: 'coins', st: 'warn', data: ["Pensiya to'lovlari", "Nafaqa to'lovlari"], warn: "So'nggi paket 26.11.2026 23:40 da kelgan — keyingi yuklash 28.11.2026 00:00 da kutilmoqda." },
  { n: 'Audit jurnali', d: "Foydalanuvchi amallari va o'zgarishlar tarixi", k: 'cdc', m: 'CDC oqimi', f: 'Real vaqt', lag: '1.2 s', q: 402870, i: 'history', data: ['Foydalanuvchi amallari', "O'zgarishlar tarixi", 'Kirishlar'] },
];

/* ===================== IIV ichki axborot tizimlari ===================== */
ICONS.shapes = '<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>';
ICONS.idcard = '<path d="M16 10h2"/><path d="M16 14h2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><circle cx="9" cy="11" r="2"/><rect x="2" y="5" width="20" height="14" rx="2"/>';
ICONS.usercheck = '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>';
ICONS.door = '<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.56v16.16a1 1 0 0 1-1.24.97L5 20V5.56a2 2 0 0 1 1.52-1.94l4-1A2 2 0 0 1 13 4.56Z"/>';
ICONS.brain = '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/>';

/* [nomi, tavsifi, ikonka (bo'sh = shapes), ruxsat berilgan] — IIV ichki portali katalogidan */
const IIV_SYS = [
  [`Tashkiliy departament raqamli tizimi`, `Tashkiliy departament`, '', 1],
  [`Tezkor navbatchi`, `Ichki ishlar organlarida navbatchilik qismlarini boshqarish tizimi`],
  [`Ijtimoiy himoya`, `Xodimlarga ijtimoiy himoya ajratish`],
  [`Xodimbay ishlash daftari elektron axborot tizimi`, `E-XID`, 'layers'],
  [`Xizmat guvohnomasini rasmiylashtirish tizimi`, `E-guvohnoma`, 'idcard'],
  [`Test sinovlarini qabul qilish axborot tizimi`, `E-test`, 'listcheck'],
  [`Nomzodlarni qabul qilish axborot tizimi`, `E-nomzod`, 'usercheck'],
  [`IIOda elektron psixologik xizmat ko'rsatish axborot tizimi`, `E-psixologiya`, 'brain'],
  [`E-kadr`, `Markazlashgan avtomatlashtirilgan axborot tizimi`, 'users'],
  [`Ma'muriy binolarga kirib chiqishini nazorat qilish axborot tizimi`, `E-turniket`, 'door'],
  [`Sport mashg'ulotlarini nazorat qilish tizimi`, `E-sport`],
  [`Raqamli ta'lim`, `Ta'lim sohasida faoliyatni elektronlashtirish va ma'lumotlar bazalarini yagona platformasi`],
  [`IYP admin`, `IYP admin paneli`],
  [`IYP user`, `IYP user paneli`],
  [`Менинг инспекторим`, `Профилактика инспекторларининг фаолиятини KPI баҳолаш`],
  [`Ishonch`, `Ishonch`],
  [`"Ягона миграция"`, `Мигрантлар билан профилактик суҳбат ўтказиш`],
  [`Е-инспектор психолог`, `Инспектор психологларнинг фаолиятини назорат қилиш`],
  [`e-chegirma.iiv.uz`, `e-chegirma.iiv.uz`],
  [`E-ijtimoiy vaziyat`, `Jamiyatdagi ijtimoiy keskinlikka baho berish, tahlil etish va bashoratlarni olish`],
  [`Himoya orderlari nazorati`, `Tazyiq va zo'ravonlikdan jabrlangan xotin-qizlarni hisobga olish yagona axborot tizimi`],
  [`Ijtimoiy profilaktika tizimi`, `Ijtimoiy profilaktika obyektlarni ro'yxatga olish va ular bilan ishlash`],
  [`Назорат-лицензия фаолиятининг автоматлаштирилган`, `Litsenziya`],
  [`E-kinolog AAT`, `Kinologiya xizmati jarayonlarni avtomatlashtirish orqali elektron shaklga o'tish va nazorat qilish`],
  [`Nazoratga olingan shaxslarni monitoring qilish`, `Nazoratdagi shaxslarning jamoat xavfsizligi xizmatiga kelib biometrik ma'lumotlar asosida ro'yxatdan o'tishi`],
  [`"E-voyaga yetmaganlar"`, `"E-voyaga yetmaganlar"`],
  [`Nazorat-litsenziya faoliyati AAT`, `IIV bo'linmalari tomonidan amalga oshiriladigan ichki ishlar organlarining nazorat-litsenziyalash bo'yicha jarayonlarini avtomatlashtirish`],
  [`E-patrul`, `Fuqarolar shaxsiga aniqlik kiritish tizimi`],
  [`Вақтинчалик сақлаш ҳибсхоналарининг назорат-мониторинги`, `E-vsx`],
  [`E-himoya`, `Jabrlangan fuqarolarga SOS tugmasi orqali tezkor holatda yordam ko'rsatish`],
  [`"KPI" kompleks axborot tizimi`, `Jamoat xavfsizligi departamenti markaziy apparati hamda Jamoat tartibini saqlash xizmatining Patrul-post xizmati`],
  [`e-vsx`, `vaqtincha saqlash xibsxonalari tizimi`],
  [`E-muhokama`, `Jinoyatlarni sektor rahbarlari muhokama o'tkazish platformasi`],
  [`E-huquq tartibot`, `Huquqbuzarliklar profilaktikasi sohasida faoliyatni elektronlashtirish va ma'lumotlar bazalarini yagona platformasi`],
  [`E-probatsiya`, `Sud tomonidan kelgan hukmlarni hisobga olish, ijro etilishini nazorat qilish va psixologik portretini shakllantirish`],
  [`YHXX "YAAT"`, `Yo'l harakati xavfsizligi xizmatining yagona avtomatlashtirilgan axborot tizimi`],
  [`Tushuntirish xati va murojaatlarni qabul qilish tizimi`, `Profilaktika xodimlari uchun tushuntirish xati hamda murojaatlar ichki mobil ilovalari uchun integratsiya qilish`],
  [`E-kinologiya`, `E-kinologiya`],
  [`yoriqnoma`, `yoriqnoma.iiv.uz`],
  [`Raqamli tex-hisob`, `Xodimlarga biriktirilgan texnik vositalarning hisobi`],
  [`Raqamli Texnologiyalar va Huquqiy Statistika Departamenti`, `RTBVAHSD`],
  [`Yagona integratsiya shlyuzi`, `Boshqaruv paneliga autentifikatsiyadan o'tib kirish va shlyuzga qo'shilgan servislarini boshqarish uchun`],
  [`Onlayn navbat tizimi`, `Boshqaruv paneliga autentifikatsiyadan o'tib kirish va onlayn navbat tizimini boshqarish uchun (Developer)`],
  [`Onlayn navbat tizimi Dev`, `Boshqaruv paneliga autentifikatsiyadan o'tib kirish va onlayn navbat tizimini boshqarish uchun (Developer)`],
  [`Jinoiy-huquqiy statistika`, `"Elektron jinoiy-huquqiy statistika" yagona axborot tizimi`],
  [`Ma'muriy huquqbuzarliklarni ro'yxatga olish`, `"E-Ma'muriy ish" axborot tizimi`],
  [`Integrallashgan ma'lumotlar banki`, `"IMB" axborot tizimi`],
  [`Elektron hujjat aylanish tizimi`, `"DOC.IIV.UZ"`, 'filetext'],
  [`Ошхона тизими`, `Ошхона тизими`],
  [`Ishonch tizimi`, `ishonch tizimi`],
  [`Raqamli telefon`, `Xodimlarning ichki va shaxsiy telefon raqamlari`],
  [`Mahkumlarni hisobini yuritish va nazorat qilish tizimi`, `"E-Mahkum" axborot tizimi`],
  [`"E-Med" axborot tizimi`, `"E-Med" axborot tizimi`],
  [`E - Moliya`, `Moliya va Moddiy texnika ta'minoti departamenti faoliyatni elektronlashtirish va ma'lumotlar bazalarini yagona platformasi`, '', 1],
  [`Nazorat-taftish tizimi`, `Yillik reja va vakolatnomaga asoslangan, nazorat-taftish jarayonlarini boshqaruvchi va aniqlangan kamchiliklar ijrosini nazorat qiluvchi tizim`],
].map(([n, d, i, open]) => ({ n, d, i: i || 'shapes', open: !!open }));
/* Faollik statistikasi (portalga kirishlar) */
const IIV_ACT = [{ n: 'Tashkiliy departament raqamli tizimi', v: 80, c: 'var(--primary)' }, { n: 'Ichki yagona platforma', v: 47, c: 'var(--success)' }];

PAGES.integration = {
  sections: [['ii-kpi', 'Umumiy holat'], ['ii-src', "E-Moliya manbalari"], ['ii-sys', 'IIV axborot tizimlari'], ['ii-stat', 'Faollik statistikasi']],
  sf: 'all', sq: '', req: new Set(),
  f: 'all', q: '', items: INT_SYS, grid: 'ii-src',
  match(s) { return this.f === 'all' || s.k === this.f; },
  text: s => s.n + ' ' + s.d + ' ' + s.m,
  meta: s => `<span class="ig-meta">${ic(s.k === 'cdc' ? 'zap' : s.k === 'api' ? 'share' : 'layers', 14)}<span>${s.m.replace(' (paket)', '')} · ${s.f.toLowerCase()}</span></span>`,
  render() {
    const total = sum(INT_SYS.map(r => r.q)), warn = INT_SYS.filter(r => r.st && r.st !== 'ok').length;
    const stat = (icon, l, v, c, note) => `<div class="card kpi"><div class="kpi-top"><span class="kpi-ic" style="color:var(--${c});background:var(--${c}-soft)">${ic(icon, 19)}</span><span class="kpi-l">${l}</span></div><div class="kpi-v">${v}</div><div class="sub-t">${note}</div></div>`;
    return `${pageHead('server', 'Ichki integratsiya', "E-Moliya modullari va ichki ma'lumot manbalarining SI serveriga ulanish holati", `<button class="btn" data-toast="Barcha ichki manbalar qayta sinxronlandi (demo)">${ic('refresh', 16)} Sinxronlash</button><button class="btn btn-p" data-go="integration/external">${ic('globe', 16)} Tashqi tizimlar</button>`)}
    <div class="grid g-kpi" id="ii-kpi">
      ${stat('db', 'Ulangan manbalar', INT_SYS.length + ' ta', 'primary', `${INT_SYS.length - warn} ta faol · ${warn} ta kechikishda`)}
      ${stat('activity', 'Bugungi yozuvlar', fmt0(total), 'success', '27.11.2026 · 17:02 holatiga')}
      ${stat('zap', 'CDC kechikishi', '2.1 s', 'cyan', "o'rtacha, real vaqt oqimlari")}
      ${stat('globe', 'Tashqi tizimlar', EXT_SYS.length + ' ta', 'purple', `${EXT_SYS.filter(s => s.t === 'gov').length} davlat · ${EXT_SYS.filter(s => s.t === 'priv').length} xususiy`)}
      ${stat('shapes', 'IIV axborot tizimlari', IIV_SYS.length + ' ta', 'orange', `${IIV_SYS.filter(s => s.open).length} ta ruxsat berilgan`)}
    </div>
    <div class="ig-sec"><h2>E-Moliya ma'lumot manbalari</h2><span class="sub-t">SI serveri faqat o'qish rejimida ulanadi</span></div>
    ${igBar(this, 'Manba nomi yoki tavsifini qidirish...', [['all', 'Barcha manbalar', 'grid'], ['cdc', 'CDC oqimi', 'zap'], ['api', 'API', 'share'], ['etl', 'ETL (paket)', 'layers']])}
    <div class="ig-grid" id="ii-src"></div>
    <div class="ig-sec" id="ii-sys"><h2>IIV ichki axborot tizimlari</h2><span class="sub-t">Ichki ishlar vazirligining yagona platformasi orqali ulanadigan tizimlar</span></div>
    <div class="ig-bar">
      <label class="ig-search">${ic('search', 18)}<input id="iiQ" type="search" placeholder="Tizim nomi yoki tavsifini qidirish..." value="${esc(this.sq)}" autocomplete="off" /></label>
      <div class="ig-seg" id="iiSeg">${[['all', 'Barchasi', 'grid'], ['open', 'Ruxsat berilgan', 'checkc'], ['lock', 'Ruxsat talab qilinadi', 'lock']].map(s => `<button data-f="${s[0]}" class="${this.sf === s[0] ? 'on' : ''}">${ic(s[2], 17)}<span>${s[1]}</span></button>`).join('')}</div>
    </div>
    <div class="ii-grid" id="iiGrid"></div>
    <div class="grid">${card('ii-stat', 'Faollik statistikasi', donut(IIV_ACT, { total: fmt0(sum(IIV_ACT.map(s => s.v))), label: 'Jami kirishlar', pct: true }))}</div>`;
  },
  mount() {
    igMount(this);
    this.drawSys();
    $('#iiQ').oninput = debounce(e => { this.sq = e.target.value.trim(); this.drawSys(); }, 120);
    $('#iiSeg').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; this.sf = b.dataset.f; $$('#iiSeg button').forEach(x => x.classList.toggle('on', x === b)); this.drawSys(); };
    const grid = $('#iiGrid');
    const act = e => { const c = e.target.closest('[data-sys]'); if (c) this.openSys(+c.dataset.sys); };
    grid.onclick = act;
    grid.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-sys]')) { e.preventDefault(); act(e); } };
  },
  drawSys() {
    const q = this.sq.toLowerCase();
    const list = IIV_SYS.map((s, i) => [s, i]).filter(([s]) => (this.sf === 'all' || (this.sf === 'open') === s.open) && (!q || (s.n + ' ' + s.d).toLowerCase().includes(q)));
    $('#iiGrid').innerHTML = list.length ? list.map(([s, i]) => {
      const req = this.req.has(i), st = s.open ? 'open' : req ? 'req' : 'lock';
      return `<article class="ii-card ${st}" data-sys="${i}" tabindex="0" aria-label="${esc(s.n)} — ${s.open ? 'ochish' : req ? "so'rov yuborilgan" : 'ruxsat olish'}">
        <span class="ii-ic">${ic(s.i, 20, 2)}</span>
        <b class="ii-name">${esc(s.n)}</b>
        <span class="ii-sub">${esc(s.d)}</span>
        ${req ? `<span class="badge b-mid ii-pend">So'rov yuborilgan</span>` : ''}
        <span class="ii-btn" title="${s.open ? 'Ochish' : req ? "So'rov ko'rib chiqilmoqda" : 'Ruxsat talab qilinadi'}">${ic(s.open ? 'arrowr' : req ? 'clock' : 'lock', 15, 2.2)}</span>
        ${st === 'lock' ? `<span class="ii-ask">Ruxsat olish ${ic('lock', 14, 2.2)}</span>` : ''}
      </article>`;
    }).join('') : igEmpty();
  },
  openSys(i) {
    const s = IIV_SYS[i];
    if (this.req.has(i)) return toast(`${s.n}: so'rov ko'rib chiqilmoqda`, 'clock');
    if (!s.open) {
      openModal(`${drHead('Ruxsat olish', 'So\'rov tizim egasiga va administratorga yuboriladi')}<div class="dr-b">
        <label class="form-r">Tizim<input value="${esc(s.n)}" disabled></label>
        <label class="form-r">Kerakli daraja<select><option>Faqat o'qish (integratsiya)</option><option>Foydalanuvchi</option></select></label>
        <label class="form-r">Asos<textarea placeholder="Nima uchun bu tizim ma'lumotlari kerak?"></textarea></label></div>
        <div class="dr-f" style="justify-content:flex-end"><button class="btn" data-close>Bekor qilish</button><button class="btn btn-p" id="iiSend" data-close data-toast="So'rov yuborildi: ${esc(s.n)}">${ic('send', 15)} Yuborish</button></div>`);
      $('#iiSend').onclick = () => { this.req.add(i); this.drawSys(); };
      return;
    }
    const self = s.n === 'E - Moliya';
    openDrawer(`${drHead(s.n, 'IIV ichki axborot tizimi', `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="badge b-low">Ruxsat berilgan</span>${self ? '<span class="tag">Joriy tizim</span>' : ''}</div>`)}
      <div class="dr-b">
        <div class="ig-dr-head"><span class="ii-ic" style="width:52px;height:52px;border-radius:14px">${ic(s.i, 24, 2)}</span><div><b>${esc(s.d)}</b><span class="sub-t">Ichki yagona platforma orqali</span></div></div>
        <div>
          <div class="kv"><span>Ulanish</span><b>Yagona integratsiya shlyuzi</b></div>
          <div class="kv"><span>Kirish huquqi</span><b>Faqat o'qish</b></div>
          <div class="kv"><span>Portal orqali kirishlar</span><b>${fmt0(self ? IIV_ACT[1].v : IIV_ACT[0].v)}</b></div>
        </div>
      </div>
      <div class="dr-f">${self ? `<button class="btn btn-p" data-go="dashboard">${ic('dash', 15)} Bosh sahifaga</button>` : `<button class="btn btn-p" data-toast="${esc(s.n)} ochilmoqda (demo)">${ic('ext', 15)} Tizimga o'tish</button>`}<button class="btn" data-close>${ic('x', 15)} Yopish</button></div>`);
  },
  open(s) {
    const st = IG_ST[s.st || 'ok'];
    openDrawer(`${drHead(s.n, 'Ichki integratsiya', `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="badge ${st[0]}">${st[1]}</span><span class="tag">${s.m}</span></div>`)}
      <div class="dr-b">
        <div class="ig-dr-head"><span class="ig-logo">${ic(s.i, 30, 1.7)}</span><div><b>${esc(s.d)}</b><span class="sub-t">E-Moliya ichki moduli · faqat o'qish</span></div></div>
        ${s.warn ? `<div class="note warn">${ic('alert', 16)}<div>${s.warn}</div></div>` : ''}
        <div>
          <div class="kv"><span>Ulanish usuli</span><b>${s.m}</b></div>
          <div class="kv"><span>Yangilanish</span><b>${s.f}</b></div>
          <div class="kv"><span>Kechikish</span><b>${s.lag}</b></div>
          <div class="kv"><span>So'nggi yuklash</span><b>${s.warn ? '26.11.2026 23:40' : '27.11.2026 17:0' + Math.round(hr(s.n, 3) * 2)}</b></div>
          <div class="kv"><span>Bugungi yozuvlar</span><b>${fmt0(s.q)}</b></div>
        </div>
        <div><div class="sec-t" style="margin-bottom:8px">Olinadigan ma'lumotlar</div><div style="display:flex;gap:6px;flex-wrap:wrap">${s.data.map(d => `<span class="tag">${d}</span>`).join('')}</div></div>
        <div><div class="sec-t" style="margin-bottom:4px">Yozuvlar · so'nggi 24 soat</div>${spark(igHours(s.n, s.q), s.warn ? 'var(--warning)' : 'var(--primary)')}</div>
      </div>
      <div class="dr-f"><button class="btn btn-p" data-toast="${esc(s.n)}: qayta sinxronlash boshlandi (demo)">${ic('refresh', 15)} Qayta sinxronlash</button><button class="btn" data-close>${ic('x', 15)} Yopish</button></div>`);
  },
};
