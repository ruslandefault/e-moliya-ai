'use strict';
/* =====================================================================
   Qonunchilik › AI norma nazorati
   SI har bir operatsiyani operatsiya sanasidagi amaldagi tahrir bo'yicha
   normativ talablarga solishtiradi va me'yor buzilishi ehtimolini aniqlaydi.
   Bu sahifada: real vaqt oqimi, normalar kesimi, nomuvofiqliklar reyestri,
   SI tahlili (dalil → norma → tafovut → xulosa), hududlar xaritasi va qoidalar.
   Barcha raqamlar va holatlar — demo. Norma matnlari qisqacha mazmun, rasmiy matn emas.
   ===================================================================== */
ICONS.bot = '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>';
ICONS.scan = '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>';
ICONS.gauge = '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>';

/* Qonunchilik menyusiga ichki sahifalar */
NAV.find(n => n.id === 'legal').pages = [['legal', 'Normativ baza', 'book'], ['legal/ai', 'AI norma nazorati', 'bot']];

/* Nazorat qoidalari: har biri bitta normaga bog'langan */
const LV_NORMS = [
  { id: 'XR-014', n: "Xaridni bo'lib yuborish", doc: "Davlat xaridlari to'g'risidagi Qonun", ed: '01.03.2026 tahriri', dir: 'Xaridlar', hits: 47, prec: 92, on: true, q: "Bir turdagi tovarlarni xarid usulini tanlash talablarini chetlab o'tish maqsadida qismlarga bo'lish taqiqlanadi." },
  { id: 'XR-022', n: "Manfaatlar to'qnashuvi", doc: "Davlat xaridlari to'g'risidagi Qonun", ed: '01.03.2026 tahriri', dir: 'Xaridlar', hits: 9, prec: 78, on: true, q: "Xarid ishtirokchisi bilan aloqador shaxslar xarid jarayonida qatnashmasligi kerak." },
  { id: 'XR-031', n: "Qabulsiz to'liq to'lov", doc: "Buxgalteriya hisobi to'g'risidagi Qonun", ed: '2024 tahriri', dir: 'Xaridlar', hits: 23, prec: 88, on: true, q: "Har bir xo'jalik operatsiyasi birlamchi hujjat (qabul dalolatnomasi, kirim) bilan rasmiylashtiriladi." },
  { id: 'IH-007', n: 'Buyruqsiz mukofot va ustama', doc: 'Budjet tashkilotlarida ish haqi hisoblash tartibi', ed: '15.11.2026 tahriri', dir: 'Ish haqi', hits: 61, prec: 90, on: true, eds: [['01.01.2025', '2025 tahriri'], ['15.11.2026', '15.11.2026 tahriri']], q: "Ustama va mukofotlar rahbar buyrug'i asosida, belgilangan chegaralar doirasida to'lanadi." },
  { id: 'IH-012', n: "Bo'shagan xodimga hisoblash", doc: 'Mehnat kodeksi', ed: '2025 tahriri', dir: 'Ish haqi', hits: 18, prec: 97, on: true, q: "Mehnat shartnomasi bekor qilingan kundan keyin ish haqi hisoblanmaydi; yakuniy hisob-kitob bo'shatish kuni qilinadi." },
  { id: 'BJ-004', n: 'Smeta va limitdan ortiq xarajat', doc: 'Budjet kodeksi', ed: "2026 yil o'zgartirishlari", dir: 'Budjet', hits: 34, prec: 95, on: true, q: "Xarajatlar tasdiqlangan smeta va ajratilgan limitlar doirasida amalga oshiriladi." },
  { id: 'BJ-011', n: "Bekor qilingan tartib bo'yicha sarf", doc: "Budjetdan tashqari mablag'larni sarflash tartibi", ed: '31.12.2025 dan bekor', dir: 'Budjet', hits: 7, prec: 99, on: true, q: "Hujjat 31.12.2025 dan kuchini yo'qotgan; undan keyingi operatsiyalarga qo'llanmaydi." },
  { id: 'BX-003', n: 'Yopilgan davrga tuzatish', doc: "Buxgalteriya hisobi to'g'risidagi Qonun", ed: '2024 tahriri', dir: 'Buxgalteriya', hits: 12, prec: 84, on: true, q: "Yopilgan hisobot davriga tuzatish faqat asoslovchi hujjat bilan, belgilangan tartibda kiritiladi." },
  { id: 'XS-002', n: "Safar me'yoridan ortiq to'lov", doc: 'Xizmat safari xarajatlarini qoplash tartibi', ed: '2026 tahriri', dir: 'Xizmat safari', hits: 15, prec: 89, on: false, q: "Kunlik va yashash xarajatlari belgilangan me'yorlar doirasida qoplanadi." },
];
const lvNorm = id => LV_NORMS.find(n => n.id === id);
/* Operatsiya sanasida amalda bo'lgan tahrir (sana: dd.mm.yyyy) */
const lvDay = d => d.split('.').reverse().join('');
const lvEd = (n, date) => { if (!n.eds) return n.ed; let e = n.eds[0][1]; n.eds.forEach(([from, t]) => { if (lvDay(date) >= lvDay(from)) e = t; }); return e; };
const LV_DIRS = ['Xaridlar', 'Ish haqi', 'Budjet', 'Buxgalteriya', 'Xizmat safari'];
const LV_DIR_UI = { 'Xaridlar': ['cart', 'orange'], 'Ish haqi': ['users', 'purple'], 'Budjet': ['wallet', 'primary'], 'Buxgalteriya': ['book', 'cyan'], 'Xizmat safari': ['pin', 'pink'] };

/* Nomuvofiqliklar: [id, qoida, nomi, tashkilot, hudud id, summa mln, sana, xavf, SI ishonchi %, maqom, operatsiyalar soni, fakt, tafovut] */
const LV = [
  ['NZ-2026-1184', 'IH-012', "Ishdan bo'shagan xodimga 2 oy ish haqi hisoblangan", '3-son quyi tashkilot', 'far', 21.6, '31.08.2026', 'crit', 97, 'Reviziyada', 4, "Xodim 15.06.2026 da bo'shatilgan (buyruq № 41-k), iyul–avgust uchun ish haqi hisoblangan va to'langan.", "Shartnoma bekor qilingandan keyin 2 oy davomida hisob davom etgan."],
  ['NZ-2026-1179', 'XR-014', "9 kunda 12 ta bir turdagi xarid, har biri chegaradan 2–6% past", "Ta'minot bo'limi", 'far', 1148.0, '02.05.2026', 'high', 92, 'Yuristda', 12, "Ofis jihozlari 12 ta alohida shartnoma bilan xarid qilingan; jami summa tanlov chegarasidan 3.4 baravar yuqori.", "Xarid usuli tanlovdan to'g'ridan-to'g'ri xaridga tushirilgan."],
  ['NZ-2026-1176', 'IH-007', '27 nafar xodimga buyruqsiz mukofot', '3-son quyi tashkilot', 'tsv', 186.4, '14.06.2026', 'crit', 94, 'Reviziyada', 27, "Iyun vedomostida 27 nafar xodimga mukofot hisoblangan; mukofot buyrug'i tizimda yo'q.", "Mukofot uchun asos (buyruq) mavjud emas, chegara ham 18% oshgan."],
  ['NZ-2026-1171', 'XR-031', "100% to'lov, 60 kundan beri qabul dalolatnomasi yo'q", 'Hududiy boshqarma', 'sam', 412.7, '27.08.2026', 'high', 88, 'Yangi', 1, "SH-2026/417 bo'yicha to'liq to'lov o'tkazilgan; TMZ kirimi va qabul dalolatnomasi qayd etilmagan.", "Operatsiya birlamchi hujjat bilan tasdiqlanmagan."],
  ['NZ-2026-1166', 'BJ-004', 'Tovar-moddiy zaxiralar moddasi bo\'yicha limitdan 4% ortiq xarajat', "Xo'jalik boshqarmasi", 'qas', 44.8, '18.10.2026', 'mid', 95, 'Yangi', 6, "Modda bo'yicha yillik limit 1 120.0 mln, kassa xarajati 1 164.8 mln.", "Limitdan 44.8 mln so'm ortiq sarflangan; smetaga o'zgartirish kiritilmagan."],
  ['NZ-2026-1162', 'BJ-011', "Bekor qilingan tartib asosida budjetdan tashqari mablag' sarfi", "O'quv markazi", 'tsh', 63.2, '12.02.2026', 'high', 99, 'Yuristda', 3, "To'lov asosida 31.12.2025 dan kuchini yo'qotgan idoraviy hujjat ko'rsatilgan.", "Operatsiya sanasida bu hujjat amalda bo'lmagan."],
  ['NZ-2026-1158', 'XR-022', "G'olib yetkazib beruvchi va komissiya a'zosi umumiy telefon raqamiga ega", '1-son quyi tashkilot', 'tsv', 2356.0, '11.04.2026', 'high', 78, 'Yuristda', 9, "9 ta tanlovdan 7 tasida bir xil kontaktli ishtirokchi g'olib bo'lgan.", "Aloqadorlik ehtimoli bor — davlat reyestri bilan tasdiqlanmagan."],
  ['NZ-2026-1153', 'BX-003', 'III chorak yopilgandan keyin 6-memorial orderga tuzatish', 'Hududiy boshqarma', 'bux', 38.9, '30.09.2026', 'mid', 84, 'Bartaraf etildi', 2, "Tuzatish yozuvi 14.10.2026 da yopilgan davrga kiritilgan.", "Asoslovchi hujjat keyinroq ilova qilingan."],
  ['NZ-2026-1149', 'IH-007', "Ustama ulushi chegaradan 9 foiz punkt yuqori", '3-son quyi tashkilot', 'far', 74.2, '30.07.2026', 'mid', 86, 'Yangi', 14, "14 nafar xodimga ustama 59% (chegara 50%).", "Chegaradan ortiq qism uchun asos ko'rsatilmagan."],
  ['NZ-2026-1144', 'XS-002', "Xizmat safari kunlik xarajati me'yordan 2 baravar ortiq", 'Tibbiyot muassasasi', 'qqr', 6.8, '22.09.2026', 'low', 89, 'Bartaraf etildi', 5, "5 ta safar bo'yicha kunlik xarajat me'yordan 2.1 baravar yuqori qoplangan.", "Ortiqcha qism qaytarildi (to'lov topshiriqnomasi № 2281)."],
  ['NZ-2026-1139', 'XR-014', 'Kartrij xaridi 4 ta shartnomaga bo\'lingan', "Xo'jalik boshqarmasi", 'nam', 96.4, '05.09.2026', 'mid', 81, 'Rad etildi', 4, "Kartrijlar 4 ta shartnoma bilan 3 hafta ichida xarid qilingan.", "Revizor xulosasi: xaridlar turli moliyalashtirish manbalaridan — buzilish emas."],
  ['NZ-2026-1131', 'BJ-004', "Kommunal xizmatlar limiti 98% o'zlashtirilgan, yangi shartnoma tuzilgan", 'Tibbiyot muassasasi', 'qas', 28.1, '03.11.2026', 'low', 72, 'Yangi', 1, "Limit qoldig'i 1.9 mln bo'lgan holda 28.1 mln so'mlik shartnoma ro'yxatdan o'tkazilgan.", "Shartnoma summasi limit qoldig'idan oshadi."],
  ['NZ-2026-1127', 'IH-012', "Vakant lavozim bo'yicha 5 oy ish haqi hisoblangan", "Xo'jalik boshqarmasi", 'qas', 74.2, '30.07.2026', 'crit', 91, 'Reviziyada', 10, "Shtat jadvalida vakant 2 ta lavozim bo'yicha mart–iyul oylarida hisoblash bo'lgan.", "Lavozimga tayinlash buyrug'i yo'q."],
  ['NZ-2026-1120', 'XR-031', 'Ombor kirimisiz yoqilg\'i xaridi', 'Hududiy boshqarma', 'and', 17.3, '14.10.2026', 'low', 76, 'Yangi', 2, "Yoqilg'i uchun to'lov bor, yo'l varaqalari va kirim hujjati yo'q.", "Sarflanganlik hujjat bilan tasdiqlanmagan."],
].map(r => ({ id: r[0], rule: r[1], t: r[2], org: r[3], reg: r[4], sum: r[5], date: r[6], sev: r[7], conf: r[8], st: r[9], ops: r[10], fact: r[11], gap: r[12] }));
const LV_ST = { 'Yangi': 'b-info', 'Yuristda': 'b-purple', 'Reviziyada': 'b-mid', 'Bartaraf etildi': 'b-low', 'Rad etildi': 'b-muted' };
const lvReg = id => REGIONS.find(r => r.id === id);

/* Real vaqt oqimi uchun namunalar */
const LV_FEED_OPS = [
  ['IH', "Ish haqi vedomosti", 'IH-007'], ['XR', 'Xarid shartnomasi', 'XR-014'], ['BG', "To'lov topshiriqnomasi", 'XR-031'],
  ['BJ', 'Smeta xarajati', 'BJ-004'], ['MO', 'Memorial order', 'BX-003'], ['XS', 'Xizmat safari avansi', 'XS-002'], ['KD', 'Kadrlar buyrug\'i', 'IH-012'],
];

PAGES['legal/ai'] = {
  sections: [['la-kpi', "Asosiy ko'rsatkichlar"], ['la-live', 'Real vaqt nazorati'], ['la-norm', 'Normalar kesimida'], ['la-reg', 'Nomuvofiqliklar reyestri'], ['la-heat', "Hududlar × yo'nalishlar"], ['la-rules', 'Nazorat qoidalari']],
  sev: 'all', dir: '', st: '', rule: '', reg: '', q: '', checked: 1248306, paused: false,
  render() {
    const tile = (l, v, u, icon, g, delta, seed, id = '') => `<div class="cmp-tile" style="background:linear-gradient(135deg, ${g[0]}, ${g[1]})">
      <div class="cmp-tile-top"><span class="cmp-tile-ic">${ic(icon, 20, 2)}</span>${delta ? `<span class="cmp-delta">${delta}</span>` : ''}</div>
      <div class="cmp-tile-v"><b ${id ? `id="${id}"` : ''}>${v}<small>${u}</small></b><span title="${esc(l)}">${l}</span></div>${cmpWave(seed)}</div>`;
    const G = CMP_GRAD;
    return `${pageHead('bot', 'AI norma nazorati', "SI har bir operatsiyani operatsiya sanasidagi amaldagi tahrir bo'yicha normativ talablarga solishtiradi va me'yor buzilishi ehtimolini aniqlaydi", `<button class="btn" data-go="legal">${ic('book', 16)} Normativ baza</button><button class="btn btn-p" id="laScanBtn">${ic('scan', 16)} Qayta tekshirish</button>`)}
    ${filters()}
    <div class="la-scan" id="laScan" hidden></div>
    <div class="cmp-tiles" id="la-kpi">
      ${tile('Tekshirilgan operatsiyalar', fmt0(this.checked), '', 'scan', G[0], `${ic('activity', 12, 2.6)} real vaqt`, 'la1', 'laChecked')}
      ${tile("Me'yor buzilishi ehtimoli", '226', 'ta', 'scale', G[4], `${ic('tup', 12, 2.6)}+9.8%`, 'la2')}
      ${tile('Kritik va yuqori', '58', 'ta', 'alert', ['#ef4444', '#c81e3a'], `${ic('tdown', 12, 2.6)}−12%`, 'la3')}
      ${tile("Ehtimoliy moliyaviy ta'sir", '6.42', 'mlrd', 'coins', G[2], '', 'la4')}
      ${tile('SI xulosalari tasdiqlangan', '91.4', '%', 'checkc', G[1], `${ic('tup', 12, 2.6)}+2.3 p.p.`, 'la5')}
      ${tile("O'rtacha aniqlash vaqti", '2.1', 's', 'zap', G[3], '', 'la6')}
    </div>
    <div class="grid la-top">
      ${card('la-live', `<span class="card-ic green">${ic('activity', 18, 2.2)}</span>Real vaqt nazorati <small>CDC oqimi · har bir yangi operatsiya</small>`, `<div class="la-feed" id="laFeed"></div>`, `<span class="la-live-st" id="laLiveSt"><i class="live"></i> Faol</span><button class="btn btn-sm" id="laPause">${ic('pause', 13)} To'xtatish</button>`, 'cs-fit')}
      ${card('la-norm', `<span class="card-ic">${ic('book', 18, 2.2)}</span>Normalar kesimida <small>2026 yan–noy</small>`, `<div class="tbl-w" id="laNorms"></div>`, `<span class="sub-t">Qatorni bosing — reyestr shu norma bo'yicha filtrlanadi</span>`)}
    </div>
    <section class="card" id="la-reg" style="margin-top:14px">
      <div class="card-h"><h3><span class="card-ic orange">${ic('listcheck', 18, 2.2)}</span>Nomuvofiqliklar reyestri <small id="laCnt"></small></h3>
        <div class="r"><button class="btn btn-sm" data-toast="Reyestr Excel ko'rinishida tayyorlandi (demo)">${ic('download', 13)} Excel</button></div></div>
      <div class="la-tools">
        <div class="search-in la-search">${ic('search', 15)}<input id="laQ" placeholder="ID, tashkilot yoki holat bo'yicha qidirish"></div>
        <div class="filter-chips" id="laSev">${[['all', 'Barchasi'], ['crit', 'Kritik'], ['high', 'Yuqori'], ['mid', "O'rta"], ['low', 'Past']].map(([k, t]) => `<button class="fchip ${k === this.sev ? 'on' : ''}" data-sev="${k}">${t}</button>`).join('')}</div>
        <label class="fsel"><span class="fl">Yo'nalish</span><select id="laDir"><option value="">Barchasi</option>${LV_DIRS.map(d => `<option ${d === this.dir ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
        <label class="fsel"><span class="fl">Maqom</span><select id="laSt"><option value="">Barchasi</option>${Object.keys(LV_ST).map(s => `<option ${s === this.st ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
        <span class="la-rule-f" id="laRuleF"></span>
      </div>
      <div class="tbl-w" id="laTbl"></div>
    </section>
    <div class="grid la-bot">
      ${card('la-heat', `<span class="card-ic purple">${ic('grid', 18, 2.2)}</span>Hududlar × yo'nalishlar <small>aniqlangan holatlar soni</small>`, `<div id="laHeat"></div>`)}
      ${card('la-rules', `<span class="card-ic">${ic('shield', 18, 2.2)}</span>Nazorat qoidalari <small>${LV_NORMS.length} ta qoida</small>`, `<div id="laRules"></div><div class="note info" style="margin-top:10px">${ic('info', 16)}<div>Qoida o'chirilsa, yangi operatsiyalar shu norma bo'yicha tekshirilmaydi. Qonunchilik o'zgarganda qoida yangi tahrirga avtomatik moslanadi va yurist tasdig'iga yuboriladi.</div></div>`, `<button class="btn btn-sm" data-toast="Yangi nazorat qoidasi: norma tanlash oynasi (demo)">${ic('plus', 13)} Qoida qo'shish</button>`)}
    </div>`;
  },
  mount() {
    this.norms(); this.table(); this.heat(); this.rules();
    this.feedInit();
    $('#laSev').onclick = e => { const b = e.target.closest('[data-sev]'); if (!b) return; this.sev = b.dataset.sev; $$('#laSev .fchip').forEach(x => x.classList.toggle('on', x === b)); this.table(); };
    $('#laDir').onchange = e => { e.stopPropagation(); this.dir = e.target.value; this.table(); };
    $('#laSt').onchange = e => { e.stopPropagation(); this.st = e.target.value; this.table(); };
    $('#laQ').oninput = debounce(e => { this.q = e.target.value.trim().toLowerCase(); this.table(); }, 150);
    $('#laPause').onclick = () => {
      this.paused = !this.paused;
      $('#laPause').innerHTML = this.paused ? `${ic('play', 13)} Davom ettirish` : `${ic('pause', 13)} To'xtatish`;
      $('#laLiveSt').innerHTML = this.paused ? `<i class="live off"></i> To'xtatilgan` : '<i class="live"></i> Faol';
    };
    $('#laScanBtn').onclick = () => this.scanModal();
  },
  onRegion(id) { this.reg = id; this.table(); scrollToEl($('#la-reg')); toast(id ? `Reyestr: ${lvReg(id).n}` : 'Reyestr: Respublika', 'filter'); },
  /* Normalar kesimi */
  norms() {
    const mx = Math.max(...LV_NORMS.map(n => n.hits));
    $('#laNorms').innerHTML = `<table class="tbl cmp2 an-tbl"><thead><tr><th>Norma (qoida)</th><th style="width:36%">Holatlar</th><th class="num" title="SI xulosalarining revizor tasdiqlagan ulushi">Aniqlik</th></tr></thead><tbody>
      ${LV_NORMS.slice().sort((a, b) => b.hits - a.hits).map(n => { const [icn, col] = LV_DIR_UI[n.dir];
        return `<tr class="click ${this.rule === n.id ? 'la-on' : ''}" data-rule="${n.id}"><td class="cmp-m"><div class="an-m"><span class="cmp-m-ic" style="color:var(--${col});background:var(--${col}-soft)">${ic(icn, 15, 2)}</span><div><span class="t-main">${n.n}</span><div class="t-sub" title="${esc(n.doc)}"><span class="mono">${n.id}</span> · ${n.dir}</div></div></div></td>
          <td><div class="cmp-cell"><span class="cmp-bar"><i style="width:${Math.max(6, n.hits / mx * 100)}%;background:var(--${col})"></i></span><b>${n.hits}</b></div></td>
          <td class="num"><b class="${n.prec >= 90 ? 'up' : n.prec < 80 ? 'down' : ''}">${n.prec}%</b></td></tr>`; }).join('')}
      </tbody></table>`;
    $$('#laNorms [data-rule]').forEach(tr => tr.onclick = () => { this.rule = this.rule === tr.dataset.rule ? '' : tr.dataset.rule; this.norms(); this.table(); if (this.rule) scrollToEl($('#la-reg')); });
  },
  /* Reyestr */
  rows() {
    return LV.filter(v => (this.sev === 'all' || v.sev === this.sev) && (!this.dir || lvNorm(v.rule).dir === this.dir) && (!this.st || v.st === this.st) && (!this.rule || v.rule === this.rule) && (!this.reg || v.reg === this.reg)
      && (!this.q || [v.id, v.t, v.org, lvReg(v.reg).n, v.rule, lvNorm(v.rule).n].join(' ').toLowerCase().includes(this.q)));
  },
  table() {
    const rows = this.rows(), sevOrd = { crit: 0, high: 1, mid: 2, low: 3 };
    rows.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || sevOrd[a.sev] - sevOrd[b.sev] || b.conf - a.conf);
    $('#laCnt').textContent = `${rows.length} / ${LV.length} ta namuna`;
    const rn = lvNorm(this.rule);
    $('#laRuleF').innerHTML = rn ? `<button class="fchip on" id="laRuleX" title="Norma filtrini olib tashlash">${rn.id} · ${rn.n} ${ic('x', 12, 2.6)}</button>` : '';
    if (rn) $('#laRuleX').onclick = () => { this.rule = ''; this.norms(); this.table(); };
    if (!rows.length) { $('#laTbl').innerHTML = `<div class="rc-empty">${ic('search', 20)}<b>Bu filtr bo'yicha holat topilmadi</b><span>Filtrlarni o'zgartiring yoki qidiruvni tozalang.</span></div>`; return; }
    $('#laTbl').innerHTML = `<table class="tbl cmp2 an-tbl la-tbl"><thead><tr><th>Holat</th><th>Buzilgan norma</th><th>Xavf</th><th class="num">Summa, mln</th><th style="width:15%">SI ishonchi</th><th>Maqom</th></tr></thead><tbody>
      ${rows.map(v => { const n = lvNorm(v.rule), [icn, col] = LV_DIR_UI[n.dir], cc = v.conf >= 90 ? 'danger' : v.conf >= 80 ? 'orange' : 'warning';
        return `<tr class="click ${v.st === 'Rad etildi' ? 'la-rej' : ''} ${v.isNew ? 'la-new' : ''}" data-lv="${v.id}">
          <td class="cmp-m"><div class="an-m"><span class="cmp-m-ic" style="color:var(--${col});background:var(--${col}-soft)">${ic(icn, 15, 2)}</span><div><span class="t-main">${v.t}</span><div class="t-sub"><span class="mono">${v.id}</span> · ${v.org}, ${shortReg(lvReg(v.reg).n)} · ${v.date}</div></div></div></td>
          <td><div class="la-norm-c"><b>${n.n}</b><span class="t-sub"><span class="mono">${n.id}</span> · ${lvEd(n, v.date)}</span></div></td>
          <td>${riskBadge(v.sev)}</td>
          <td class="num">${fmt(v.sum)}</td>
          <td class="${v.conf >= 90 ? 'dv-d' : ''}"><div class="cmp-cell"><span class="cmp-bar"><i style="width:${v.conf}%;background:var(--${cc})"></i></span><b>${v.conf}%</b></div></td>
          <td>${v.isNew ? '<span class="badge b-crit nodot">Yangi aniqlandi</span>' : `<span class="badge ${LV_ST[v.st]}">${v.st}</span>`}</td></tr>`; }).join('')}
      </tbody></table>`;
    $$('#laTbl [data-lv]').forEach(tr => tr.onclick = () => this.open(LV.find(v => v.id === tr.dataset.lv)));
  },
  /* SI tahlili: dalil → qo'llanadigan tahrir → norma talabi → tafovut → muqobil izohlar → xulosa */
  open(v) {
    const n = lvNorm(v.rule), r = lvReg(v.reg), cc = v.conf >= 90 ? 'danger' : v.conf >= 80 ? 'orange' : 'warning';
    const step = (i, t, body, cls = 'ok-c', icn = 'checkc') => `<div class="la-step"><span class="la-step-n ${cls}">${ic(icn, 15, 2.2)}</span><div><b>${i}. ${t}</b><div class="la-step-b">${body}</div></div></div>`;
    openDrawer(`${drHead(v.t, `${v.id} · ${n.id} · ${n.dir}`, `<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${riskBadge(v.sev)}<span class="badge ${LV_ST[v.st]}">${v.st}</span><span class="tag">${n.doc}</span></div>`)}
      <div class="dr-b">
        <div class="la-conf"><div class="la-conf-h"><span>${ic('gauge', 16, 2.2)} Me'yor buzilishi ehtimoli (SI bahosi)</span><b style="color:var(--${cc})">${v.conf}%</b></div><div class="pb"><i style="width:${v.conf}%;background:var(--${cc})"></i></div>
          <span class="sub-t">Shu qoida bo'yicha SI xulosalarining ${n.prec}% i revizorlar tomonidan tasdiqlangan</span></div>
        <div class="note warn">${ic('shield', 16)}<div>Bu <b>ehtimoliy nomuvofiqlik</b>, qonunbuzilish deb tasdiqlanmagan. Yakuniy huquqiy xulosani yurist yoki mas'ul revizor beradi.</div></div>
        <div><div class="sec-t" style="margin-bottom:8px">${ic('bot', 14)} SI tahlili</div>
          ${step(1, 'Fakt aniqlandi', `${v.fact}<div class="sub-t" style="margin-top:3px">${v.ops} ta operatsiya · ${v.date} · ${v.org}, ${r.n}</div>`)}
          ${step(2, "Qo'llanadigan tahrir tanlandi", `Operatsiya sanasi <b>${v.date}</b> → <b>${n.doc}</b>, ${lvEd(n, v.date)}.${n.eds ? ` <span class="sub-t">(joriy tahrir: ${n.ed} — bu operatsiyaga qo'llanmaydi)</span>` : ''}`)}
          ${step(3, 'Norma talabi', `<div class="cite" style="margin-top:4px"><b>${ic('book', 14)} ${n.doc}</b><span>${n.n} · <span class="badge b-info nodot">${lvEd(n, v.date)}</span></span><q>${n.q}</q><span class="sub-t">Qisqacha mazmun — rasmiy matn Normativ bazada</span></div>`)}
          ${step(4, 'Tafovut', v.gap, 'bad-c', 'xc')}
          ${step(5, 'Muqobil izohlar tekshirildi', ["Qonuniy asos (buyruq, qaror) bor-yo'qligi", 'Boshqa moliyalashtirish manbai', 'Texnik takrorlanish yoki bekor qilingan yozuv'].map(x => `<div class="rule">${ic('checkc', 13)}<span>${x} — tasdiqlanmadi</span></div>`).join(''), 'warn-c', 'help')}
          ${step(6, 'Xulosa', `Me'yor buzilishi ehtimoli <b style="color:var(--${cc})">${v.conf}%</b>. Ehtimoliy moliyaviy ta'sir: <b>${fmt(v.sum)} mln so'm</b>.`, v.conf >= 90 ? 'bad-c' : 'warn-c', 'scale')}
        </div>
        <div><div class="sec-t" style="margin-bottom:6px">${ic('db', 14)} Tekshirilgan manbalar</div>${['Hujjatlar › birlamchi hujjat va buyruqlar', "Bank va g'azna to'lovlari", 'Audit jurnali: yaratish va tasdiqlash izlari', 'Normativ baza: ' + lvEd(n, v.date)].map(d => `<div class="rule">${ic('file', 14)}<span>${d}</span></div>`).join('')}</div>
      </div>
      <div class="dr-f"><button class="btn btn-p" data-lva="Reviziyada">${ic('clip', 15)} Reviziyaga yuborish</button><button class="btn" data-lva="Yuristda">${ic('scale', 15)} Yuristga yuborish</button><button class="btn" data-lva="Rad etildi" title="SI xulosasi noto'g'ri — qoida aniqligini oshirish uchun ishlatiladi">${ic('thumbdown', 15)} Asossiz</button><button class="btn" id="laAsk">${ic('sparkles', 15)} AI'dan so'rash</button></div>`);
    $$('#drawer [data-lva]').forEach(b => b.onclick = () => {
      v.st = b.dataset.lva; v.isNew = false; closeDrawer(); this.table();
      toast({ 'Reviziyada': `${v.id} reviziyaga yuborildi`, 'Yuristda': `${v.id} yuristga yuborildi`, 'Rad etildi': `${v.id} asossiz deb belgilandi — SI qoidasi aniqligi qayta hisoblanadi` }[v.st], 'check');
    });
    $('#laAsk').onclick = () => { openAssistant(); setTimeout(() => { const b = $('#miniMsgs'); if (b) ask(`${n.n} qaysi normaga zid?`, b, { mini: true }); }, 350); };
  },
  heat() {
    const base = { 'Xaridlar': 9, 'Ish haqi': 8, 'Budjet': 6, 'Buxgalteriya': 4, 'Xizmat safari': 2 };
    const rows = LV_DIRS.map((d, i) => ({ n: d, v: REGIONS.map(r => Math.max(1, Math.min(25, Math.round(base[d] * (.5 + r.risk / 70) + (hr(d + r.id) - .5) * 6 + (i === 0 && r.risk > 60 ? 5 : 0))))) }));
    $('#laHeat').innerHTML = heatmap(rows, REGIONS.map(r => r.s), { lw: 110 });
  },
  rules() {
    $('#laRules').innerHTML = LV_NORMS.map((n, i) => { const [icn, col] = LV_DIR_UI[n.dir];
      return `<div class="la-rule ${n.on ? '' : 'off'}"><span class="cmp-m-ic" style="color:var(--${col});background:var(--${col}-soft)">${ic(icn, 15, 2)}</span>
        <div class="la-rule-t"><b>${n.n}</b><span class="t-sub"><span class="mono">${n.id}</span> · ${n.ed} · ${n.hits} ta holat · aniqlik ${n.prec}%</span></div>
        <button class="sw ${n.on ? 'on' : ''}" data-ri="${i}" role="switch" aria-checked="${n.on}" title="${n.on ? "O'chirish" : 'Yoqish'}"></button></div>`; }).join('');
    $$('#laRules [data-ri]').forEach(b => b.onclick = () => { const n = LV_NORMS[+b.dataset.ri]; n.on = !n.on; this.rules(); toast(`${n.id} · ${n.n}: ${n.on ? 'qoida yoqildi' : "qoida o'chirildi"}`, 'shield'); });
  },
  /* Real vaqt oqimi */
  feedInit() {
    const box = $('#laFeed');
    box.innerHTML = Array.from({ length: 7 }, (_, i) => this.feedItem(i, false)).join('');
    state.timers.push(setInterval(() => {
      if (this.paused || !box.isConnected) return;
      box.insertAdjacentHTML('afterbegin', this.feedItem(Date.now(), true));
      $$('.la-fi', box).slice(9).forEach(x => x.remove());
      this.checked += 37 + Math.floor(Math.random() * 60);
      const c = $('#laChecked'); if (c) c.innerHTML = fmt0(this.checked);
    }, 2600));
  },
  feedItem(seed, fresh) {
    const k = hr('f' + seed), o = LV_FEED_OPS[Math.floor(k * LV_FEED_OPS.length)], r = REGIONS[Math.floor(hr('r' + seed) * REGIONS.length)], n = lvNorm(o[2]);
    const res = k > .86 ? ['bad', 'Ehtimoliy buzilish', 'b-crit'] : k > .74 ? ['warn', 'Tekshirilmoqda', 'b-mid'] : ['ok', 'Muvofiq', 'b-low'];
    const d = new Date(Date.now() - (fresh ? 0 : (seed + 1) * 2600)), tm = d.toTimeString().slice(0, 8);
    const num = `${o[0]}-11/2026-${String(1000 + Math.floor(hr('n' + seed) * 8999))}`;
    return `<div class="la-fi ${res[0]} ${fresh ? 'new' : ''}"><span class="la-fi-bar"></span><div class="la-fi-b"><div class="la-fi-t">${o[1]} <span class="mono">${num}</span></div><div class="la-fi-m"><span>${shortReg(r.n)}</span><span>${n.id} · ${n.n}</span><span>${tm}</span></div></div><span class="badge ${res[2]}">${res[1]}</span></div>`;
  },
  /* Qayta tekshirish: parametrlar → bosqichma-bosqich jarayon → yangi topilmalar reyestrga qo'shiladi */
  scanModal() {
    openModal(`${drHead('Qayta tekshirish', "SI tanlangan davr operatsiyalarini amaldagi normalar bo'yicha qayta tekshiradi")}
      <div class="dr-b">
        <label class="form-r">Davr<select id="laScanP"><option>Oxirgi 30 kun</option><option>2026 yan–noy</option><option>IV chorak 2026</option></select></label>
        <div class="form-r">Yo'nalishlar<div class="checks">${LV_DIRS.map(d => `<label><input type="checkbox" checked>${d}</label>`).join('')}</div></div>
        <div class="note info">${ic('info', 16)}<div>Har bir operatsiya <b>o'z sanasidagi</b> amaldagi tahrir bo'yicha tekshiriladi. 15.11.2026 dagi ish haqi tartibi o'zgarishi undan keyingi operatsiyalarga qo'llanadi.</div></div>
      </div>
      <div class="dr-f" style="justify-content:flex-end"><button class="btn" data-close>Bekor qilish</button><button class="btn btn-p" id="laScanGo">${ic('scan', 15)} Boshlash</button></div>`);
    $('#laScanGo').onclick = () => { const p = $('#laScanP').value; closeModal(); this.scan(p); };
  },
  scan(period) {
    if (this.scanning) return;
    this.scanning = true;
    const el = $('#laScan'), steps = ["Operatsiyalar yuklanmoqda (faqat o'qish)", "Har bir operatsiya uchun amaldagi tahrir tanlanmoqda", `${LV_NORMS.filter(n => n.on).length} ta qoida bo'yicha tekshiruv`, 'Muqobil izohlar tekshirilmoqda', 'Natijalar saralanmoqda'];
    let p = 0;
    el.hidden = false; $('#laScanBtn').disabled = true;
    const draw = () => {
      const si = Math.min(steps.length - 1, Math.floor(p / (100 / steps.length)));
      el.innerHTML = `<div class="la-scan-h"><span class="spin"></span><b>Qayta tekshirish · ${period}</b><span class="sub-t">${fmt0(Math.round(p * 1843))} operatsiya tekshirildi</span><b class="la-scan-p">${Math.round(p)}%</b></div>
        <div class="pb"><i style="width:${p}%"></i></div>
        <div class="la-scan-s">${steps.map((s, i) => `<span class="${i < si ? 'done' : i === si ? 'run' : ''}">${i < si ? ic('check', 12, 2.8) : ''}${s}</span>`).join('')}</div>`;
    };
    draw();
    const t = setInterval(() => {
      if (!el.isConnected) { clearInterval(t); this.scanning = false; return; }
      p = Math.min(100, p + 4 + Math.random() * 5); draw();
      if (p < 100) return;
      clearInterval(t); this.scanning = false; $('#laScanBtn').disabled = false;
      this.scans = (this.scans || 0) + 1;
      const add = this.scans > 1 ? [] : [
        { id: 'NZ-2026-' + (1190 + LV.length), rule: 'IH-007', t: "15.11.2026 dan keyin eski stavka bo'yicha ustama hisoblangan", org: 'Hududiy boshqarma', reg: 'jiz', sum: 12.4, date: '20.11.2026', sev: 'high', conf: 93, st: 'Yangi', ops: 38, fact: "Noyabr vedomostida 38 nafar xodimga ustama avvalgi (bekor qilingan) stavka bo'yicha hisoblangan.", gap: "Operatsiya sanasida yangi tahrir amalda — stavka 15.11.2026 dan o'zgargan.", isNew: true },
        { id: 'NZ-2026-' + (1191 + LV.length), rule: 'XR-014', t: "Ofis mebeli xaridi 3 ta shartnomaga bo'lingan", org: "Ta'minot bo'limi", reg: 'sur', sum: 214.0, date: '24.11.2026', sev: 'mid', conf: 84, st: 'Yangi', ops: 3, fact: '6 kun ichida bir turdagi mebel uchun 3 ta shartnoma tuzilgan.', gap: "Jami summa tanlov chegarasidan yuqori; har bir shartnoma chegaradan past.", isNew: true },
      ];
      LV.unshift(...add);
      el.innerHTML = `<div class="la-scan-h done">${ic('checkc', 18, 2.2)}<b>Tekshiruv yakunlandi · ${period}</b><span class="sub-t">184 300 operatsiya · ${LV_NORMS.filter(n => n.on).length} ta qoida</span><b class="la-scan-p" style="color:var(--${add.length ? 'danger' : 'success'})">${add.length ? `+${add.length} yangi holat` : 'Yangi holat topilmadi'}</b><button class="aich-x" id="laScanX" title="Yopish">${ic('x', 14, 2.2)}</button></div>`;
      $('#laScanX').onclick = () => { el.hidden = true; };
      this.sev = 'all'; this.st = ''; this.rule = ''; this.q = ''; $('#laQ').value = ''; $('#laSt').value = ''; $$('#laSev .fchip').forEach(x => x.classList.toggle('on', x.dataset.sev === 'all'));
      this.norms(); this.table(); scrollToEl($('#la-reg'));
      toast(add.length ? `${add.length} ta yangi me'yor buzilishi ehtimoli aniqlandi` : "Yangi nomuvofiqlik aniqlanmadi — barcha operatsiyalar muvofiq", add.length ? 'alert' : 'checkc');
    }, 260);
  },
};
