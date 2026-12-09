'use strict';
/* ===================== Umumiy demo ma'lumotlar ===================== */
const TOT_IH = sum(REGIONS.map(r => r.ih)), TOT_XR = sum(REGIONS.map(r => r.xr)), TOT_ORG = sum(REGIONS.map(r => r.org));
REGIONS.forEach(r => { r.use = +(70 + rnd() * 24).toFixed(1); r.debt = +(r.ih * .19 * (1 + (r.risk - 50) / 90)).toFixed(1); r.fin = +(r.ih / TOT_IH * 8742.6).toFixed(1); r.issues = Math.round(r.risk * 1.55 + rnd() * 20); });
const CATS = [
  { n: 'Texnik xato', v: 312, c: 'var(--cyan)' }, { n: 'Buxgalteriya xatosi', v: 248, c: 'var(--primary)' },
  { n: 'Hujjatlar kamchiligi', v: 221, c: 'var(--purple)' }, { n: 'Moliyaviy xavf', v: 164, c: 'var(--orange)' },
  { n: 'Huquqiy nomuvofiqlik', v: 118, c: 'var(--danger)' }, { n: 'Jarayon buzilishi', v: 109, c: 'var(--warning)' },
  { n: 'Shubhali operatsiya', v: 74, c: 'var(--pink)' }, { n: 'Tizimli kamchilik', v: 38, c: 'var(--success)' },
];
const heatRows = (names, base) => names.map((n, i) => ({ n, v: Array.from({ length: 12 }, (_, k) => Math.max(1, Math.min(25, Math.round(base[i] + Math.sin(k / 2 + i) * 2.2 + (rnd() - .5) * 3 + (k > 8 ? base[i] * .12 : 0))))) }));
const AUDIT_PLAN = [
  ["Tashkilotlar va moliyaviy holat ma'lumotlarini yig'ish", '584 ta tashkilot', 'done'],
  ['Smeta va amaldagi xarajatlarni solishtirish', '23 ta tafovut', 'done'],
  ['Ish haqi hisob-kitoblarini tekshirish', '41 ta holat', 'done'],
  ['Xaridlar va shartnomalarni tekshirish', '67 ta holat', 'done'],
  ["Bank va g'aznachilik operatsiyalari", '12 ta holat', 'done'],
  ['Debitorlik va kreditorlik qarzlari', '19 ta holat', 'done'],
  ['Buxgalteriya yozuvlarini tekshirish', '34 ta holat', 'done'],
  ['Hisobot va birlamchi hujjatlarni solishtirish', '64%', 'run'],
  ['Qonunchilikka muvofiqlikni tekshirish', 'navbatda', 'wait'],
  ["Kamchiliklarni o'zaro bog'lash", 'navbatda', 'wait'],
  ["Moliyaviy ta'sirni hisoblash", 'navbatda', 'wait'],
  ['Umumlashtirilgan reviziya xulosasi', 'navbatda', 'wait'],
];
const F = (id, title, org, reg, dir, cat, risk, sum_, date, doc, st, who, desc, basis, norm, cause, effect, action) => ({ id, title, org, reg, dir, cat, risk, sum: sum_, date, doc, st, who, desc, basis, norm, cause, effect, action });
const FINDINGS = [
  F('RV-2026-0412', 'Bir xodimga bir davr uchun ish haqi ikki marta hisoblangan', '3-son quyi tashkilot', 'Toshkent viloyati', 'Ish haqi', 'Moliyaviy xavf', 'crit', 186.4, '14.06.2026', 'IH-06/2026-118, IH-06/2026-131', 'Tekshiruvda', "Buxgalteriya bo'limi · Rahimova D.",
    "Iyun oyi uchun 2 ta ish haqi vedomosti shakllantirilgan; 27 nafar xodimga bir xil davr uchun ikki marta hisoblangan.", "Ish haqi hisoboti, bank to'lovlari (2 ta to'lov topshiriqnomasi), Kadrlar hisoboti", "Mehnatga haq to'lash tartibi · ish haqini hisoblash va to'lash bo'yicha band", "Vedomost qayta shakllantirilganda dastlabkisi bekor qilinmagan", "186.4 mln so'm ortiqcha to'lov; qaytarib olish talab etiladi", "Ortiqcha to'lovni qaytarish, vedomostni bekor qilish, ichki nazoratni kuchaytirish"),
  F('RV-2026-0388', "Xarid summalari chegaradan pastroq bo'laklarga bo'lingan (9 kunda 12 ta xarid)", "Ta'minot bo'limi", "Farg'ona viloyati", 'Xaridlar', 'Huquqiy nomuvofiqlik', 'high', 1148.0, '02.05.2026', 'XR-2026/0221 … 0232', 'Javob kutilmoqda', "Xarid bo'limi · Yusupov B.",
    "Bir xil turdagi ofis jihozlari 12 ta alohida xarid sifatida rasmiylashtirilgan; har birining summasi chegaradan 2–6% past.", 'Xarid hisobotlari, UZEX hujjatlari, shartnomalar', "Davlat xaridlari to'g'risidagi Qonun · xaridni bo'lib yuborishning taqiqlanishi", 'Tanlov usulini chetlab o\'tish ehtimoli', 'Raqobat cheklangan; narx tafovuti 18–41%', "Xarid jarayonini qayta ko'rib chiqish, mas'ullardan tushuntirish olish"),
  F('RV-2026-0371', "To'lov amalga oshirilgan, qabul dalolatnomasi va ombor kirimi yo'q", 'Hududiy boshqarma', 'Samarqand viloyati', 'Xaridlar', 'Hujjatlar kamchiligi', 'high', 412.7, '27.08.2026', 'SH-2026/417', 'Ijroda', "Moliya bo'limi · Ergasheva N.",
    "Shartnoma bo'yicha 100% to'lov o'tkazilgan, ammo 60 kundan beri qabul hujjati va TMZ kirimi qayd etilmagan.", "Bank to'lovlari, shartnomalar hisobi, TMZ hisoboti", "Buxgalteriya hisobi to'g'risidagi Qonun · birlamchi hujjatlar", 'Yetkazib berish kechikkan yoki hujjat kiritilmagan', "412.7 mln so'm aktivning hisobda aks etmasligi", "Yetkazib beruvchidan tovar yoki pulni qaytarishni talab qilish, hujjatlarni rasmiylashtirish"),
  F('RV-2026-0402', "Vakant shtat birligi bo'yicha ish haqi to'langan", 'Xo\'jalik boshqarmasi', 'Qashqadaryo viloyati', 'Ish haqi', 'Shubhali operatsiya', 'crit', 74.2, '30.07.2026', 'IH-07/2026-044', 'Tekshiruvda', 'Kadrlar bo\'limi · Tursunov S.',
    "Shtat jadvalida vakant deb belgilangan 2 ta lavozim bo'yicha 5 oy davomida hisob-kitob qilingan.", 'Shtat va lavozimlar, Ish haqi hisoboti, Kadrlar hisoboti', 'Mehnat kodeksi · shtat jadvali va lavozimga tayinlash', 'Kadrlar ma\'lumoti yangilanmagan yoki asossiz hisob', "74.2 mln so'm asossiz xarajat ehtimoli", "Kadrlar buyruqlarini tekshirish, asossiz bo'lsa qaytarish"),
  F('RV-2026-0359', 'Yetkazib beruvchilar o\'rtasida umumiy telefon va manzil', '1-son quyi tashkilot', 'Toshkent viloyati', 'Xaridlar', 'Shubhali operatsiya', 'high', 2356.0, '11.04.2026', 'UZEX-26-118842', 'Tekshiruvda', "Xarid bo'limi · Aliyev J.",
    "3 ta ishtirokchi bir xil telefon va yuridik manzilga ega; 9 ta tanlovdan 7 tasida g'olib shulardan biri.", 'UZEX tashkilotlar, Xarid hisobotlari', "Davlat xaridlari to'g'risidagi Qonun · manfaatlar to'qnashuvi", "Ehtimoliy affillanganlik — davlat reyestri bilan tasdiqlanmagan", "Raqobat sun'iy ta'minlangan bo'lishi mumkin", 'Ta\'sischilar reyestrini tekshirish (yurist ko\'rib chiqishi kerak)'),
  F('RV-2026-0344', 'Memorial order va moliyaviy hisobot o\'rtasida tafovut', 'Hududiy boshqarma', 'Buxoro viloyati', 'Buxgalteriya', 'Buxgalteriya xatosi', 'mid', 38.9, '30.09.2026', 'MO-6, Balans (III chorak)', 'Ijroda', 'Bosh buxgalter · Qodirova M.',
    "6-memorial order aylanmasi balans satridan 38.9 mln so'mga farq qiladi.", 'Memorial orderlar, E-Hisobotlar › Balans', 'Buxgalteriya hisobi standartlari · registr va hisobot mosligi', "Tuzatish yozuvi yopilgan davrga kiritilgan", 'Hisobot ishonchliligiga ta\'sir', "Tuzatish yozuvini asoslash, hisobotni qayta topshirish"),
  F('RV-2026-0331', 'Bir hisobvaraq-faktura ikki marta kiritilgan', "O'quv markazi", 'Toshkent shahri', "Bank-G'azna", 'Texnik xato', 'mid', 26.5, '18.08.2026', 'HF-0081274', 'Bartaraf etildi', 'Buxgalter · Nazarov O.',
    "Bir xil raqam, sana va summadagi hisobvaraq-faktura ikki marta kiritilgan; ikkinchi to'lov to'xtatilgan.", "Hujjatlar › To'lov hujjatlari, Bank to'lovlari", "Ichki nazorat reglamenti", 'Qo\'lda kiritish xatosi', "Takroriy to'lov xavfi (oldi olingan)", 'Takroriy yozuvni o\'chirish (bajarildi)'),
  F('RV-2026-0318', "Muddati 90 kundan oshgan debitorlik qarzi", 'Tibbiyot muassasasi', "Qoraqalpog'iston R.", 'Qarzdorlik', 'Moliyaviy xavf', 'mid', 523.1, '01.07.2026', 'DK-2026/77', 'Javob kutilmoqda', "Moliya bo'limi · Bekov A.",
    "Avans to'lovi bo'yicha 523.1 mln so'm qarz 148 kundan beri yopilmagan.", 'Debitor va kreditorlar bilan hisob-kitoblar', 'Shartnomaviy majburiyatlar tartibi', 'Yetkazib beruvchi majburiyatni bajarmagan', 'Undirilmay qolish xavfi', 'Da\'vo xati yuborish, sudga murojaat'),
  F('RV-2026-0307', "Ishdan bo'shatilgandan keyin to'lov davom etgan", "3-son quyi tashkilot", "Farg'ona viloyati", 'Ish haqi', 'Moliyaviy xavf', 'crit', 21.6, '31.08.2026', 'IH-08/2026-092', 'Tekshiruvda', "Kadrlar bo'limi · Mirzayev K.",
    "Xodim 15.06.2026 da ishdan bo'shatilgan, ammo iyul–avgust uchun ish haqi hisoblangan va to'langan.", 'Kadrlar hisoboti, Ish haqi hisoboti, Bank to\'lovlari', 'Mehnat kodeksi · mehnat shartnomasini bekor qilish', 'Kadrlar buyrug\'i tizimga kech kiritilgan', "21.6 mln so'm ortiqcha to'lov", 'Qaytarib olish, buyruqlarni o\'z vaqtida kiritish tartibini joriy etish'),
  F('RV-2026-0296', "Bir xil xato 5 ta tashkilotda: noto'g'ri subschyot qo'llanilmoqda", '5 ta tashkilot', 'Surxondaryo viloyati', 'Buxgalteriya', 'Tizimli kamchilik', 'mid', 64.0, '2026 III chorak', '—', 'Ijroda', 'Hududiy moliya bo\'limi',
    "Kommunal xarajatlar 5 ta tashkilotda boshqa subschyotda aks ettirilmoqda.", 'Memorial orderlar, Xarajat moddalari aylanma qaydnomasi', 'Budjet tashkilotlari hisobvaraqlar rejasi', 'Metodik ko\'rsatma noaniq talqin qilingan', 'Hisobotlarda tasniflash xatosi', 'Hududiy seminar va metodik tushuntirish xati'),
  F('RV-2026-0284', 'Inventar raqami takrorlangan asosiy vositalar', 'Hududiy boshqarma', 'Navoiy viloyati', 'Asosiy vositalar', 'Texnik xato', 'low', 0, '12.03.2026', 'AV-INV-00412', 'Bartaraf etildi', 'Omborchi · Jo\'rayev T.',
    "4 ta asosiy vosita bir xil inventar raqami bilan hisobga olingan.", 'Asosiy vositalar hisobi', 'Inventarizatsiya o\'tkazish tartibi', "Qo'lda raqamlash", 'Hisobda chalkashlik', 'Raqamlarni qayta berish (bajarildi)'),
  F('RV-2026-0271', "Qabul buyrug'i sanasi va ish haqi hisoblash sanasi nomuvofiq", "O'quv markazi", 'Jizzax viloyati', 'Ish haqi', 'Jarayon buzilishi', 'low', 3.8, '05.02.2026', 'IH-02/2026-017', 'Ijroda', 'Kadrlar bo\'limi · Saidova L.',
    "Xodim 12.02 da qabul qilingan, ish haqi 01.02 dan hisoblangan.", 'Kadrlar hisoboti, Ish haqi hisoboti', 'Mehnat kodeksi · mehnat shartnomasi kuchga kirishi', 'Hisoblash davri noto\'g\'ri tanlangan', "3.8 mln so'm ortiqcha hisob", 'Qayta hisob-kitob'),
];

/* ===================== 1. Bosh sahifa ===================== */
PAGES.dashboard = {
  sections: [['s-kpi', "Asosiy ko'rsatkichlar"], ['s-dyn', 'Moliyalashtirish dinamikasi'], ['s-ai', 'SI tashabbusi bilan'], ['s-map', 'Hududiy xarita'], ['s-smeta', 'Smeta ijrosi'], ['s-heat', 'Xavf issiqlik xaritasi'], ['s-cat', 'Kamchilik toifalari'], ['s-top', 'Yuqori xavfli tashkilotlar'], ['s-rev', 'Reviziya holati']],
  metric: 'risk', sel: 'tsv',
  render() {
    const K = [
      { l: 'Jami moliyalashtirish', v: '8 742.6', u: 'mlrd', d: 6.4, tone: 'good', c: 'primary', icon: 'bank', sp: walk(14, 40, 9, 1.4) },
      { l: 'Kassa xarajatlari', v: '7 905.1', u: 'mlrd', d: 8.1, tone: 'neu', c: 'cyan', icon: 'wallet', sp: walk(14, 38, 10, 1.2) },
      { l: 'Ish haqi fondi', v: fmt(TOT_IH), u: 'mlrd', d: 10.7, tone: 'neu', c: 'purple', icon: 'users', sp: walk(14, 30, 6, 1.1) },
      { l: 'Davlat xaridlari', v: fmt(TOT_XR), u: 'mlrd', d: 14.2, tone: 'bad', c: 'orange', icon: 'cart', sp: walk(14, 30, 14, 1.6) },
      { l: 'Pensiya va nafaqalar', v: '1 126.4', u: 'mlrd', d: 5.2, tone: 'neu', c: 'success', icon: 'shield', sp: walk(14, 30, 5, 1) },
      { l: 'Kreditorlik qarzi', v: '487.9', u: 'mlrd', d: -4.3, tone: 'good', c: 'warning', icon: 'coins', sp: walk(14, 50, 8, -1) },
      { l: 'Aniqlangan kamchiliklar', v: '1 284', u: 'ta', d: 9.8, tone: 'bad', c: 'danger', icon: 'clip', note: "o'tgan oyga", sp: walk(14, 30, 12, 1) },
      { l: 'Kritik va yuqori xavf', v: '179', u: 'ta', d: -12, tone: 'good', c: 'pink', icon: 'alert', note: "o'tgan oyga", sp: walk(14, 50, 12, -1.2) },
    ];
    const ins = [
      ['high', "Toshkent viloyatida so'nggi 3 oyda xaridlar hajmi <b>27% ga oshgan</b>. O'sishning 71% i 12 ta tashkilot hissasiga to'g'ri keladi; bir xil tovarlar narxida <b>38% gacha tafovut</b> aniqlandi. Qo'shimcha reviziya tavsiya etiladi.", "1 248 ta xarid yozuvi · Xarid hisobotlari"],
      ['crit', "Farg'ona viloyatidagi 3 ta tashkilotda xodimlar soni o'zgarmagan holda ish haqi fondi <b>18–24% ga oshgan</b>. Asosiy omil — buyruqsiz mukofotlar.", "3 912 ta ish haqi yozuvi · Ish haqi, Kadrlar"],
      ['mid', "<span class='badge b-purple nodot'>Prognoz</span> Qashqadaryo viloyatidagi 9 ta tashkilotning kommunal xarajatlar limiti <b>dekabrgacha tugashi</b> mumkin (taxminiy).", "Smeta ijrosi · 2023–2026 tarixiy qatorlar"],
    ];
    const heat = heatRows(['Ish haqi', 'Xaridlar', 'Budjet ijrosi', 'Buxgalteriya', "Bank-G'azna", 'Qarzdorlik'], [11, 14, 8, 7, 5, 9]);
    const top = [['3-son quyi tashkilot', 'tsv', 88, 47, 2.41, 'b-crit', 'Reviziyada'], ["Ta'minot bo'limi", 'far', 84, 39, 3.96, 'b-crit', 'Reviziyada'], ["Xo'jalik boshqarmasi", 'sam', 79, 31, 1.18, 'b-high', 'Monitoringda'], ['1-son quyi tashkilot', 'qas', 74, 28, .87, 'b-high', 'Topshiriq berilgan'], ["O'quv markazi", 'tsh', 71, 22, .64, 'b-mid', 'Monitoringda'], ['Tibbiyot muassasasi', 'qqr', 68, 19, .41, 'b-mid', 'Topshiriq berilgan']];
    const regN = id => REGIONS.find(r => r.id === id).n;
    return `${pageHead('dash', 'Rahbariyat paneli', "01.01.2026 – 27.11.2026 · Barcha manbalar · Respublika bo'yicha", `<button class="btn" data-go="chat">${ic('sparkles', 16)} AI'dan so'rash</button><button class="btn btn-p" data-toast="Rahbariyat uchun hisobot PDF ko'rinishida tayyorlandi (demo)">${ic('download', 16)} Hisobotni yuklab olish</button>`)}
    ${filters()}
    <div class="grid g-kpi" id="s-kpi">${K.map(kpi).join('')}</div>
    <div class="grid g-21">
      ${card('s-dyn', 'Moliyalashtirish va kassa xarajatlari <small>oylik, mlrd so\'m</small>', `<div class="ch" id="ch-dyn"></div>`, legend([{ n: 'Reja', c: 'var(--muted)', t: 'dash' }, { n: 'Moliyalashtirish', c: 'var(--primary)' }, { n: 'Kassa xarajati', c: 'var(--cyan)' }]))}
      ${card('s-ai', `${ic('zap', 16)} SI tashabbusi bilan aniqlangan holatlar`, ins.map(i => `<div class="ins"><p>${i[1]}</p><div class="meta"><span class="basis">${ic('db', 13)} Asos: ${i[2]}</span><span style="display:flex;gap:6px;align-items:center">${riskBadge(i[0])}<button class="btn btn-sm btn-ghost" data-newaudit>${ic('play', 12)} Reviziya</button></span></div></div>`).join(''), `<span class="badge b-info">Avtomatik · bugun 08:00</span>`, 'ai-card cs-fit')}
    </div>
    <div class="grid g-21">
      ${card('s-map', 'Hududlar kesimida moliyaviy holat', `<div class="map-w"><div><div class="tmap" id="tmap"></div>
        <div class="legend" style="margin-top:12px">${['low', 'mid', 'high', 'crit'].map(k => `<span><i style="background:var(--${RISK[k].c})"></i>${RISK[k].t} xavf</span>`).join('')}</div></div><div class="reg-d" id="regD"></div></div>`,
        `<div class="seg" id="mapSeg"><button data-m="risk" class="on">Xavf bali</button><button data-m="ih">Ish haqi</button><button data-m="xr">Xaridlar</button><button data-m="use">O'zlashtirish</button></div>`)}
      ${card('s-smeta', "Smeta ijrosi va mablag' qoldig'i <small>mlrd so'm</small>", `<div class="stats"><div class="stat"><span>Yillik reja</span><b>9 670.0</b></div><div class="stat"><span>Kassa xarajati</span><b>7 905.1</b></div><div class="stat on"><span>Ijro</span><b style="color:var(--primary)">81.7%</b></div></div>
        <div style="margin:14px 0 6px">${[['Budjet', 81.6, 'var(--primary)', '6 512.4 / 7 980.0'], ['Budjetdan tashqari', 82.4, 'var(--purple)', '1 392.7 / 1 690.0']].map(b => `<div class="hb" style="grid-template-columns:130px 1fr 52px"><span class="hb-l">${b[0]}<br><small class="sub-t">${b[3]}</small></span><div class="hb-t"><i style="width:${b[1]}%;background:${b[2]}"></i></div><span class="hb-v">${b[1]}%</span></div>`).join('')}</div>
        <div class="sub-t" style="margin:8px 0 2px">Mablag' qoldig'i harakati</div><div class="ch" id="ch-wf"></div>`, '', 'cs-fit')}
    </div>
    <div class="grid g-hc">
      ${card('s-heat', `<span class="card-ic">${ic('bar', 18, 2.2)}</span>Xavf darajasi: yo'nalishlar × oylar`, heatmap(heat, MONTHS.map(m => m.split(' ')[0]), { lw: 110 }), `<button class="btn btn-sm" data-go="risks">Batafsil ${ic('arrowr', 13)}</button>`)}
      ${card('s-cat', `<span class="card-ic purple">${ic('pie', 18, 2.2)}</span>Kamchiliklar toifalari`, donut(CATS, { size: 200, sw: 38, label: 'Kamchilik' }), `<label class="fsel"><select data-filter><option>2026-yil</option><option>2025-yil</option></select></label>`)}
    </div>
    <div class="grid g-21">
      ${card('s-top', 'Eng yuqori xavfli tashkilotlar', `<div class="tbl-w"><table class="tbl"><thead><tr><th>Tashkilot</th><th>Xavf bali</th><th class="num">Kamchiliklar</th><th class="num">Tafovut, mlrd</th><th>Holat</th></tr></thead><tbody>
        ${top.map(t => `<tr class="click" data-go="audit"><td><div class="t-main">${t[0]}</div><div class="t-sub">${regN(t[1])}</div></td><td style="min-width:150px"><div style="display:flex;gap:8px;align-items:center"><div class="pb" style="flex:1"><i style="width:${t[2]}%;background:var(--${t[2] >= 80 ? 'danger' : t[2] >= 72 ? 'orange' : 'warning'})"></i></div><b>${t[2]}</b></div></td><td class="num">${t[3]}</td><td class="num">${fmt(t[4], 2)}</td><td><span class="badge ${t[5]}">${t[6]}</span></td></tr>`).join('')}
        </tbody></table></div>`, `<button class="btn btn-sm" data-go="audit">Reviziya ${ic('chevr', 13)}</button>`, 'cs-fit')}
      ${card('s-rev', 'Reviziya va ijro holati', `${[["Toshkent v. — to'liq reviziya (yan–okt)", 68], ["Farg'ona v. — ish haqi reviziyasi", 42], ['Samarqand v. — xaridlar narx tahlili', 91], ["Respublika — qarzdorliklar yoshi", 23]].map(r => `<div class="rev-i"><div class="t">${r[0]}<span>${r[1]}%</span></div><div class="pb"><i style="width:${r[1]}%"></i></div></div>`).join('')}
        <div class="stats" style="margin-top:12px"><div class="stat"><span>Bajarilmagan topshiriqlar</span><b>214</b></div><div class="stat"><span>Muddati o'tgan</span><b style="color:var(--danger)">38</b></div><div class="stat"><span>Bartaraf etildi</span><b style="color:var(--success)">62%</b></div></div>`)}
    </div>`;
  },
  mount() {
    chart('ch-dyn', lineChart, { labels: MONTHS, height: 340, series: [
      { name: 'Reja', data: [905, 655, 690, 720, 735, 748, 760, 770, 778, 785, 792, 810], color: 'var(--muted)', dash: true, dots: false, width: 1.8 },
      { name: 'Moliyalashtirish', data: [884, 612, 668, 702, 721, 739, 751, 768, 760, 779, 806, 798], color: 'var(--primary)', area: true },
      { name: 'Kassa xarajati', data: [902, 541, 598, 644, 671, 690, 712, 729, 735, 748, 771, 732], color: 'var(--cyan)' }], min: 400 });
    chart('ch-wf', waterfall, { height: 180, items: [{ l: 'Yil boshi', v: 412.3, type: 'total' }, { l: 'Kirim', v: 8742.6 }, { l: 'Chiqim', v: -7905.1 }, { l: 'Yakuniy', v: 1249.8, type: 'total' }] });
    this.tiles(); this.detail();
    $('#mapSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; this.metric = b.dataset.m; $$('#mapSeg button').forEach(x => x.classList.toggle('on', x === b)); this.tiles(); };
  },
  tiles() {
    const m = this.metric, val = r => m === 'risk' ? r.risk : m === 'use' ? fmt(r.use) + '%' : fmt(r[m]);
    $('#tmap').innerHTML = REGIONS.map(r => { const c = `var(--${RISK[riskLvl(r.risk)].c})`; return `<button class="tile ${r.id === this.sel ? 'on' : ''}" data-reg="${r.id}" style="grid-row:${r.r};grid-column:${r.c};background:color-mix(in srgb, ${c} 15%, var(--surface));border-color:color-mix(in srgb, ${c} 38%, transparent)" title="${r.n}"><span class="ts" style="color:${c}">${r.s}</span><span class="tn">${shortReg(r.n)}</span><span class="tv">${val(r)}</span></button>`; }).join('');
    $$('#tmap .tile').forEach(t => t.onclick = () => { this.sel = t.dataset.reg; this.tiles(); this.detail(); });
  },
  detail() {
    const r = REGIONS.find(x => x.id === this.sel);
    $('#regD').innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h4>${r.n}</h4>${riskBadge(riskLvl(r.risk))}</div><div class="sub-t" style="margin-bottom:6px">Xavf bali: <b style="color:var(--text)">${r.risk}/100</b></div>
      ${[['Tashkilotlar soni', fmt0(r.org)], ['Jami moliyalashtirish', fmt(r.fin) + ' mlrd'], ['Kassa xarajatlari', fmt(r.fin * .904) + ' mlrd'], ['Ish haqi fondi', fmt(r.ih) + ' mlrd'], ['Xaridlar', fmt(r.xr) + ' mlrd'], ['Qarzdorliklar', fmt(r.debt) + ' mlrd'], ['Aniqlangan kamchiliklar', r.issues + ' ta'], ["Mablag' o'zlashtirish", fmt(r.use) + '%']].map(k => `<div class="kv"><span>${k[0]}</span><b>${k[1]}</b></div>`).join('')}
      <button class="btn btn-sm w100" style="margin-top:10px" id="drill">${ic('building', 14)} Tumanlar va tashkilotlar kesimi</button>`;
    $('#drill').onclick = () => openRegionDrill(r);
  },
  onRegion(id) { if (!id) return toast('Respublika kesimi tanlandi', 'globe'); this.sel = id; this.tiles(); this.detail(); scrollToEl($('#s-map')); },
};

/* ===================== 2. AI Chat ===================== */
const EMPTY_CTX = { "Ko'rsatkich": '—', 'Hudud': '—', 'Davr': '—', 'Manba': '—', 'Modul': '—' };
/* Suhbatlar tarixi: [guruh, nomi, savollar] — ochilganda savollar qayta "javoblanadi" */
const CHAT_HIST = [
  ['Bugun', 'Ish haqi xarajatlari — respublika', ["Respublika bo'yicha ish haqi xarajatlarini ko'rsat", "Eng ko'p xarajat qilgan 5 ta viloyatni ko'rsat", "Endi o'tgan yil bilan taqqosla"]],
  ['Bugun', 'Samarqand xaridlari tahlili', ['Samarqand viloyatida 2026-yil yanvar–oktabrda qancha xarid qilingan?', "Endi eng ko'p xarid qilgan tashkilotlarning narxlarini ham tekshir"]],
  ['Bugun', "Toshkent v. reviziya topshirig'i", ["Toshkent viloyatidagi barcha quyi tashkilotlarning 2026-yil yanvar–oktabr oylaridagi moliyaviy faoliyatini to'liq reviziya qil", "Xaridni bo'lib yuborish qaysi normaga zid?"]],
  ['Kecha', "Qarzdorliklar yoshi bo'yicha", ["Respublika bo'yicha debitorlik va kreditorlik qarzlari qancha?"]],
  ['Kecha', 'Smeta ijrosi: III chorak', ['Smeta ijrosi va limitlar qanday?', 'Kelgusi oylar uchun ish haqi prognozi']],
  ["O'tgan hafta", 'Kommunal xarajatlar limiti', ["Smeta bo'yicha kommunal xarajatlar limiti qancha qoldi?"]],
  ["O'tgan hafta", 'Yetkazib beruvchilar TOP-20', ['Samarqand viloyatidagi xaridlar va yetkazib beruvchilar', 'Narxlarni ham solishtir']],
  ["O'tgan hafta", "Pensiya to'lovlari tafovuti", ["Pensiya va nafaqalar bo'yicha hisoblangan va to'langan summa farqi qancha?"]],
];
CHAT.convs = {}; CHAT.active = 0;
const NEW_CHAT_HTML = () => `<div class="msg ai"><span class="ai-av">${ic('sparkles', 16, 2)}</span><div class="ai-body"><p><b>Sizga qanday yordam bera olaman?</b><br>Moliyaviy ma'lumotlarni izlash, tahlil qilish, reviziya o'tkazish va qonunchilikka muvofiqligini tekshirish mumkin. Pastdagi tayyor savollardan birini tanlang yoki o'zingiz yozing.</p></div></div>`;
PAGES.chat = {
  sections: [['msgs', 'Joriy suhbat'], ['ctxCard', 'Suhbat konteksti']],
  render() {
    const groups = ['Bugun', 'Kecha', "O'tgan hafta"];
    const sugg = ['Oyliklar qancha bo\'ldi o\'zi shu oy?', 'Samarqand viloyatida 2026-yil yanvar–oktabrda qancha xarid qilingan?', 'Endi eng ko\'p xarid qilgan tashkilotlarning narxlarini ham tekshir', 'Kelgusi oylar uchun ish haqi prognozi', 'Debitorlik va kreditorlik qarzlari qancha?', 'Фонд оплаты труда по республике', "Toshkent viloyatida to'liq reviziya o'tkaz"];
    return `<div class="chat-wrap">
      <aside class="card chat-hist">
        <button class="btn btn-p w100" id="newChat">${ic('plus', 16)} Yangi suhbat</button>
        <div class="search-in">${ic('search', 15)}<input placeholder="Suhbatlardan qidirish"></div>
        <div id="histList">${groups.map(g => `<div class="hist-g">${g}</div>${CHAT_HIST.map((h, i) => h[0] !== g ? '' : `<div class="hist-i ${i === CHAT.active ? 'on' : ''}" data-hist="${i}" title="${esc(h[1])}">${ic('msg', 15)}<span>${h[1]}</span></div>`).join('')}`).join('')}</div>
      </aside>
      <section class="card chat-main">
        <div class="chat-h"><div class="ai-id"><span class="ai-av">${ic('sparkles', 17, 2)}</span><div><b>E-moliyaviy monitoring</b><small><i class="live"></i> Faol · ichki server · ma'lumotlarga faqat o'qish huquqi</small></div></div>
          <div class="acts"><button class="btn btn-sm" data-toast="Suhbat nomlandi va saqlandi (demo)">${ic('file', 13)} Saqlash</button><button class="btn btn-sm" data-toast="Suhbat PDF ko'rinishida eksport qilindi (demo)">${ic('download', 13)} Eksport</button></div></div>
        <div class="msgs" id="msgs"></div>
        <div class="composer">
          <div class="sugg">${sugg.map(s => `<button data-ask="${esc(s)}">${ic('sparkles', 13, 2.2)}${s}</button>`).join('')}</div>
          <div class="comp-box"><textarea id="chatIn" rows="1" placeholder="Savolingizni kiriting… Masalan: 2026-yil xarajatlarini tahlil qil"></textarea>
            <div class="comp-row"><button class="tb-btn" id="attachBtn" title="Fayl biriktirish: audio (mp3, wav, ogg, m4a), PDF, Word, Excel">${ic('clipfile', 17)}</button><input type="file" id="attachIn" accept="audio/*,.pdf,.doc,.docx,.xls,.xlsx" hidden><button class="tb-btn mic-btn" id="micBtn" title="Ovozli xabar yozish (Esc — bekor qilish)">${ic('mic', 17)}</button>
            <span class="lang-pill" id="langPill"><b>O'zb</b> · Рус · Eng</span><div class="grow"></div><span class="sub-t" style="margin-right:6px">Enter — yuborish</span><button class="send" id="chatSend" title="Yuborish">${ic('send', 16)}</button></div></div>
        </div>
      </section>
      <aside class="card chat-ctx" id="ctxCard">
        <div class="sec-t">${ic('pin', 14)} Suhbat konteksti</div>
        <div class="sub-t">SI oldingi savollardagi parametrlarni eslab qoladi</div>
        <div id="ctxBox"></div>
        <div class="sec-t" style="margin-top:12px">${ic('shield', 14)} Ishonchlilik qoidalari</div>
        ${["Raqamlar faqat bazadagi yozuvlardan olinadi", "Hisob-kitobni matematik dvigatel bajaradi", "Har javobda davr, modul va metodika ko'rsatiladi", "Prognoz haqiqiy ma'lumotdan ajratiladi", "Shubha qonunbuzilish deb e'lon qilinmaydi", "Ma'lumot yetmasa — ochiq aytiladi"].map(r => `<div class="rule">${ic('checkc', 14)}<span>${r}</span></div>`).join('')}
        <div class="sec-t" style="margin-top:12px">${ic('globe', 14)} Tillar</div>
        <div class="sub-t">O'zbek (adabiy va shevalar), rus, ingliz. Javob savol berilgan tilda qaytariladi.</div>
      </aside></div>`;
  },
  mount() {
    if (CHAT.active === 0) seedChat();
    const box = $('#msgs');
    const draw = () => {
      const mounts = [];
      box.innerHTML = CHAT.msgs.length ? CHAT.msgs.map(m => { if (m.role === 'user') return m.audio ? audioMsgHTML(m) : userMsgHTML(m.text); const r = aiMsgHTML(m.ans); mounts.push(...r.mounts); return r.html; }).join('') : NEW_CHAT_HTML();
      mountCharts(mounts); renderCtx(); box.scrollTop = box.scrollHeight;
    };
    draw();
    /* Tarixdagi suhbatni ochish: joriy suhbat saqlanadi, tanlangani yuklanadi */
    $$('#histList [data-hist]').forEach(el => el.onclick = () => {
      const i = +el.dataset.hist; if (i === CHAT.active) return;
      if (CHAT.active != null && CHAT.active >= 0) CHAT.convs[CHAT.active] = { msgs: CHAT.msgs, ctx: CHAT.ctx, last: CHAT.last };
      CHAT.active = i;
      if (CHAT.convs[i]) Object.assign(CHAT, CHAT.convs[i]);
      else { CHAT.msgs = []; CHAT.ctx = { ...EMPTY_CTX }; CHAT.last = null; CHAT_HIST[i][2].forEach(q => CHAT.msgs.push({ role: 'user', text: q }, { role: 'ai', ans: answer(q) })); }
      $$('#histList .hist-i').forEach(x => x.classList.toggle('on', x === el));
      CHARTS.length = 0; draw();
    });
    const inp = $('#chatIn');
    const go = () => { ask(inp.value, box); inp.value = ''; inp.style.height = ''; };
    $('#chatSend').onclick = go;
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } };
    inp.oninput = () => { inp.style.height = 'auto'; inp.style.height = Math.min(120, inp.scrollHeight) + 'px'; const l = detectLang(inp.value); $('#langPill').innerHTML = [['uz', "O'zb"], ['ru', 'Рус'], ['en', 'Eng']].map(([k, t]) => k === l ? `<b>${t}</b>` : t).join(' · '); };
    $('#newChat').onclick = () => {
      if (CHAT.active != null && CHAT.active >= 0) CHAT.convs[CHAT.active] = { msgs: CHAT.msgs, ctx: CHAT.ctx, last: CHAT.last };
      CHAT.active = -1; CHAT.msgs = []; CHAT.ctx = { ...EMPTY_CTX }; CHAT.last = null;
      $$('#histList .hist-i').forEach(x => x.classList.remove('on'));
      box.innerHTML = NEW_CHAT_HTML(); renderCtx(); inp.focus();
    };
    inp.focus();
  },
};

/* ===================== 3. Analitika ===================== */
PAGES.analytics = {
  sections: [['a-reg', 'Hududlar kesimida'], ['a-plan', 'Reja va ijro'], ['a-kpi', 'Samaradorlik (KPI)'], ['a-fc', 'Prognoz'], ['a-short', "Mablag' yetishmovchiligi"], ['a-flow', 'Pul oqimi zanjiri']],
  m: 'ih', kt: 0,
  /* KPI mavzulari: [nomi, qiymat, birlik, maqsad, yo'nalish (up — ko'p yaxshi, down — kam yaxshi), o'zgarish, ikonka] */
  KPI_T: [
    { n: 'Moliyaviy samaradorlik', icon: 'wallet', items: [["Mablag'lardan foydalanish samaradorligi", 86, '%', 90, 'up', 2.1, 'wallet'], ['Reja va ijro tafovuti', 8.3, '%', 10, 'down', -1.4, 'scale'], ['Kassa ijrosi', 81.7, '%', 85, 'up', 3.2, 'bank'], ['Smeta bajarilishi', 91.4, '%', 90, 'up', 1.8, 'checkc'], ["Mablag' qoldig'i ulushi", 12.9, '%', 15, 'down', -2.3, 'coins'], ["Budjetdan tashqari daromad o'sishi", 6.8, '%', 5, 'up', 1.1, 'trend'], ['Kommunal limit ijrosi', 90.1, '%', 92, 'up', 4.6, 'zap']] },
    { n: 'Xaridlar', icon: 'cart', items: [['Xaridlarda tejamkorlik', 6.1, '%', 5, 'up', .9, 'percent'], ['Tanlov orqali xaridlar ulushi', 72, '%', 80, 'up', 4, 'cart'], ['Yagona yetkazib beruvchidan xarid', 18.4, '%', 15, 'down', 2.2, 'users'], ["Narxning mediandan og'ishi", 9.4, '%', 10, 'down', -1.3, 'scale'], ['Shartnomalar muddatida ijrosi', 88, '%', 95, 'up', -1.5, 'clock'], ['Bekor qilingan shartnomalar', 3.2, '%', 5, 'down', -.6, 'xc']] },
    { n: 'Ish haqi va kadrlar', icon: 'users', items: [["Ish haqi fondi o'sishi", 10.7, '%', 12, 'down', 1.9, 'users'], ['Ustamalar ulushi', 14.2, '%', 12, 'down', 1.2, 'percent'], ['Mukofotlar ulushi', 8.9, '%', 10, 'down', .4, 'award'], ['Vakant shtatlar', 6.4, '%', 8, 'down', -.7, 'briefcase'], ['Qayta hisob-kitoblar', 1.8, '%', 1.5, 'down', .3, 'refresh'], ["Hisoblangan va to'langan farqi", 1.6, '%', 2, 'down', -.5, 'coins']] },
    { n: 'Qarzdorlik', icon: 'coins', items: [['Qarzdorlikni kamaytirish', 4.3, '%', 5, 'up', 1.2, 'tdown'], ["Muddati o'tgan debitorlik", 11.6, '%', 10, 'down', -.8, 'hourglass'], ['Kreditorlik aylanmasi', 38, 'kun', 30, 'down', -4, 'clock'], ['90 kundan oshgan qarzlar', 7.2, '%', 8, 'down', -1.1, 'alert'], ['Undirilgan qarzlar', 64, '%', 70, 'up', 6.5, 'checkc']] },
    { n: 'Hisobot intizomi', icon: 'file', items: [["Hisobotlarni o'z vaqtida topshirish", 94, '%', 95, 'up', 1, 'cal'], ["Hujjatlar to'liqligi", 91, '%', 90, 'up', 2.4, 'file'], ['Operatsiyani rasmiylashtirish', 2.4, 'kun', 3, 'down', -.3, 'clock'], ['Qayta topshirilgan hisobotlar', 5.1, '%', 5, 'down', -.9, 'refresh'], ["Ma'lumotlar sifati", 93.6, '%', 95, 'up', 1.7, 'dbcheck']] },
    { n: 'Nazorat va ijro', icon: 'shield', items: [['Kamchiliklarni bartaraf etish', 62, '%', 80, 'up', 5, 'checkc'], ['Topshiriqlar muddatida ijrosi', 78, '%', 85, 'up', 3.1, 'listcheck'], ["Muddati o'tgan topshiriqlar", 38, 'ta', 20, 'down', -6, 'alert'], ['Takroriy kamchiliklar', 7.5, '%', 8, 'down', -1.2, 'history'], ['Reviziya qamrovi', 41, '%', 50, 'up', 7, 'clip'], ["Qaytarilgan mablag'lar", 57, '%', 70, 'up', 9.4, 'coins']] },
    { n: 'Aktivlar va TMZ', icon: 'box', items: [['Asosiy vositalar inventarizatsiyasi', 87, '%', 100, 'up', 12, 'box'], ['TMZ aylanmasi', 46, 'kun', 40, 'down', -3, 'refresh'], ["Foydalanilmayotgan aktivlar", 4.1, '%', 5, 'down', -.6, 'archive'], ["Ombor kirimi tasdiqlangan to'lovlar", 96.2, '%', 100, 'up', .8, 'checksq'], ['Eskirgan asosiy vositalar', 23.5, '%', 25, 'down', 1.1, 'hourglass']] },
  ],
  /* Mablag' yetishmovchiligi prognozi (dekabr–mart): hudud → [mlrd so'm, xavfdagi tashkilotlar soni]; qolganlari ta'minlangan */
  SHORT: { qas: [4.8, 9], far: [3.1, 6], sur: [2.6, 5], qqr: [1.9, 4], jiz: [1.2, 3], nam: [.7, 2], xor: [.4, 1] },
  kpiMet: k => k[4] === 'up' ? k[1] >= k[3] : k[1] <= k[3],
  render() {
    const P = [['Ish haqi va tenglashtirilgan to\'lovlar', 2850, 2578.9, 'Me\'yorda'], ['Ijtimoiy soliq', 342, 309.5, 'Me\'yorda'], ['Kommunal xizmatlar', 412, 371.2, '9 ta tashkilotda limit tugash arafasida'], ['Tovar-moddiy zaxiralar xaridi', 1120, 1164.8, '23 ta tashkilotda rejalashtirilmagan xarid'], ['Asosiy vositalar', 980, 412.6, "Sust: 14 ta shartnoma bo'yicha yetkazib berish kechikkan"], ['Xizmat safarlari', 96, 88.4, 'Me\'yorda'], ["Joriy ta'mirlash", 640, 301.7, "Mavsumiy: ishlar IV chorakka rejalashtirilgan"], ['Boshqa xarajatlar', 3230, 2678.0, 'Me\'yorda']];
    const PLAN_UI = [['users', 'purple'], ['percent', 'cyan'], ['zap', 'warning'], ['box', 'orange'], ['building', 'primary'], ['pin', 'pink'], ['refresh', 'success'], ['layers', 'primary']];
    const flow = [['Manba', 'Respublika budjeti', '120.0 mlrd ajratildi', 'ok'], ['Tashkilot', 'Samarqand v. hududiy boshqarmasi', 'Smeta moddasi tasdiqlangan', 'ok'], ["Yo'nalish", "Tovar xaridi (ofis jihozlari)", 'Reja: 2.1 mlrd', 'ok'], ['Hisobvaraq', 'Shaxsiy hisobvaraq ••4021', "G'azna orqali", 'ok'], ['Shartnoma', '№ SH-2026/417', '1.84 mlrd · UZEX', 'ok'], ['Yetkazib beruvchi', '«Yetkazib beruvchi A» MChJ', "To'landi: 27.08.2026", 'ok'], ['Ombor kirimi', 'Topilmadi', 'Qabul dalolatnomasi yo\'q', 'bad']];
    const checks = [["Xarid uchun mablag' ajratilganmi?", 1], ['Smetada nazarda tutilganmi?', 1], ['Tegishli tartibda rejalashtirilganmi?', 1], ['Qonunchilikdagi usulda amalga oshirilganmi?', 1], ['Yetkazib beruvchi tekshirilganmi?', 1], ["Shartnoma to'g'ri rasmiylashtirilganmi?", 1], ['Tovar haqiqatda yetkazib berilganmi?', 0], ['Qabul qilish hujjatlari mavjudmi?', 0], ["To'lov to'g'ri manbadan amalga oshirilganmi?", 1], ['Buxgalteriya hisobida to\'g\'ri aks ettirilganmi?', 2], ['Hisobotlarda aks etganmi?', 2]];
    return `${pageHead('bar', 'Moliyaviy analitika', 'Respublika, hudud va tashkilotlar kesimida · kunlik / oylik / choraklik / yillik', `<div class="seg"><button data-toast="Kunlik kesim (demo)">Kun</button><button data-toast="Haftalik kesim (demo)">Hafta</button><button class="on">Oy</button><button data-toast="Choraklik kesim (demo)">Chorak</button><button data-toast="Yillik kesim (demo)">Yil</button></div><button class="btn btn-p" data-toast="Analitik hisobot Excel ko'rinishida tayyorlandi (demo)">${ic('download', 16)} Eksport</button>`)}
    ${filters()}
    <div class="grid g-21">
      ${card('a-reg', 'Hududlar kesimida taqqoslash', `<div class="ch" id="ch-reg"></div>`, `<div class="seg" id="regSeg"><button data-m="ih" class="on">Ish haqi fondi</button><button data-m="xr">Xaridlar</button><button data-m="debt">Qarzdorlik</button><button data-m="use">O'zlashtirish %</button></div>`)}
      ${card('', `<span class="card-ic">${ic('scale', 18, 2.2)}</span>Respublika o'rtachasidan og'ish <small>1 tashkilotga</small>`, `<div class="tbl-w" id="regTbl"></div>`, `<div class="cmp-legend"><span><i style="background:var(--primary)"></i>&lt; 15%</span><span><i style="background:var(--warning)"></i>15–25%</span><span><i style="background:var(--danger)"></i>&gt; 25%</span></div>`, 'cs-fit')}
    </div>
    ${card('a-plan', `<span class="card-ic">${ic('listcheck', 18, 2.2)}</span>Reja va amaldagi ijro — xarajat moddalari <small>mlrd so'm · kutilgan ijro 91.7% (11/12 oy)</small>`, `<div class="tbl-w"><table class="tbl cmp2 an-tbl"><thead><tr><th>Xarajat moddasi</th><th class="num">Reja</th><th class="num">Ijro</th><th class="num">Qoldiq</th><th style="width:22%">Ijro darajasi</th><th>SI izohi (sabab)</th></tr></thead><tbody>
      ${P.map((p, r) => { const pc = p[2] / p[1] * 100, c = pc > 100 ? 'danger' : pc < 60 ? 'warning' : 'success', [icn, col] = PLAN_UI[r]; return `<tr><td class="cmp-m"><div class="an-m"><span class="cmp-m-ic" style="color:var(--${col});background:var(--${col}-soft)">${ic(icn, 15, 2)}</span><div><span class="t-main">${p[0]}</span></div></div></td><td class="num">${fmt(p[1])}</td><td class="num">${fmt(p[2])}</td><td class="num ${p[1] - p[2] < 0 ? 'down' : ''}">${fmt(p[1] - p[2])}</td><td class="${c === 'danger' ? 'dv-d' : c === 'warning' ? 'dv-w' : ''}"><div class="cmp-cell"><span class="cmp-bar"><i style="width:${Math.min(100, pc)}%;background:var(--${c})"></i></span><b style="color:var(--${c});min-width:50px">${fmt(pc)}%</b></div></td><td>${p[3] === "Me'yorda" ? `<span class="badge b-low">${p[3]}</span>` : `<span class="badge ${c === 'danger' ? 'b-crit' : 'b-mid'} nodot">${p[3]}</span>`}</td></tr>`; }).join('')}
      </tbody></table></div>`, `<div class="cmp-legend"><span><i style="background:var(--success)"></i>Me'yorda</span><span><i style="background:var(--warning)"></i>Sust (&lt; 60%)</span><span><i style="background:var(--danger)"></i>Rejadan oshgan</span></div>`, '').replace('class="card "', 'class="card" style="margin-top:14px"')}
    ${card('a-kpi', `<span class="card-ic">${ic('award', 18, 2.2)}</span>Samaradorlik ko'rsatkichlari (KPI) <small>2026 yan–noy · maqsadga nisbatan</small>`, `
      <div class="kt-wrap"><button class="kt-nav" data-kt="-1" title="Oldingi mavzular" aria-label="Oldingi mavzular">${ic('chevl', 16, 2.4)}</button>
        <div class="kt-tabs" id="ktTabs" role="tablist">${this.KPI_T.map((t, i) => { const met = t.items.filter(this.kpiMet).length, sh = met / t.items.length, c = sh >= .75 ? 'success' : sh >= .5 ? 'warning' : 'danger';
          return `<button class="kt-tab ${i === this.kt ? 'on' : ''}" data-ti="${i}" role="tab"><span class="kt-tab-ic">${ic(t.icon, 17, 2.1)}</span><span class="kt-tab-t"><b>${t.n}</b><small><i style="background:var(--${c})"></i>${t.items.length} ko'rsatkich · ${met} tasi maqsadda</small></span></button>`; }).join('')}</div>
        <button class="kt-nav" data-kt="1" title="Keyingi mavzular" aria-label="Keyingi mavzular">${ic('chevr', 16, 2.4)}</button></div>
      <div class="kt-inds card-b" id="ktInds"></div>`, `<span class="kt-meta" id="ktMeta"></span>`).replace('class="card "', 'class="card" style="margin-top:14px"')}
    <div class="grid an-fs">
      ${card('a-fc', "Prognoz: oylik ish haqi ehtiyoji <small>mlrd so'm</small>", `<div class="note warn" style="margin-bottom:10px">${ic('trend', 16)}<div><b>Taxminiy.</b> Prognoz haqiqiy operatsiyalardan alohida ko'rsatiladi · Model: mavsumiy vaqt qatori · 90% ishonch oralig'i</div></div><div class="ch" id="ch-fc"></div>`, legend([{ n: 'Haqiqiy', c: 'var(--primary)' }, { n: 'Prognoz', c: 'var(--purple)', t: 'dash' }]))}
      ${card('a-short', `<span class="card-ic orange">${ic('wallet', 18, 2.2)}</span>Mablag' yetishmovchiligi xavfi <small>prognoz · dekabr–mart</small>`, this.shortHTML(), `<span class="badge b-purple nodot">Taxminiy</span>`)}
    </div>
    ${card('a-flow', "Pul oqimi zanjiri: manbadan yakuniy sarfgacha <small>SH-2026/417 misolida</small>", `<div class="flow">${flow.map((f, i) => `<div class="fnode"><div class="fbox ${f[3]}"><small>${f[0]}</small><b>${f[1]}</b><span>${f[2]}</span></div>${i < flow.length - 1 ? `<div class="farrow">${ic('arrowr', 16)}</div>` : ''}</div>`).join('')}</div>
      <div class="grid g-11" style="margin-top:6px"><div class="chain">${checks.slice(0, 6).map(c => this.chk(c)).join('')}</div><div class="chain">${checks.slice(6).map(c => this.chk(c)).join('')}</div></div>
      <div class="note danger" style="margin-top:10px">${ic('alert', 16)}<div>Zanjirning <b>7-bosqichida</b> uzilish: to'lov 100% amalga oshirilgan, ammo tovar qabul qilinganligi va omborga kirim qilinganligi tasdiqlanmagan. Holat reviziyaga yuborildi: <b>RV-2026-0371</b>.</div></div>`, `<button class="btn btn-sm" data-go="audit">Reviziyada ochish ${ic('chevr', 13)}</button>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  chk(c) { const m = [['xc', 'bad-c', "Yo'q"], ['checkc', 'ok-c', 'Ha'], ['clock', 'warn-c', 'Kutilmoqda']][c[1]]; return `<div class="chain-i ${c[1] === 0 ? 'bad' : ''}"><span class="${m[1]}">${ic(m[0], 16)}</span><span>${c[0]}</span><b class="${m[1]}" style="font-size:calc(12px * var(--fs, 1))">${m[2]}</b></div>`; },
  /* Mablag' yetishmovchiligi: barcha quyi tashkilotlar (hududlar), kamayish tartibida; yetishmovchilik yo'q bo'lsa — yashil */
  shortHTML() {
    const rows = REGIONS.map(r => { const s = this.SHORT[r.id] || [0, 0]; return { r, v: s[0], n: s[1] }; }).sort((a, b) => b.v - a.v || a.r.n.localeCompare(b.r.n));
    const mx = Math.max(...rows.map(x => x.v)), tot = sum(rows.map(x => x.v)), bad = rows.filter(x => x.v > 0);
    const lv = v => v >= 3 ? ['danger', 'b-crit', 'Kritik'] : v >= 1.5 ? ['orange', 'b-high', 'Yuqori'] : ['warning', 'b-mid', "O'rta"];
    return `<div class="sh-sum"><div class="sh-st"><span>Jami kutilayotgan</span><b style="color:var(--danger)">${fmt(tot)}<small>mlrd</small></b></div><div class="sh-st"><span>Xavfdagi hududlar</span><b style="color:var(--orange)">${bad.length}<small>/ ${rows.length}</small></b></div><div class="sh-st"><span>Ta'minlangan</span><b style="color:var(--success)">${rows.length - bad.length}<small>hudud</small></b></div></div>
      <div class="sh-scroll card-b"><table class="tbl cmp2 an-tbl sh-tbl"><thead><tr><th>Quyi tashkilot</th><th style="width:44%">Yetishmovchilik</th><th>Holat</th></tr></thead><tbody>
      ${rows.map(x => { if (!x.v) return `<tr class="sh-ok"><td class="cmp-m"><div class="an-m"><span class="cmp-m-ic" style="color:var(--success);background:var(--success-soft)">${ic('checkc', 15, 2.2)}</span><div><span class="t-main">${x.r.n}</span><div class="t-sub">${fmt0(x.r.org)} ta tashkilot to'liq ta'minlangan</div></div></div></td><td><div class="cmp-cell"><span class="cmp-bar"><i style="width:100%;background:var(--success)"></i></span><b style="color:var(--success);min-width:64px">Yo'q</b></div></td><td><span class="badge b-low">Ta'minlangan</span></td></tr>`;
        const [c, b, t] = lv(x.v);
        return `<tr><td class="cmp-m"><div class="an-m"><span class="cmp-m-ic" style="color:var(--${c});background:var(--${c}-soft)">${ic('alert', 15, 2.2)}</span><div><span class="t-main">${x.r.n}</span><div class="t-sub">${x.n} ta tashkilotda xavf</div></div></div></td><td class="${c === 'danger' ? 'dv-d' : 'dv-w'}"><div class="cmp-cell"><span class="cmp-bar"><i style="width:${Math.max(6, x.v / mx * 100)}%;background:var(--${c})"></i></span><b style="color:var(--${c});min-width:64px">${fmt(x.v)} mlrd</b></div></td><td><span class="badge ${b}">${t}</span></td></tr>`; }).join('')}
      </tbody></table></div>`;
  },
  /* KPI: tanlangan mavzu indikatorlari (Tashkilotlar taqqoslash kartochkalari uslubida) */
  kpiDraw() {
    const t = this.KPI_T[this.kt], met = t.items.filter(this.kpiMet).length;
    $$('#ktTabs .kt-tab').forEach(b => { const on = +b.dataset.ti === this.kt; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $('#ktMeta').innerHTML = `${ic(t.icon, 14, 2.2)} <b>${t.n}</b> · ${t.items.length} ta ko'rsatkich · <span style="color:var(--success)">${met} tasi maqsadda</span>`;
    $('#ktInds').innerHTML = t.items.map((k, i) => {
      const ok = this.kpiMet(k), pg = Math.min(100, k[4] === 'up' ? k[1] / k[3] * 100 : k[3] / k[1] * 100), du = k[2] === '%' ? ' p.p.' : ' ' + k[2];
      return `<div class="cmp-tile kt-tile" style="background:linear-gradient(135deg, ${CMP_GRAD[(i + this.kt) % CMP_GRAD.length][0]}, ${CMP_GRAD[(i + this.kt) % CMP_GRAD.length][1]});--d:${i * 40}ms">
        <div class="cmp-tile-top"><span class="cmp-tile-ic">${ic(k[6], 20, 2)}</span><span class="cmp-delta" title="O'tgan davrga nisbatan">${ic(k[5] >= 0 ? 'tup' : 'tdown', 12, 2.6)}${k[5] > 0 ? '+' : ''}${axFmt(k[5])}${du}</span></div>
        <div class="cmp-tile-v"><b>${axFmt(k[1])}<small>${k[2]}</small></b><span class="kt-name" title="${esc(k[0])}">${k[0]}</span></div>
        <div class="kt-goal"><span>Maqsad: ${k[4] === 'up' ? '≥' : '≤'} ${axFmt(k[3])} ${k[2]}</span><em class="${ok ? 'ok' : 'bad'}">${ic(ok ? 'check' : 'alert', 11, 2.8)}${ok ? 'Erishildi' : 'Past'}</em></div>
        <div class="kt-pb"><i style="width:${pg}%"></i></div>
        ${cmpWave(t.n + k[0])}</div>`;
    }).join('');
    const ind = $('#ktInds'); ind.scrollTop = 0; cbEdge(ind);
    const tabs = $('#ktTabs'), b = tabs.querySelector('.kt-tab.on');
    if (b) tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  },
  mount() {
    this.regs();
    $('#regSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; this.m = b.dataset.m; $$('#regSeg button').forEach(x => x.classList.toggle('on', x === b)); CHARTS.length = 0; this.regs(); this.fc(); };
    this.fc();
    this.kpiDraw();
    $('#ktTabs').onclick = e => { const b = e.target.closest('[data-ti]'); if (!b || +b.dataset.ti === this.kt) return; this.kt = +b.dataset.ti; this.kpiDraw(); };
    $$('#a-kpi [data-kt]').forEach(b => b.onclick = () => $('#ktTabs').scrollBy({ left: +b.dataset.kt * 280, behavior: 'smooth' }));
    const tabs = $('#ktTabs'), edge = () => { const w = tabs.closest('.kt-wrap'); w.classList.toggle('at-s', tabs.scrollLeft < 4); w.classList.toggle('at-e', tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 4); };
    tabs.addEventListener('scroll', edge, { passive: true }); edge();
    /* Sichqoncha g'ildiragi bilan mavzular qatorini gorizontal aylantirish */
    tabs.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && tabs.scrollWidth > tabs.clientWidth) { e.preventDefault(); tabs.scrollBy({ left: e.deltaY }); } }, { passive: false });
  },
  regs() {
    const m = this.m, rs = REGIONS.slice().sort((a, b) => b[m] - a[m]);
    const col = { ih: 'var(--purple)', xr: 'var(--orange)', debt: 'var(--warning)', use: 'var(--success)' }[m];
    chart('ch-reg', barChart, { height: 270, labels: rs.map(r => r.s), full: rs.map(r => r.n), labels_on: true, lfmt: v => fmt0(v), series: [{ name: { ih: 'Ish haqi fondi, mlrd', xr: 'Xaridlar, mlrd', debt: 'Qarzdorlik, mlrd', use: "O'zlashtirish, %" }[m], data: rs.map(r => r[m]), color: col }] });
    const per = r => m === 'use' ? r.use : r[m] / r.org, avg = m === 'use' ? sum(REGIONS.map(r => r.use)) / 14 : sum(REGIONS.map(r => r[m])) / TOT_ORG;
    const rows = REGIONS.map(r => ({ r, d: (per(r) / avg - 1) * 100 })).sort((a, b) => Math.abs(b.d) - Math.abs(a.d)), mx = Math.abs(rows[0].d) || 1;
    /* Taqqoslash sahifasi uslubida: ikonka, chiziqli katak, og'ish darajasiga qarab rang */
    $('#regTbl').innerHTML = `<table class="tbl cmp2 an-tbl"><thead><tr><th>Hudud</th><th style="width:46%">Og'ish</th></tr></thead><tbody>${rows.map(x => {
      const a = Math.abs(x.d), dv = a > 25 ? 'd' : a > 15 ? 'w' : '', c = dv === 'd' ? 'danger' : dv === 'w' ? 'warning' : 'primary', rc = RISK[riskLvl(x.r.risk)].c;
      return `<tr><td class="cmp-m"><div class="an-m"><span class="cmp-m-ic reg" style="color:var(--${rc});background:var(--${rc}-soft)">${x.r.s}</span><div><span class="t-main">${shortReg(x.r.n)}</span><div class="t-sub an-st ${a > 15 ? (dv === 'd' ? 'crit' : 'mid') : 'ok'}" ${a > 15 ? `title="Og'ish sababi tekshirilmoqda"` : ''}>${a > 15 ? 'Tekshiruvda' : "Me'yorda"}</div></div></div></td><td class="${dv ? 'dv-' + dv : ''}"><div class="cmp-cell"><span class="cmp-bar"><i style="width:${Math.max(6, a / mx * 100)}%;background:var(--${c})"></i></span><b>${x.d > 0 ? '+' : ''}${fmt(x.d)}%</b></div></td></tr>`; }).join('')}</tbody></table>`;
  },
  fc() {
    const act = [2380.2, 2402.5, 2431.8, 2455.4, 2478.9, 2502.6, 2519.3, 2533.1, 2548.8, 2562.4, 2578.9].map(v => +(v / 10.4).toFixed(1));
    const fcv = [null, null, null, null, null, null, null, null, null, null, act[10], 271.8, 252.6, 255.1, 258.4];
    chart('ch-fc', lineChart, { height: 330, min: 200, labels: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek', 'Yan 27', 'Fev 27', 'Mar 27'], marker: 10, markerLabel: 'Bugun',
      band: { lo: fcv.map(v => v && +(v * .965).toFixed(1)), hi: fcv.map(v => v && +(v * 1.035).toFixed(1)), color: 'var(--purple)' },
      series: [{ name: 'Haqiqiy', data: act.concat([null, null, null, null]), color: 'var(--primary)', area: true }, { name: 'Prognoz', data: fcv, color: 'var(--purple)', dash: true }] });
  },
};

/* ===================== 4. Reviziya ===================== */
/* Toifalar va xavf darajasi: interaktiv doira, toifalar ro'yxati va xavf kartochkalari */
const RISK_LV = [{ k: 'crit', v: 37, icon: 'alert' }, { k: 'high', v: 142, icon: 'zap' }, { k: 'mid', v: 468, icon: 'info' }, { k: 'low', v: 637, icon: 'checkc' }];
function catRiskBlock() {
  const tot = sum(CATS.map(c => c.v)), mx = Math.max(...CATS.map(c => c.v)), rt = sum(RISK_LV.map(r => r.v)), rmx = Math.max(...RISK_LV.map(r => r.v));
  const S = 230, sw = 30, r = S / 2 - sw / 2 - 10, C = 2 * Math.PI * r; let acc = 0;
  const segs = CATS.map((c, i) => { const len = c.v / tot * C; const el = `<circle class="rc-seg" data-ci="${i}" cx="${S / 2}" cy="${S / 2}" r="${r}" fill="none" style="stroke:${c.c};--d:${i * 60}ms" stroke-dasharray="${Math.max(0, len - 3)} ${C}" stroke-dashoffset="${-acc}" transform="rotate(-90 ${S / 2} ${S / 2})"><title>${c.n}: ${fmt0(c.v)}</title></circle>`; acc += len; return el; }).join('');
  return `<div class="rc-wrap" id="rcWrap">
    <div class="rc-donut"><svg viewBox="0 0 ${S} ${S}" width="${S}" height="${S}"><circle cx="${S / 2}" cy="${S / 2}" r="${r}" fill="none" style="stroke:var(--surface-3)" stroke-width="${sw}"/>${segs}</svg><div class="rc-center" id="rcCenter"></div></div>
    <div class="rc-list">${CATS.map((c, i) => `<button class="rc-row" data-ci="${i}" style="--c:${c.c}"><i></i><span class="rc-n">${c.n}</span><span class="rc-bar"><b style="width:${c.v / mx * 100}%"></b></span><span class="rc-v">${fmt0(c.v)}</span><span class="rc-p">${fmt(c.v / tot * 100)}%</span></button>`).join('')}</div>
    <div class="rc-risk">
      <div class="rc-sub">Xavf darajasi bo'yicha taqsimot</div>
      <div class="rc-stack">${RISK_LV.map(x => `<i data-rk="${x.k}" style="width:${x.v / rt * 100}%;background:var(--${RISK[x.k].c})" title="${RISK[x.k].t}: ${fmt0(x.v)}"></i>`).join('')}</div>
      ${RISK_LV.map(x => `<button class="rc-rk" data-rk="${x.k}" style="--c:var(--${RISK[x.k].c});--cs:var(--${RISK[x.k].c}-soft)"><span class="rc-rk-ic">${ic(x.icon, 17, 2.2)}</span><span class="rc-rk-t"><b>${RISK[x.k].t}</b><small>${fmt(x.v / rt * 100)}% ulush</small></span><span class="rc-rk-bar"><b style="width:${x.v / rmx * 100}%"></b></span><span class="rc-rk-v">${fmt0(x.v)}</span></button>`).join('')}
    </div>
  </div>`;
}
PAGES.audit = {
  sections: [['r-active', 'Faol reviziya'], ['r-qa', 'SI savol-javob jarayoni'], ['r-find', 'Aniqlangan kamchiliklar'], ['r-cat', 'Toifalar va xavf']],
  flt: 'all', cat: null,
  render() {
    const K = [
      { l: 'Faol reviziyalar', v: '4', u: 'ta', d: 33.3, tone: 'neu', c: 'primary', icon: 'clip', note: "o'tgan oyga", sp: walk(14, 20, 6, .8) },
      { l: 'Aniqlangan kamchiliklar', v: '1 284', u: 'ta', d: 9.8, tone: 'bad', c: 'danger', icon: 'alert', note: "o'tgan oyga", sp: walk(14, 30, 10, 1) },
      { l: 'Moliyaviy tafovut', v: '48.7', u: "mlrd so'm", d: 12.4, tone: 'bad', c: 'orange', icon: 'coins', note: "o'tgan oyga", sp: walk(14, 30, 10, 1) },
      { l: 'Bartaraf etildi', v: '62', u: '%', d: 7.5, tone: 'good', c: 'success', icon: 'checkc', note: "o'tgan oyga", sp: walk(14, 20, 6, 1.1) },
    ];
    const qa = [['Xodimlar soni', '312 → 318 (+1.9%)', 'ok'], ['Shtat jadvalidagi o\'zgarishlar', "O'zgarish yo'q (05.01.2026)", 'ok'], ['Yangi qabul qilinganlar', '9 nafar', 'ok'], ["Ishdan bo'shatilganlar", "3 nafar · 1 nafarga keyin ham to'lov", 'warn'], ['Ish haqi stavkalari', "O'zgarmagan", 'ok'], ['Ustama va mukofotlar', "+64% · 4 buyruqdan 2 tasi yo'q", 'bad'], ["Qo'shimcha ish vaqti", '+38% · 27 xodimda tabel mos emas', 'bad'], ["O'tgan yil bilan solishtirish", '2025: +4.2%', 'info'], ["Buxgalteriya va to'lovlar", '2 ta takroriy vedomost', 'bad']];
    const qi = { ok: ['checkc', 'ok-c'], warn: ['alert', 'warn-c'], bad: ['xc', 'bad-c'], info: ['info', 'info-c'] };
    return `${pageHead('clip', 'Avtomatlashtirilgan reviziya', "SI mustaqil savol shakllantiradi, dalil izlaydi va kamchiliklarni asoslaydi", `<button class="btn" data-toast="Reviziya jadvali: har oyning 1-sanasida avtomatik (demo)">${ic('cal', 16)} Jadval</button><button class="btn btn-p" data-newaudit>${ic('plus', 16)} Yangi reviziya</button>`)}
    <div class="grid g-kpi">${K.map(kpi).join('')}</div>
    <div class="grid g-11">
      ${card('r-active', "Toshkent viloyati — to'liq reviziya", `<div style="display:flex;gap:6px;flex-wrap:wrap;margin:-4px 0 12px"><span class="tag">${ic('pin', 12)} 584 ta quyi tashkilot</span><span class="tag">${ic('cal', 12)} 2026 yan–okt</span><span class="tag">${ic('clock', 12)} Boshlandi: 25.11 09:12</span><span class="tag">${ic('sparkles', 12)} 12 yo'nalish</span></div>
        <div style="display:flex;justify-content:space-between;font-size:calc(12.5px * var(--fs, 1));margin-bottom:6px"><b>Umumiy jarayon</b><b style="color:var(--primary)">68%</b></div><div class="pb" style="height:8px;margin-bottom:12px"><i style="width:68%"></i></div>
        <div class="plan">${AUDIT_PLAN.map((p, i) => `<div class="plan-i p-${p[2]}"><span class="st ${p[2]}">${p[2] === 'done' ? ic('check', 14, 2.6) : p[2] === 'run' ? '<span class="spin"></span>' : i + 1}</span><span>${p[0]}</span><span class="r">${p[1]}</span></div>`).join('')}</div>`,
        `<span class="badge b-info">Jarayonda</span><button class="btn btn-sm" data-toast="Reviziya to'xtatildi (demo)">${ic('pause', 13)}</button>`)}
      ${card('r-qa', `${ic('sparkles', 16)} SI savol-javob jarayoni`, `<div class="qa-q">${ic('help', 18)}<span>"3-son quyi tashkilotda 2026-yil davomida ish haqi fondi 23% oshishiga nima sabab bo'lgan?"</span></div>
        <div class="sub-t" style="margin:10px 0 2px">SI javob izlash uchun quyidagilarni tekshirdi:</div>
        ${qa.map(s => `<div class="qa-step"><span class="${qi[s[2]][1]}">${ic(qi[s[2]][0], 16)}</span><span>${s[0]}</span><span class="res ${qi[s[2]][1]}">${s[1]}</span></div>`).join('')}
        <div class="note info" style="margin-top:12px">${ic('arrowr', 16)}<div><b>Yangi savol shakllantirildi:</b> "Mukofot buyrug'i mavjud bo'lmagan to'lovlarni kim tasdiqlagan?" — <i>tekshirilmoqda…</i></div></div>
        <div class="note warn" style="margin-top:8px">${ic('alert', 16)}<div><b>Oraliq xulosa:</b> o'sish shtat o'zgarishi bilan asoslanmagan. Asosiy omillar: buyruqsiz mukofotlar (~61%), qo'shimcha ish vaqti (~27%), takroriy hisoblash (~12%). <b>Holat: qo'shimcha tekshiruv talab etiladi</b> — qonunbuzilish sifatida tasdiqlanmagan.</div></div>`, `<span class="badge b-purple nodot">Agent · 9 qadam</span>`)}
    </div>
    <div class="grid">
      ${card('r-find', 'Aniqlangan kamchiliklar', `<div id="catFlt"></div><div class="tbl-w" id="findTbl"></div>`, `<div class="filter-chips" id="fChips">${[['all', 'Barchasi'], ['crit', 'Kritik'], ['high', 'Yuqori'], ['mid', "O'rta"], ['low', 'Past']].map(([k, t]) => `<button class="fchip ${k === this.flt ? 'on' : ''}" data-f="${k}">${t}</button>`).join('')}</div>`)}
      ${card('r-cat', `<span class="card-ic">${ic('pie', 18, 2.2)}</span>Toifalar va xavf darajasi <small>bosing — jadval filtrlanadi</small>`, catRiskBlock(), `<button class="btn btn-sm" id="rcReset" hidden>${ic('x', 13)} Filtrni tozalash</button>`)}
    </div>`;
  },
  mount() {
    this.table();
    $('#fChips').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; this.setRisk(b.dataset.f); };
    /* Toifalar doirasi va ro'yxati: sichqoncha bilan ajratish, bosish bilan filtrlash */
    const wrap = $('#rcWrap'), center = $('#rcCenter'), tot = sum(CATS.map(c => c.v));
    const showCenter = i => {
      const c = CATS[i];
      center.innerHTML = i == null ? `<b>${fmt0(tot)}</b><span>kamchilik</span><em>8 ta toifa</em>` : `<b style="color:${c.c}">${fmt0(c.v)}</b><span>${c.n}</span><em>${fmt(c.v / tot * 100)}% ulush</em>`;
    };
    const hl = i => {
      wrap.classList.toggle('hl', i != null);
      $$('#rcWrap [data-ci]').forEach(el => el.classList.toggle('on', +el.dataset.ci === i));
      showCenter(i);
    };
    this.hlCat = () => hl(this.cat);
    wrap.addEventListener('mouseover', e => { const t = e.target.closest('[data-ci]'); if (t) hl(+t.dataset.ci); });
    wrap.addEventListener('mouseleave', () => hl(this.cat));
    wrap.addEventListener('focusin', e => { const t = e.target.closest('[data-ci]'); if (t) hl(+t.dataset.ci); });
    wrap.addEventListener('click', e => {
      const t = e.target.closest('[data-ci]'), r = e.target.closest('[data-rk]');
      if (t) { const i = +t.dataset.ci; this.cat = this.cat === i ? null : i; this.table(); hl(this.cat); this.jump(this.cat == null ? 'Toifa filtri olib tashlandi' : `Jadval: ${CATS[i].n}`); }
      if (r) { this.setRisk(this.flt === r.dataset.rk ? 'all' : r.dataset.rk); this.jump(this.flt === 'all' ? 'Xavf filtri olib tashlandi' : `Jadval: ${RISK[this.flt].t} xavf`); }
    });
    $('#rcReset').onclick = () => { this.cat = null; this.setRisk('all'); hl(null); };
    hl(this.cat);
    requestAnimationFrame(() => wrap.classList.add('in'));
  },
  setRisk(k) {
    this.flt = k;
    $$('#fChips .fchip').forEach(x => x.classList.toggle('on', x.dataset.f === k));
    this.table();
  },
  jump(msg) { toast(msg, 'filter'); scrollToEl($('#r-find')); },
  table() {
    const rows = FINDINGS.filter(f => (this.flt === 'all' || f.risk === this.flt) && (this.cat == null || f.cat === CATS[this.cat].n));
    /* Faol filtrlar: jadval ustida yorliq, kartochkada belgilar */
    const cf = $('#catFlt');
    if (cf) cf.innerHTML = this.cat == null ? '' : `<div class="rc-active" style="--c:${CATS[this.cat].c}"><i></i>Toifa: <b>${CATS[this.cat].n}</b><button title="Toifa filtrini olib tashlash" data-catclear>${ic('x', 13, 2.4)}</button></div>`;
    const cc = $('[data-catclear]'); if (cc) cc.onclick = () => { this.cat = null; this.table(); if (this.hlCat) this.hlCat(); };
    $$('#rcWrap [data-rk]').forEach(b => b.classList.toggle('sel', b.dataset.rk === this.flt));
    $$('#rcWrap [data-ci]').forEach(el => el.classList.toggle('sel', +el.dataset.ci === this.cat));
    const rr = $('#rcReset'); if (rr) rr.hidden = this.cat == null && this.flt === 'all';
    if (!rows.length) { $('#findTbl').innerHTML = `<div class="rc-empty">${ic('search', 20)}<b>Bu filtr bo'yicha kamchilik topilmadi</b><span>Ro'yxatda faqat eng muhim namunalar ko'rsatilgan — boshqa toifa yoki xavf darajasini tanlang.</span></div>`; return; }
    const stB = s => ({ 'Tekshiruvda': 'b-info', 'Javob kutilmoqda': 'b-mid', 'Ijroda': 'b-purple', 'Bartaraf etildi': 'b-low' }[s]);
    $('#findTbl').innerHTML = `<table class="tbl"><thead><tr><th>ID</th><th>Kamchilik</th><th>Toifa</th><th>Xavf</th><th class="num">Summa, mln</th><th>Maqom</th></tr></thead><tbody>${rows.map(f => `<tr class="click" data-fid="${f.id}"><td class="mono">${f.id}</td><td><div class="t-main">${f.title}</div><div class="t-sub">${f.reg} · ${f.org} · ${f.date}</div></td><td><span class="tag">${f.cat}</span></td><td>${riskBadge(f.risk)}</td><td class="num">${f.sum ? fmt(f.sum) : '—'}</td><td><span class="badge ${stB(f.st)}">${f.st}</span></td></tr>`).join('')}</tbody></table>`;
    $$('#findTbl [data-fid]').forEach(tr => tr.onclick = () => openFinding(FINDINGS.find(f => f.id === tr.dataset.fid)));
  },
};
function openFinding(f) {
  const fields = [['Kamchilik nomi', f.title], ['Tashkilot va hudud', `${f.org}, ${f.reg}`], ['Operatsiya turi', f.dir], ['Operatsiya sanasi', f.date], ['Hujjat raqami / ID', `<span class="mono">${f.doc}</span>`], ['Aniqlangan summa', f.sum ? fmt(f.sum) + " mln so'm" : '—'], ['Batafsil tavsif', f.desc], ['Aniqlash asosi (ma\'lumotlar)', f.basis], ['Tegishli norma', `${f.norm} <a class="sub-t" style="color:var(--primary);cursor:pointer" data-go="legal">→ ochish</a>`], ['Ehtimoliy sabab', f.cause], ["Moliyaviy va tashkiliy oqibat", f.effect], ['Tavsiya etiladigan chora', f.action], ["Mas'ul bo'lim / ijrochi", f.who], ['Joriy maqom', `<span class="badge b-info">${f.st}</span>`]];
  openDrawer(`${drHead(f.title, f.id + ' · ' + f.cat, `<div style="display:flex;gap:6px;margin-top:8px">${riskBadge(f.risk)}<span class="tag">${f.dir}</span></div>`)}
    <div class="dr-b">
      <div class="note warn">${ic('shield', 16)}<div>Bu <b>shubhali holat</b>. SI dalillarni to'pladi va muqobil izohlarni tekshirdi, ammo yakuniy baho mas'ul revizor tomonidan beriladi.</div></div>
      <div>${fields.map(x => `<div class="fld"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>
      <div><div class="sec-t" style="margin-bottom:6px">${ic('db', 14)} Dalillar</div>${['Asosiy yozuv: ' + f.doc, "Bog'liq bank to'lovlari: 2 ta", 'Audit jurnali: yaratish/tasdiqlash izlari', 'Tarixiy solishtirish: 2024–2026'].map(d => `<div class="rule">${ic('file', 14)}<span>${d}</span></div>`).join('')}</div>
      <div><div class="sec-t" style="margin-bottom:6px">${ic('help', 14)} Tekshirilgan muqobil izohlar</div>${["Qonuniy qayta hisob-kitob (buyruq bor-yo'qligi) — tasdiqlanmadi", "Avvalgi davr tuzatishi — tasdiqlanmadi", "Texnik takrorlanish (bekor qilingan yozuv) — tekshirilmoqda"].map(d => `<div class="rule">${ic('checkc', 14)}<span>${d}</span></div>`).join('')}</div>
    </div>
    <div class="dr-f"><button class="btn btn-p" data-toast="Nazorat kartochkasi yaratildi, mas'ulga xabarnoma yuborildi (demo)">${ic('listcheck', 15)} Nazorat kartochkasi</button><button class="btn" data-go="audit/review">${ic('checkc', 15)} Revizor qarori</button><button class="btn" data-go="chat">${ic('sparkles', 15)} AI'dan so'rash</button><button class="btn" data-toast="Dalolatnoma PDF tayyorlandi (demo)">${ic('download', 15)} PDF</button></div>`);
}
function newAuditModal() {
  openModal(`${drHead('Yangi reviziya topshirig\'i', 'SI topshiriqni yo\'nalishlarga ajratadi va mustaqil tekshiradi')}
    <div class="dr-b">
      <div class="grid g-11" style="margin-top:0"><label class="form-r">Hudud<select><option>Toshkent viloyati</option>${REGIONS.map(r => `<option>${r.n}</option>`).join('')}</select></label>
      <label class="form-r">Davr<select><option>2026 yanvar – oktabr</option><option>2026 III chorak</option><option>2025 yil</option></select></label></div>
      <div class="form-r">Tekshiruv yo'nalishlari<div class="checks">${['Xarajatlar', 'Ish haqi', 'Xaridlar', 'Qarzdorliklar', "Bank-G'azna", 'Buxgalteriya', 'Pensiya', 'TMZ va asosiy vositalar', 'Qonunchilikka muvofiqlik'].map((c, i) => `<label><input type="checkbox" ${i < 6 || i === 8 ? 'checked' : ''}>${c}</label>`).join('')}</div></div>
      <label class="form-r">Topshiriq matni (tabiiy tilda)<textarea>Toshkent viloyatidagi barcha quyi tashkilotlarning 2026-yil yanvar–oktabr oylaridagi moliyaviy faoliyatini to'liq reviziya qil. Barcha xarajatlar, ish haqi, xaridlar, qarzdorliklar va buxgalteriya operatsiyalarini tekshir. Qonunchilikka nomuvofiqliklar, moliyaviy xavflar va boshqa kamchiliklarni aniqlab, dalillari bilan hisobot tayyorla.</textarea></label>
      <div class="note info">${ic('shield', 16)}<div>SI faqat o'qish huquqi bilan ishlaydi. Natijalar mas'ul revizor tasdig'idan keyin rasmiy hujjatga aylanadi.</div></div>
    </div>
    <div class="dr-f" style="justify-content:flex-end"><button class="btn" data-close>Bekor qilish</button><button class="btn btn-p" id="startAudit">${ic('play', 15)} Reviziyani boshlash</button></div>`);
  $('#startAudit').onclick = () => { closeModal(); toast("Reviziya boshlandi: 12 ta yo'nalish navbatga qo'yildi", 'play'); };
}

/* ===================== 5. Monitoring ===================== */
const ALERT_T = [
  ['crit', 'Xodimga takroriy ish haqi hisoblandi', 'Ish haqi', 18.4], ['high', 'Bir xil hisobvaraq-faktura qayta kiritildi', "Bank-G'azna", 46.2],
  ['high', 'Xarid summasi belgilangan limitdan oshdi', 'Xaridlar', 312], ['crit', 'Yetkazib beruvchi bilan ehtimoliy aloqadorlik', 'Xaridlar', 1240],
  ['mid', "Shartnoma va to'lov summalari mos kelmadi", "Bank-G'azna", 12.7], ['mid', "Hujjatlar to'liq rasmiylashtirilmagan", 'Hujjat', 0],
  ['mid', "Operatsiya noto'g'ri hisobvaraqqa yozildi", 'Buxgalteriya', 8.3], ['high', "Mablag'ning maqsadsiz ishlatilishi ehtimoli", 'Budjet', 96.5],
  ['low', "Xodim hisob-kitoblari noodatiy ko'paydi", 'Ish haqi', 4.1], ['mid', 'Qisqa muddatda bir xil turdagi 14 ta operatsiya', 'Xaridlar', 88],
  ['low', 'Hisobot summasi birlamchi hujjat bilan mos emas', 'E-Hisobot', 2.6],
];
/* Nazorat qoidalari: [id, nomi, yo'nalish, tavsif, chegara] */
const MON_RULES = [
  ['XR-021', 'Chegara yaqinidagi summalar', 'Xaridlar', "Xarid summasi tanlov chegarasidan 2–6% past va 30 kun ichida takrorlanadi", 'chegara −6%…0%'],
  ['IH-004', 'Takroriy hisoblash', 'Ish haqi', "Bir xodimga bir davr uchun ikki va undan ortiq hisoblash", '1 davr × 2+ hisob'],
  ['BG-012', 'Takroriy hisobvaraq-faktura', "Bank-G'azna", "Raqami, sanasi va summasi bir xil hisobvaraq-faktura qayta kiritilgan", "to'liq moslik"],
  ['BX-007', "Noto'g'ri hisobvaraq", 'Buxgalteriya', "Operatsiya turi va qo'llangan subschyot mos emas", 'schyotlar rejasi'],
  ['BJ-003', 'Limitdan oshish', 'Budjet', "Xarajat tasdiqlangan smeta moddasi limitidan oshadi", 'limit 100%+'],
  ['HJ-002', "Hujjat to'liq emas", 'Hujjat', "Operatsiyaga birlamchi hujjat biriktirilmagan", '0 ta ilova'],
  ['EH-005', 'Hisobot va hujjat tafovuti', 'E-Hisobot', "Hisobot summasi birlamchi hujjatlar yig'indisidan farq qiladi", "tafovut > 0.5%"],
];
const ruleOf = dir => (MON_RULES.find(r => r[2] === dir) || MON_RULES[0])[0];
const MON_ST = { new: ['Yangi', 'b-info'], sent: ["Yo'naltirildi", 'b-purple'], check: 'Tekshiruvda', hold: ['Ushlab turilgan', 'b-crit'], closed: ['Yopildi', 'b-low'] };
MON_ST.check = ['Tekshiruvda', 'b-mid'];
const MON_WHO = ['Tashkilot bosh buxgalteri', "Hududiy moliya bo'limi", 'Revizor B. Xolmatov', 'Xavfsizlik xizmati'];
const MON = { alerts: null, n: 4120, rules: {}, chan: { bell: [1, 1284, "E-Moliya ichidagi bildirishnoma", 'bell'], mail: [1, 312, 'Elektron pochta', 'mail'], msg: [1, 96, 'Ichki messenjer', 'msg'], dash: [1, 229, 'Boshqaruv paneli', 'dash'] }, counts: { crit: 7, high: 23, mid: 58, low: 141 }, lvl: 'all', st: 'all', paused: false, fired: {} };
MON_RULES.forEach((r, i) => { MON.rules[r[0]] = true; MON.fired[r[0]] = [64, 41, 37, 29, 18, 15, 11][i]; });
const mkAlert = t => {
  let T, k = 0;
  do { T = ALERT_T[Math.floor(rnd() * ALERT_T.length)]; k++; } while (!MON.rules[ruleOf(T[2])] && k < 30);
  if (!MON.rules[ruleOf(T[2])]) return null;
  const r = REGIONS[Math.floor(rnd() * 14)];
  return { id: 'A-' + (++MON.n), risk: T[0], title: T[1], dir: T[2], sum: T[3], reg: r.n, org: ORG_TYPES[Math.floor(rnd() * ORG_TYPES.length)], time: t, rule: ruleOf(T[2]), st: 'new', unread: true, log: [[t, 'Qoida ishga tushdi: ' + ruleOf(T[2]) + ' · operatsiya tasdiqlashga yuborilgan']] };
};
const nowHM = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
PAGES.monitoring = {
  sections: [['m-lvl', 'Xavf darajalari'], ['m-flow', 'Operatsiyalar oqimi'], ['m-feed', 'Jonli ogohlantirishlar'], ['m-rules', 'Faol qoidalar'], ['m-chan', 'Xabar kanallari']],
  render() {
    const lv = [['crit', "Mablag' yo'qotilishi, yirik takroriy to'lov, jiddiy huquqiy nomuvofiqlik"], ['high', "Sezilarli tafovut, shubhali xarid, manfaatlar to'qnashuvi ehtimoli"], ['mid', 'Takrorlanuvchi xatolar, muddat buzilishi, nomuvofiqliklar'], ['low', "Texnik va rasmiylashtirish kamchiliklari"]];
    return `${pageHead('activity', 'Real vaqt monitoringi', "Operatsiya yaratilganda, o'zgartirilganda, tasdiqlanganda va to'lovga yuborilganda tekshiriladi", `<span class="badge ${MON.paused ? 'b-mid' : 'b-low'}" id="liveBadge" style="height:38px;padding:0 14px">${MON.paused ? ic('pause', 13) + ' To\'xtatilgan' : '<i class="live"></i> Jonli · kechikish 2.1 s'}</span><button class="btn" id="markRead">${ic('check', 15)} Hammasini ko'rildi</button><button class="btn" id="pauseFeed">${MON.paused ? ic('play', 15) + ' Davom ettirish' : ic('pause', 15) + " To'xtatish"}</button>`)}
    <div class="grid g-4" id="m-lvl">${lv.map(l => `<button class="card lvl lvl-btn ${MON.lvl === l[0] ? 'on' : ''}" data-lvl="${l[0]}" style="border-top-color:var(--${RISK[l[0]].c});text-align:left" title="Lentani shu daraja bo'yicha filtrlash"><div style="display:flex;justify-content:space-between;align-items:center">${riskBadge(l[0])}<span class="sub-t">bugun</span></div><div class="kpi-v" style="margin:8px 0 4px" id="lv-${l[0]}">${MON.counts[l[0]]}</div><div class="sub-t">${l[1]}</div><div class="lvl-hint">${MON.lvl === l[0] ? 'Filtr yoqilgan · bosib bekor qiling' : "Bosing — faqat shu daraja"}</div></button>`).join('')}</div>
    <div class="grid g-21">
      ${card('m-flow', "Operatsiyalar oqimi <small>so'nggi 30 daqiqa, daqiqasiga</small>", `<div class="ch" id="ch-ops"></div>`, legend([{ n: 'Tekshirilgan operatsiyalar', c: 'var(--primary)' }, { n: 'Belgilangan (xavfli)', c: 'var(--danger)' }]))}
      ${card('m-rules', "Eng ko'p ishga tushgan qoidalar <small>bugun · bosing</small>", `<div id="ruleList"></div><div class="sub-t" style="margin-top:10px">Faol nazorat qoidalari: <b style="color:var(--text)" id="ruleCnt">1 146</b> · statistik anomaliya modellari: <b style="color:var(--text)">38</b></div>`)}
    </div>
    <div class="grid g-21">
      ${card('m-feed', 'Jonli ogohlantirishlar', `<div class="feed" id="feed"></div>`, `<div class="filter-chips" id="feedLvl">${[['all', 'Barchasi'], ['crit', 'Kritik'], ['high', 'Yuqori'], ['mid', "O'rta"], ['low', 'Past']].map(([k, t]) => `<button class="fchip ${MON.lvl === k ? 'on' : ''}" data-fl="${k}">${t}</button>`).join('')}</div><label class="fsel" style="height:32px"><select id="feedSt">${[['all', 'Barcha holatlar'], ...Object.entries(MON_ST).map(([k, v]) => [k, v[0]])].map(([k, t]) => `<option value="${k}" ${MON.st === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`)}
      ${card('m-chan', 'Xabar yuborish kanallari', `<div id="chanList"></div>
        <button class="btn btn-sm w100" id="testMsg" style="margin-top:10px">${ic('send', 13)} Sinov xabarini yuborish</button>
        <div class="note info" style="margin-top:12px">${ic('info', 16)}<div>Har bir xabarda muammo, tashkilot, sana, summa, xavf darajasi va batafsil tekshiruvga havola bo'ladi.</div></div>
        <div class="note warn" style="margin-top:8px">${ic('shield', 16)}<div>Kritik holatda to'lov <b>avtomatik to'xtatilmaydi</b>. "Ushlab turish" faqat mas'ul xodim qarori bilan.</div></div>`)}
    </div>`;
  },
  mount() {
    const now = new Date(2026, 10, 27, 17, 2);
    const hm = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    const labels = Array.from({ length: 30 }, (_, i) => hm(new Date(now - (29 - i) * 60000)));
    const cfg = { height: 240, labels, series: [{ name: 'Tekshirilgan', data: walk(30, 420, 70), color: 'var(--primary)', area: true, dots: false }, { name: 'Belgilangan', data: walk(30, 14, 8), color: 'var(--danger)', dots: false }] };
    chart('ch-ops', lineChart, cfg);
    if (!MON.alerts) { MON.alerts = Array.from({ length: 9 }, (_, i) => mkAlert(hm(new Date(now - (i * 3 + 1) * 60000)))).filter(Boolean); MON.alerts.slice(4).forEach(a => { a.unread = false; }); MON.alerts[5].st = 'sent'; MON.alerts[5].log.push([MON.alerts[5].time, "Mas'ulga yo'naltirildi: Tashkilot bosh buxgalteri"]); MON.alerts[7].st = 'closed'; MON.alerts[7].log.push([MON.alerts[7].time, 'Yopildi: asosli operatsiya (shartnoma qo\'shimchasi bor)']); }
    this.draw(); this.drawRules(); this.drawChan();
    $('#pauseFeed').onclick = () => { MON.paused = !MON.paused; $('#pauseFeed').innerHTML = MON.paused ? ic('play', 15) + ' Davom ettirish' : ic('pause', 15) + " To'xtatish"; const b = $('#liveBadge'); b.className = 'badge ' + (MON.paused ? 'b-mid' : 'b-low'); b.innerHTML = MON.paused ? ic('pause', 13) + " To'xtatilgan" : '<i class="live"></i> Jonli · kechikish 2.1 s'; toast(MON.paused ? "Jonli oqim to'xtatildi" : 'Jonli oqim davom etmoqda', MON.paused ? 'pause' : 'play'); };
    $('#markRead').onclick = () => { const n = MON.alerts.filter(a => a.unread).length; MON.alerts.forEach(a => { a.unread = false; }); this.draw(); toast(n ? `${n} ta ogohlantirish ko'rildi deb belgilandi` : "Yangi o'qilmagan ogohlantirish yo'q", 'check'); };
    $$('[data-lvl]').forEach(b => b.onclick = () => this.setLvl(MON.lvl === b.dataset.lvl ? 'all' : b.dataset.lvl));
    $('#feedLvl').onclick = e => { const b = e.target.closest('[data-fl]'); if (b) this.setLvl(b.dataset.fl); };
    $('#feedSt').onchange = e => { MON.st = e.target.value; this.draw(); };
    $('#testMsg').onclick = () => { const on = Object.values(MON.chan).filter(c => c[0]); toast(on.length ? `Sinov xabari yuborildi: ${on.map(c => c[2]).join(', ')}` : "Barcha kanallar o'chirilgan — xabar yuborilmadi", on.length ? 'send' : 'alert'); };
    let sec = 0;
    state.timers.push(setInterval(() => {
      if (MON.paused || !$('#ch-ops')) return;
      sec++;
      const t = new Date(now.getTime() + sec * 60000);
      cfg.labels.push(hm(t)); cfg.labels.shift();
      cfg.series[0].data.push(+(380 + rnd() * 110).toFixed(0)); cfg.series[0].data.shift();
      cfg.series[1].data.push(+(6 + rnd() * 18).toFixed(0)); cfg.series[1].data.shift();
      lineChart($('#ch-ops'), cfg);
      if (sec % 2 === 0) {
        const a = mkAlert(nowHM()); if (!a) return;
        MON.alerts.unshift(a); MON.alerts = MON.alerts.slice(0, 40);
        MON.counts[a.risk]++; MON.fired[a.rule] = (MON.fired[a.rule] || 0) + 1;
        Object.values(MON.chan).forEach(c => { if (c[0]) c[1]++; });
        const c = $('#lv-' + a.risk); if (c) c.textContent = MON.counts[a.risk];
        this.draw(true); this.drawRules(); this.drawChan();
      }
    }, 2600));
  },
  setLvl(l) {
    MON.lvl = l;
    $$('[data-lvl]').forEach(b => { const on = b.dataset.lvl === l; b.classList.toggle('on', on); $('.lvl-hint', b).textContent = on ? 'Filtr yoqilgan · bosib bekor qiling' : 'Bosing — faqat shu daraja'; });
    $$('#feedLvl .fchip').forEach(b => b.classList.toggle('on', b.dataset.fl === l));
    this.draw();
  },
  draw(fresh) {
    const list = MON.alerts.filter(a => (MON.lvl === 'all' || a.risk === MON.lvl) && (MON.st === 'all' || a.st === MON.st));
    $('#feed').innerHTML = list.length ? list.map((a, i) => `<div class="feed-i ${fresh && i === 0 && a === MON.alerts[0] ? 'new' : ''} ${a.unread ? 'unread' : ''} ${a.st === 'closed' ? 'done' : ''}" data-aid="${a.id}" style="cursor:pointer"><span class="bar" style="background:var(--${RISK[a.risk].c})"></span><div><div class="ft">${a.unread ? '<i class="udot"></i>' : ''}${a.title}</div><div class="fm"><span>${ic('building', 12)} ${shortReg(a.reg)} · ${a.org}</span><span>${ic('clock', 12)} ${a.time}</span>${a.sum ? `<span>${ic('coins', 12)} ${fmt(a.sum)} mln so'm</span>` : ''}<span class="tag">${a.dir}</span><span class="badge ${MON_ST[a.st][1]} nodot">${MON_ST[a.st][0]}</span></div></div>${riskBadge(a.risk)}</div>`).join('')
      : `<div class="sub-t" style="text-align:center;padding:30px 10px">Tanlangan filtr bo'yicha ogohlantirish yo'q</div>`;
    const unread = MON.alerts.filter(a => a.unread).length;
    $('#feedCount') && ($('#feedCount').textContent = '');
    const h = $('#m-feed h3'); if (h) h.innerHTML = `Jonli ogohlantirishlar <small>${list.length} ta${unread ? ` · <b style="color:var(--primary)">${unread} yangi</b>` : ''}</small>`;
    $$('#feed [data-aid]').forEach(el => el.onclick = () => this.open(MON.alerts.find(a => a.id === el.dataset.aid)));
  },
  drawRules() {
    const max = Math.max(...Object.values(MON.fired));
    $('#ruleList').innerHTML = MON_RULES.slice(0, 6).map(r => { const on = MON.rules[r[0]]; return `<button class="rule-row ${on ? '' : 'off'}" data-rule="${r[0]}"><span class="hb-l"><b class="mono">${r[0]}</b> ${r[1]}</span><div class="hb-t"><i style="width:${Math.max(2, MON.fired[r[0]] / max * 100)}%;background:${on ? 'var(--primary)' : 'var(--muted)'}"></i></div><span class="hb-v">${on ? MON.fired[r[0]] : "o'chiq"}</span></button>`; }).join('');
    $('#ruleCnt').textContent = fmt0(1146 - MON_RULES.filter(r => !MON.rules[r[0]]).length);
    $$('#ruleList [data-rule]').forEach(b => b.onclick = () => this.openRule(b.dataset.rule));
  },
  drawChan() {
    const any = Object.values(MON.chan).some(c => c[0]);
    $('#chanList').innerHTML = Object.entries(MON.chan).map(([k, c]) => `<div class="chan"><span class="l">${ic(c[3], 17)}${c[2]}</span><span style="display:flex;gap:8px;align-items:center"><span class="sub-t">${c[0] ? fmt0(c[1]) + ' ta' : "o'chiq"}</span><button class="sw ${c[0] ? 'on' : ''}" data-chan="${k}" title="${c[0] ? "O'chirish" : 'Yoqish'}" aria-label="${c[2]}"></button></span></div>`).join('') + (any ? '' : `<div class="note danger" style="margin-top:8px">${ic('alert', 16)}<div>Barcha kanallar o'chirilgan: mas'ul xodimlar ogohlantirish olmaydi.</div></div>`);
    $$('#chanList [data-chan]').forEach(b => b.onclick = () => { const c = MON.chan[b.dataset.chan]; c[0] = c[0] ? 0 : 1; this.drawChan(); toast(`${c[2]}: ${c[0] ? 'yoqildi' : "o'chirildi"}`, c[0] ? 'bell' : 'x'); });
  },
  openRule(id) {
    const r = MON_RULES.find(x => x[0] === id), on = MON.rules[id];
    const recent = MON.alerts.filter(a => a.rule === id).slice(0, 5);
    openDrawer(`${drHead(r[1], 'Nazorat qoidasi · ' + r[0], `<div style="margin-top:8px;display:flex;gap:6px"><span class="tag">${r[2]}</span><span class="badge ${on ? 'b-low' : 'b-muted'}">${on ? 'Faol' : "O'chiq"}</span></div>`)}<div class="dr-b">
      ${[['Tavsif', r[3]], ['Chegara', `<span class="mono">${r[4]}</span>`], ['Bugun ishga tushdi', MON.fired[id] + ' marta'], ['Versiya', 'v2.' + (id.charCodeAt(3) % 5)], ['Normativ asos', "Qonunchilik bo'limida bog'langan"]].map(x => `<div class="fld"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}
      <div><div class="sec-t" style="margin-bottom:6px">${ic('activity', 14)} So'nggi ogohlantirishlar</div>${recent.length ? recent.map(a => `<div class="qa-step" style="cursor:pointer" data-ra="${a.id}"><span style="color:var(--${RISK[a.risk].c})">${ic('alert', 16)}</span><span><b style="font-weight:600">${a.title}</b><br><span class="sub-t">${shortReg(a.reg)} · ${a.time}</span></span><span class="badge ${MON_ST[a.st][1]} nodot">${MON_ST[a.st][0]}</span></div>`).join('') : '<div class="sub-t">Lentada bu qoida bo\'yicha ogohlantirish yo\'q</div>'}</div>
      ${on ? '' : `<div class="note warn">${ic('alert', 16)}<div>Qoida o'chiq: bu yo'nalishdagi yangi operatsiyalar shu qoida bo'yicha tekshirilmaydi.</div></div>`}</div>
      <div class="dr-f"><button class="btn ${on ? 'btn-danger' : 'btn-p'}" id="ruleToggle">${ic(on ? 'pause' : 'play', 15)} ${on ? "Qoidani o'chirish" : 'Qoidani yoqish'}</button><button class="btn" data-go="settings/system">${ic('sliders', 15)} Qoidalar katalogi</button></div>`);
    $('#ruleToggle').onclick = () => { MON.rules[id] = !on; this.drawRules(); toast(`${id} ${!on ? 'yoqildi' : "o'chirildi"}`, 'sliders'); this.openRule(id); };
    $$('#drawer [data-ra]').forEach(el => el.onclick = () => this.open(MON.alerts.find(a => a.id === el.dataset.ra)));
  },
  open(a, mode) {
    if (!a) return;
    if (a.unread) { a.unread = false; this.draw(); }
    const st = MON_ST[a.st], rule = MON_RULES.find(r => r[0] === a.rule);
    const act = (k, ttl) => {
      if (k === 'send') return `<div class="act-box"><b>${ttl}</b><label class="form-r">Mas'ul<select id="aWho">${MON_WHO.map(w => `<option>${w}</option>`).join('')}</select></label><div class="checks">${Object.entries(MON.chan).slice(0, 3).map(([ck, c]) => `<label><input type="checkbox" data-ach="${ck}" ${c[0] ? 'checked' : 'disabled'}>${c[2]}${c[0] ? '' : " (o'chiq)"}</label>`).join('')}</div><label class="form-r">Izoh<textarea id="aNote" placeholder="Masalan: 3 ish kuni ichida asoslovchi hujjat taqdim etilsin"></textarea></label><div class="acts"><button class="btn btn-p btn-sm" id="aDo">${ic('send', 13)} Yuborish</button><button class="btn btn-sm" data-amode="">Bekor qilish</button></div></div>`;
      if (k === 'hold') return `<div class="act-box danger"><b>${ttl}</b><span class="sub-t">To'lov mas'ul xodim tasdiqlaguncha bajarilmaydi. Bu qaror audit jurnalida sizning nomingiz bilan qayd etiladi.</span><label class="form-r">Sabab (majburiy)<textarea id="aNote" placeholder="Nima uchun to'lov ushlab turiladi?"></textarea></label><span class="err-t" id="aErr"></span><div class="acts"><button class="btn btn-sm btn-danger" id="aDo">${ic('pause', 13)} Ushlab turishni tasdiqlash</button><button class="btn btn-sm" data-amode="">Bekor qilish</button></div></div>`;
      if (k === 'close') return `<div class="act-box"><b>${ttl}</b><label class="form-r">Sabab<select id="aWhy"><option>Asosli operatsiya: hujjatlar to'liq</option><option>Texnik xato: tuzatildi</option><option>Takroriy ogohlantirish</option><option>Noto'g'ri qoida ishga tushgan</option></select></label><label class="form-r">Izoh<textarea id="aNote" placeholder="Ixtiyoriy"></textarea></label><div class="acts"><button class="btn btn-p btn-sm" id="aDo">${ic('check', 13)} Yopish</button><button class="btn btn-sm" data-amode="">Bekor qilish</button></div></div>`;
      return '';
    };
    const closed = a.st === 'closed';
    openDrawer(`${drHead(a.title, 'Ogohlantirish ' + a.id + ' · ' + a.time, `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${riskBadge(a.risk)}<span class="badge ${st[1]}">${st[0]}</span><span class="tag">${a.dir}</span></div>`)}<div class="dr-b">
      ${[['Tashkilot', shortReg(a.reg) + ' ' + a.org], ['Hudud', a.reg], ['Sana va vaqt', '27.11.2026 ' + a.time], ['Summa', a.sum ? fmt(a.sum) + " mln so'm" : '—'], ['Ishga tushgan qoida', `<a class="lnk" data-orule="${a.rule}">${a.rule} · ${rule ? rule[1] : ''}</a>`], ['Hodisa', 'Operatsiya tasdiqlashga yuborildi']].map(x => `<div class="fld"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}
      <div class="note info">${ic('sparkles', 16)}<div>SI izohi: shu tashkilotda so'nggi 90 kunda o'xshash 3 ta holat qayd etilgan — tizimli muammo ehtimoli.</div></div>
      ${mode ? act(mode, { send: "Mas'ulga yo'naltirish", hold: "To'lovni tasdiqlashgacha ushlab turish", close: 'Ogohlantirishni yopish' }[mode]) : ''}
      <div><div class="sec-t" style="margin-bottom:6px">${ic('history', 14)} Harakatlar tarixi</div>${a.log.map(l => `<div class="log-i"><span class="mono sub-t">${l[0]}</span><span>${l[1]}</span></div>`).join('')}</div></div>
      <div class="dr-f">${closed ? `<button class="btn" data-a="reopen">${ic('refresh', 15)} Qayta ochish</button>` : `
        <button class="btn btn-p" data-amode="send">${ic('send', 15)} Mas'ulga yo'naltirish</button>
        <button class="btn" data-a="check">${ic('search', 15)} Tekshiruvga</button>
        ${a.st === 'hold' ? `<button class="btn" data-a="unhold">${ic('play', 15)} Ushlashni bekor qilish</button>` : `<button class="btn btn-danger" data-amode="hold">${ic('pause', 15)} Ushlab turish</button>`}
        <button class="btn" data-amode="close">${ic('check', 15)} Yopish</button>`}</div>`);
    const set = (s, text) => { a.st = s; a.log.push([nowHM(), text]); this.draw(); this.open(a); };
    $$('#drawer [data-amode]').forEach(b => b.onclick = () => this.open(a, b.dataset.amode));
    $$('#drawer [data-orule]').forEach(b => b.onclick = () => this.openRule(b.dataset.orule));
    $$('#drawer [data-a]').forEach(b => b.onclick = () => {
      const k = b.dataset.a;
      if (k === 'check') { const rv = 'RV-2026-0' + (500 + Math.floor(hr(a.id) * 400)); set('check', `Reviziya navbatiga qo'shildi: ${rv}`); toast(`Tekshiruvga qo'shildi: ${rv}`, 'search'); }
      if (k === 'unhold') { set('sent', "Ushlab turish bekor qilindi — to'lov davom etadi"); toast("Ushlab turish bekor qilindi", 'play'); }
      if (k === 'reopen') { set('new', 'Qayta ochildi'); toast('Ogohlantirish qayta ochildi', 'refresh'); }
    });
    const go = $('#aDo');
    if (go) go.onclick = () => {
      const note = ($('#aNote') || {}).value ? $('#aNote').value.trim() : '';
      if (mode === 'send') {
        const who = $('#aWho').value, chans = $$('#drawer [data-ach]').filter(x => x.checked).map(x => x.dataset.ach);
        chans.forEach(ck => { MON.chan[ck][1]++; }); this.drawChan();
        set('sent', `Mas'ulga yo'naltirildi: ${who}${chans.length ? ' · ' + chans.map(ck => MON.chan[ck][2]).join(', ') : ''}${note ? ' · «' + esc(note) + '»' : ''}`);
        toast(chans.length ? `${who}ga yuborildi` : `${who}ga biriktirildi (kanal tanlanmagan — xabar yuborilmadi)`, 'send');
      } else if (mode === 'hold') {
        if (!note) { $('#aErr').textContent = 'Sababni yozing — qaror asoslangan bo\'lishi kerak'; return; }
        set('hold', `To'lov tasdiqlashgacha ushlab turildi — qaror: ${state.user ? state.user.n : 'mas\'ul xodim'} · «${esc(note)}»`);
        toast("To'lov ushlab turildi — inson qarori qayd etildi", 'pause');
      } else if (mode === 'close') {
        set('closed', `Yopildi: ${$('#aWhy').value}${note ? ' · «' + esc(note) + '»' : ''}`);
        toast('Ogohlantirish yopildi', 'check');
      }
    };
  },
};

/* ===================== 6. Qonunchilik ===================== */
const DOCS = [
  ["Davlat xaridlari to'g'risida", 'Qonun', 'Amalda', '01.03.2026 tahriri', 'b-low'], ['Budjet kodeksi', 'Kodeks', 'Amalda', "2026 yil o'zgartirishlari", 'b-low'], ['Mehnat kodeksi', 'Kodeks', 'Amalda', '2025 tahriri', 'b-low'],
  ["Buxgalteriya hisobi to'g'risida", 'Qonun', 'Amalda', '2024 tahriri', 'b-low'], ["Budjet tashkilotlarida ish haqi hisoblash tartibi", 'VM qarori', "O'zgartirilgan", '15.11.2026 yangi tahrir', 'b-mid'],
  ['Smetani tuzish va ijro etish tartibi', 'VM qarori', 'Amalda', '2025 tahriri', 'b-low'], ["Budjetdan tashqari mablag'larni sarflash tartibi", 'Idoraviy', 'Bekor qilingan', '31.12.2025 dan', 'b-crit'],
  ["Inventarizatsiya o'tkazish tartibi", 'BHMS', 'Amalda', '2023 tahriri', 'b-low'], ['Xizmat safari xarajatlarini qoplash', 'VM qarori', 'Amalda', '2026 tahriri', 'b-low'], ['Ichki nazorat reglamenti', 'Ichki', 'Amalda', '2026 tahriri', 'b-low'],
];
PAGES.legal = {
  sections: [['l-docs', 'Normativ hujjatlar'], ['l-view', 'Hujjat va tahrirlar'], ['l-imp', "O'zgarishlar ta'siri"]],
  art: 1,
  render() {
    const arts = [["Xarid usulini tanlash", "Xarid usuli tovar qiymati va xarid turiga qarab belgilanadi; chegara summalari amaldagi tahrirga muvofiq qo'llanadi.", 12], ["Xaridni bo'lib yuborishning taqiqlanishi", "Buyurtmachi bir turdagi tovarlarni xarid qilishni xarid usulini tanlash talablarini chetlab o'tish maqsadida qismlarga bo'lishga haqli emas.", 47], ['Manfaatlar to\'qnashuvi', "Xarid ishtirokchisi bilan aloqador shaxslar xarid komissiyasi tarkibiga kiritilmaydi; aloqadorlik qonunchilikdagi mezonlar asosida belgilanadi.", 9], ["Shartnoma tuzish va ijro", "Shartnoma xarid natijalariga muvofiq tuziladi; summani o'zgartirish faqat belgilangan hollarda yo'l qo'yiladi.", 21]];
    const imp = [["Yangi hujjat aniqlandi", '15.11.2026', 'done'], ['Mazmuni tahlil qilindi', '3 ta band', 'done'], ["Avvalgi tahrir bilan farq", 'ustama stavkasi o\'zgardi', 'done'], ["Ta'sir doirasi", '3 modul', 'done'], ["Tashkilotlarga ta'siri baholandi", '2 814 tashkilot', 'done'], ["Mas'ullarga ogohlantirish", '128 xodim', 'done'], ["Keyingi operatsiyalar yangi talab bo'yicha tekshiriladi", '01.12.2026 dan', 'run']];
    return `${pageHead('scale', 'Qonunchilik nazorati', "Operatsiya qaysi sanada bajarilgan bo'lsa, o'sha sanadagi amaldagi tahrir bo'yicha tekshiriladi", `<label class="fsel"><span class="fl">Tekshiruv sanasi</span><select><option>14.06.2026 (operatsiya sanasi)</option><option>27.11.2026 (bugun)</option><option>01.01.2025</option></select></label><button class="btn btn-p" data-toast="Hujjat yuklash: PDF / DOCX (demo)">${ic('plus', 16)} Hujjat qo'shish</button>`)}
    <div class="grid" style="grid-template-columns:minmax(0,300px) minmax(0,1fr) minmax(0,330px)" id="legalGrid">
      ${card('l-docs', 'Normativ hujjatlar <small>3 482 ta</small>', `<div class="search-in" style="margin-bottom:10px">${ic('search', 15)}<input placeholder="Norma yoki modda bo'yicha qidirish"></div><div class="filter-chips" style="margin-bottom:10px">${['Barchasi', 'Qonunlar', 'VM qarorlari', 'Idoraviy', 'Ichki'].map((t, i) => `<button class="fchip ${i === 0 ? 'on' : ''}" data-toast="Filtr: ${t}">${t}</button>`).join('')}</div>
        <div class="doc-l">${DOCS.map((d, i) => `<div class="doc-i ${i === 0 ? 'on' : ''}" data-toast="Hujjat ochildi (demo)"><b>${d[0]}</b><div class="m"><span class="tag">${d[1]}</span><span class="badge ${d[4]}">${d[2]}</span><span class="sub-t">${d[3]}</span></div></div>`).join('')}</div>`)}
      ${card('l-view', `${ic('book', 16)} Davlat xaridlari to'g'risida`, `<div class="sub-t">Tahrirlar tarixi</div>
        <div class="tline">${[['Kuchga kirdi', '2021', 'old'], ["O'zgartirish", '2023', 'old'], ["O'zgartirish", '2025', 'old'], ['Joriy tahrir', '01.03.2026', 'cur']].map(t => `<div class="tl-i ${t[2]}"><b>${t[1]}</b><br>${t[0]}</div>`).join('')}</div>
        <div class="note info" style="margin:8px 0 12px">${ic('info', 16)}<div>Tekshiruv sanasi <b>14.06.2026</b> — <b>01.03.2026 tahriri</b> qo'llanmoqda. Bekor qilingan normalar amaldagilardan ajratilgan.</div></div>
        <div id="arts">${arts.map((a, i) => `<div class="art ${i === this.art ? 'on' : ''}" data-art="${i}"><h5><span>${i + 20}-modda. ${a[0]}</span><span class="badge b-info nodot">${a[2]} ta holat</span></h5><p>${a[1]}</p></div>`).join('')}</div>
        <div class="sec-t" style="margin-top:6px">${ic('link', 14)} Bog'langan nazorat qoidalari</div>
        <div class="acts" style="margin-top:6px"><span class="tag">XR-014 Bo'lib xarid qilish</span><span class="tag">XR-021 Chegara yaqinidagi summalar</span><span class="tag">XR-030 Qisqa muddatda bir xil xaridlar</span></div>`, `<span class="badge b-low">Amalda</span><button class="btn btn-sm" data-go="legal/chat">${ic('sparkles', 13)} So'rash</button>`)}
      ${card('l-imp', "Qonunchilik o'zgarishi ta'siri", `<div class="ins" style="margin-bottom:12px"><span class="badge b-mid nodot" style="align-self:flex-start">Yangi · 15.11.2026</span><b style="font-size:calc(13px * var(--fs, 1))">Budjet tashkilotlarida ish haqi hisoblash tartibiga o'zgartirish</b><span class="sub-t">Ta'sir: Ish haqi, Kadrlar, E-Hisobotlar modullari</span></div>
        <div class="plan">${imp.map((p, i) => `<div class="plan-i"><span class="st ${p[2]}">${p[2] === 'done' ? ic('check', 14, 2.6) : '<span class="spin"></span>'}</span><span style="font-size:calc(12.5px * var(--fs, 1))">${p[0]}</span><span class="r">${p[1]}</span></div>`).join('')}</div>
        <div class="note warn" style="margin-top:10px">${ic('help', 16)}<div>3-band ikki xil talqin qilinishi mumkin — <b>yurist ko'rib chiqishi kerak</b>.</div></div>`)}
    </div>`;
  },
  mount() {
    $$('#arts .art').forEach(a => a.onclick = () => { this.art = +a.dataset.art; $$('#arts .art').forEach(x => x.classList.toggle('on', x === a)); });
    const fit = () => { const g = $('#legalGrid'); if (g) g.style.gridTemplateColumns = innerWidth < 1200 ? 'minmax(0,1fr)' : 'minmax(0,300px) minmax(0,1fr) minmax(0,330px)'; };
    fit(); window.addEventListener('resize', fit);
  },
};
ICONS.link = '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>';

/* ===================== 7. Xavflar ===================== */
PAGES.risks = {
  sections: [['k-heat', 'Xavf issiqlik xaritasi'], ['k-trend', 'Toifalar dinamikasi'], ['k-score', 'Baholash mezonlari'], ['k-reg', 'Xavflar reyestri']],
  render() {
    const heat = heatRows(['Ish haqi', 'Xaridlar', 'Budjet ijrosi', 'Buxgalteriya', "Bank-G'azna", 'Qarzdorlik', 'Pensiya va nafaqa', 'TMZ va asosiy vositalar'], [12, 15, 9, 7, 5, 10, 4, 6]);
    const reg = [['XR-01', "Xaridlarni bo'lib yuborish orqali tanlovni chetlab o'tish", 'Xaridlar', 4, 5, 'Xarid bo\'limi', 'up'], ['IH-02', "Asossiz mukofot va ustamalar", 'Ish haqi', 4, 4, "Kadrlar bo'limi", 'up'], ['XR-03', 'Yetkazib beruvchilar affillanganligi', 'Xaridlar', 3, 5, 'Xavfsizlik xizmati', 'flat'], ['QZ-01', "Muddati o'tgan debitorlik qarzlari", 'Qarzdorlik', 4, 3, "Moliya bo'limi", 'down'], ['BJ-02', 'Limitlardan ortiq xarajat', 'Budjet', 3, 4, "Moliya bo'limi", 'flat'], ['BX-04', 'Yopilgan davrga tuzatish kiritish', 'Buxgalteriya', 2, 4, 'Bosh buxgalter', 'down'], ['BG-01', "Takroriy to'lovlar", "Bank-G'azna", 2, 5, "G'azna bo'limi", 'down'], ['PN-01', "Huquqi tugagan shaxslarga to'lov", 'Pensiya', 2, 3, "Ijtimoiy ta'minot", 'flat']];
    return `${pageHead('alert', 'Xavflar reyestri', "Moliyaviy va operatsion xavflar: ehtimollik × ta'sir, takrorlanish va huquqiy oqibat bo'yicha baholanadi", `<button class="btn btn-p" data-toast="Xavflar reyestri Excel ko'rinishida tayyorlandi (demo)">${ic('download', 16)} Eksport</button>`)}
    ${filters()}
    <div class="grid g-21">
      ${card('k-heat', "Xavf ta'siri: yo'nalishlar × oylar", heatmap(heat, MONTHS.map(m => m.split(' ')[0]), { lw: 160 }))}
      ${card('k-score', 'Xavf darajasini baholash', ['crit', 'high', 'mid', 'low'].map(k => `<div class="ins" style="padding:10px 12px"><div style="display:flex;justify-content:space-between">${riskBadge(k)}<b>${{ crit: '37', high: '142', mid: '468', low: '637' }[k]}</b></div><span class="sub-t">${{ crit: "Mablag' yo'qotilishi, takroriy yirik to'lov, jiddiy huquqiy nomuvofiqlik — zudlik bilan tekshirish", high: "Sezilarli moliyaviy tafovut, shubhali xarid, manfaatlar to'qnashuvi ehtimoli", mid: 'Takrorlanayotgan xatolar, muddat buzilishi, hisob-kitob nomuvofiqligi', low: "Texnik, ma'lumot kiritish yoki rasmiylashtirish kamchiliklari" }[k]}</span></div>`).join('') + `<div class="note info" style="margin-top:10px">${ic('info', 16)}<div>Daraja faqat summaga qarab emas: huquqiy oqibat, takrorlanish, ehtimoliy zarar va operatsiya xususiyati ham hisobga olinadi.</div></div>`)}
    </div>
    ${card('k-trend', "Xavf toifalari dinamikasi <small>12 oy, o'rtacha ball</small>", `<div class="ch" id="ch-cat"></div>`, legend([{ n: 'Xaridlar', c: 'var(--orange)' }, { n: 'Ish haqi', c: 'var(--primary)' }, { n: 'Qarzdorlik', c: 'var(--warning)' }, { n: 'Buxgalteriya', c: 'var(--success)' }, { n: "Bank-G'azna", c: 'var(--purple)' }])).replace('class="card "', 'class="card" style="margin-top:14px"')}
    ${card('k-reg', 'Xavflar reyestri', `<div class="tbl-w"><table class="tbl"><thead><tr><th>ID</th><th>Xavf</th><th>Yo'nalish</th><th class="num">Ehtimollik</th><th class="num">Ta'sir</th><th class="num">Ball</th><th>Daraja</th><th>Egasi</th><th>Trend</th></tr></thead><tbody>
      ${reg.map(r => { const s = r[3] * r[4]; const k = s >= 15 ? 'crit' : s >= 10 ? 'high' : s >= 7 ? 'mid' : 'low'; return `<tr><td class="mono">${r[0]}</td><td class="t-main">${r[1]}</td><td><span class="tag">${r[2]}</span></td><td class="num">${r[3]}/5</td><td class="num">${r[4]}/5</td><td class="num"><b>${s}</b></td><td>${riskBadge(k)}</td><td class="sub-t">${r[5]}</td><td class="${r[6] === 'up' ? 'down' : r[6] === 'down' ? 'up' : 'sub-t'}">${r[6] === 'flat' ? '—' : ic(r[6] === 'up' ? 'tup' : 'tdown', 15, 2.4)}</td></tr>`; }).join('')}
      </tbody></table></div>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  mount() {
    chart('ch-cat', lineChart, { height: 260, labels: MONTHS, series: [
      { name: 'Xaridlar', data: walk(12, 30, 3, .1), color: 'var(--orange)', labels: false }, { name: 'Ish haqi', data: walk(12, 24, 3, .15), color: 'var(--primary)' },
      { name: 'Qarzdorlik', data: walk(12, 17, 2), color: 'var(--warning)' }, { name: 'Buxgalteriya', data: walk(12, 10, 2), color: 'var(--success)' }, { name: "Bank-G'azna", data: walk(12, 6, 1.4), color: 'var(--purple)' }] });
  },
};

/* ===================== 8. Topshiriqlar (ijro nazorati) ===================== */
/* Doska: ustunlar [nomi, rang, demo kartochkalar]. Shu brauzerda (localStorage) saqlanadi:
   em-task-cards — "+ Kartochka" formasida yaratilganlar; em-task-board — ustunlardagi tartib va demo kartochkalar tahriri. */
const TASK_COLS = [['Yangi', 'muted', ['RV-2026-0412', 'RV-2026-0402', 'RV-2026-0307']], ['Ijroda', 'primary', ['RV-2026-0371', 'RV-2026-0344', 'RV-2026-0296', 'RV-2026-0271']], ['Javob berildi', 'purple', ['RV-2026-0388', 'RV-2026-0318']], ['SI qayta tekshiruvi', 'warning', ['RV-2026-0359']], ['Yopildi', 'success', ['RV-2026-0331', 'RV-2026-0284']]];
const TASK_DUE = { 'RV-2026-0412': '05.12.2026', 'RV-2026-0402': '10.12.2026', 'RV-2026-0307': '03.12.2026', 'RV-2026-0371': '20.11.2026', 'RV-2026-0344': '15.12.2026', 'RV-2026-0296': '25.11.2026', 'RV-2026-0271': '30.12.2026', 'RV-2026-0388': '01.12.2026', 'RV-2026-0318': '18.11.2026', 'RV-2026-0359': '08.12.2026', 'RV-2026-0331': '—', 'RV-2026-0284': '—' };
const TASK_OVER = ['RV-2026-0371', 'RV-2026-0296', 'RV-2026-0318'];
const TASK_DIRS = ['Ish haqi', 'Xaridlar', 'Buxgalteriya', "Bank-G'azna", 'Qarzdorlik', 'Asosiy vositalar', 'TMZ', 'Budjet', 'Pensiya'];
const TASK_KEY = 'em-task-cards', BOARD_KEY = 'em-task-board';
const tkGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : d; } catch (e) { return d; } };
const tkSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* saqlash shart emas */ } };
const TASKS_NEW = (() => { const a = tkGet(TASK_KEY, []); return Array.isArray(a) ? a.filter(t => t && t.id) : []; })();
/* Saqlangan tartibni tekshiradi: har bir kartochka bitta ustunda, bir marta; yangilari o'z joyiga qo'shiladi */
const TASK_BOARD = (() => {
  const b = tkGet(BOARD_KEY, {}), cols = b.cols && typeof b.cols === 'object' ? b.cols : {};
  const known = new Set([...TASK_COLS.flatMap(c => c[2]), ...TASKS_NEW.map(t => t.id)]), seen = new Set(), out = {};
  TASK_COLS.forEach(c => { out[c[0]] = (Array.isArray(cols[c[0]]) ? cols[c[0]] : []).filter(id => known.has(id) && !seen.has(id) && seen.add(id)); });
  TASKS_NEW.slice().reverse().forEach(t => { if (!seen.has(t.id)) { seen.add(t.id); (out[t.col] || out.Yangi).unshift(t.id); } });
  TASK_COLS.forEach(c => c[2].forEach(id => { if (!seen.has(id)) { seen.add(id); out[c[0]].push(id); } }));
  return { cols: out, edits: b.edits && typeof b.edits === 'object' ? b.edits : {} };
})();
const tasksSave = () => { tkSet(TASK_KEY, TASKS_NEW); tkSet(BOARD_KEY, TASK_BOARD); };
const isoLocal = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const isoDMY = s => s.split('-').reverse().join('.');
const dmyISO = s => /^\d\d\.\d\d\.\d{4}$/.test(s) ? s.split('.').reverse().join('-') : '';
const unesc = s => { const t = document.createElement('textarea'); t.innerHTML = s == null || s === '—' ? '' : String(s); return t.value; };
const taskColOf = id => Object.keys(TASK_BOARD.cols).find(c => TASK_BOARD.cols[c].includes(id));
const taskMine = id => TASKS_NEW.find(x => x.id === id);
const taskF = id => {
  const m = taskMine(id); if (m) return { ...m, st: m.col };
  const f = FINDINGS.find(x => x.id === id); if (!f) return null;
  return { ...f, ...(TASK_BOARD.edits[id] || {}), st: taskColOf(id) || f.st };
};
const taskDueIso = id => { const f = taskF(id); return f.dueIso != null ? f.dueIso : dmyISO(TASK_DUE[id] || ''); };
const taskOver = id => {
  if (taskColOf(id) === 'Yopildi') return false;
  const f = taskF(id); if (f.dueIso != null) return !!f.dueIso && f.dueIso < isoLocal(new Date());
  return TASK_OVER.includes(id);
};
const taskIni = w => w.split('·').pop().trim().split(' ').filter(Boolean).map(x => x[0]).join('').slice(0, 2);

PAGES.tasks = {
  sections: [['t-stats', "Ko'rsatkichlar"], ['t-board', 'Nazorat kartochkalari']],
  fresh: null,
  render() {
    return `${pageHead('listcheck', 'Kamchiliklar ijrosi nazorati', "Aniqlandi → ijrochi va muddat → xabarnoma → tashkilot javobi → SI qayta tekshiruvi → yopildi", `<button class="btn" data-toast="Takroriy kamchiliklar: 9 ta tizimli muammo (demo)">${ic('refresh', 15)} Takroriylar</button><button class="btn btn-p" id="t-add">${ic('plus', 16)} Kartochka</button>`)}
    <div class="grid g-4" id="t-stats">${this.statsHtml()}</div>
    <div class="sub-t t-hint">${ic('info', 13)}<span>Kartochkani boshqa ustunga sudrab o'tkazing (sensorli ekranda — bosib turib, keyin suring). Bosilsa — tafsilot, ${ic('edit', 12)} — tahrirlash.</span></div>
    <div class="kb" id="t-board">${this.boardHtml()}</div>`;
  },
  statsHtml() {
    const all = Object.values(TASK_BOARD.cols).flat();
    const s = [['Jami nazoratda', 214 + TASKS_NEW.length, 'primary'], ["Muddati o'tgan", 38 - TASK_OVER.length + all.filter(taskOver).length, 'danger'], ["O'rtacha bartaraf etish", '11.4 kun', 'purple'], ['Tizimli (takroriy) muammo', '9', 'orange']];
    return s.map(x => `<div class="card" style="padding:14px 16px;border-left:3px solid var(--${x[2]})"><div class="sub-t" style="font-weight:600">${x[0]}</div><div class="kpi-v" style="margin-top:4px">${x[1]}</div></div>`).join('');
  },
  cardHtml(id) {
    const f = taskF(id), o = taskOver(id), due = taskDueIso(id);
    return `<div class="kb-c ${o ? 'overdue' : ''} ${id === this.fresh ? 'kb-fresh' : ''}" data-fid="${id}" tabindex="0"><div class="id"><span class="mono">${id}</span><span class="kb-r">${riskBadge(f.risk)}<button class="kb-ed" data-edit title="Tahrirlash" aria-label="${id} kartochkasini tahrirlash">${ic('edit', 13, 2.1)}</button></span></div><b>${f.title}</b><div class="sub-t">${shortReg(f.reg)} · ${f.org}</div><div class="f"><span style="display:flex;gap:6px;align-items:center"><span class="mini-av">${taskIni(f.who)}</span>${f.who.split('·')[0].trim()}</span><span class="${o ? 'down' : ''}" style="font-weight:600">${ic('cal', 12)} ${due ? isoDMY(due) : '—'}</span></div>${o ? `<span class="badge b-crit" style="align-self:flex-start">Muddati o'tgan</span>` : ''}</div>`;
  },
  boardHtml() {
    return TASK_COLS.map((c, i) => { const ids = TASK_BOARD.cols[c[0]]; return `<div class="kb-col" data-col="${i}"><div class="kb-h"><span style="display:flex;gap:7px;align-items:center;background:none;border:0;padding:0;font-size:calc(13px * var(--fs, 1));color:var(--text)"><i class="dot" style="background:var(--${c[1]})"></i>${c[0]}</span><span>${ids.length}</span></div>
      ${ids.map(id => this.cardHtml(id)).join('')}${ids.length ? '' : `<div class="kb-empty">Kartochka yo'q — bu yerga sudrab tashlang</div>`}</div>`; }).join('');
  },
  /* Sahifani qayta chizmasdan doska va ko'rsatkichlarni yangilaydi (aylantirish joyi saqlanadi) */
  refresh() {
    const b = $('#t-board'); if (!b) return;
    const x = b.scrollLeft; b.innerHTML = this.boardHtml(); b.scrollLeft = x;
    $('#t-stats').innerHTML = this.statsHtml();
    this.showFresh();
  },
  showFresh() {
    const n = this.fresh && $(`#t-board [data-fid="${this.fresh}"]`);
    if (n) n.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    this.fresh = null;
  },
  mount() {
    $('#t-add').onclick = () => this.form();
    const b = $('#t-board');
    b.addEventListener('click', e => {
      if (b._noClick) return;
      const c = e.target.closest('.kb-c'); if (!c) return;
      e.target.closest('[data-edit]') ? this.form(c.dataset.fid) : this.open(c.dataset.fid);
    });
    b.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('kb-c')) this.open(e.target.dataset.fid); });
    boardDnD(b, (id, col, idx) => this.move(id, col, idx));
    this.showFresh();
  },
  /* Kartochkani ustunga (idx — sudralayotgan kartochkasiz hisoblangan o'rin) ko'chiradi */
  move(id, to, idx) {
    const from = taskColOf(id), fl = TASK_BOARD.cols[from], tl = TASK_BOARD.cols[to];
    const old = fl.indexOf(id); fl.splice(old, 1); tl.splice(Math.min(idx, tl.length), 0, id);
    const m = taskMine(id); if (m) { m.col = to; m.st = to; }
    tasksSave();
    if (from !== to) { this.fresh = id; toast(`${id}: «${from}» → «${to}»`, 'listcheck'); }
    this.refresh();
  },
  open(id) {
    openFinding(taskF(id));
    const f = $('#drawer .dr-f'); if (!f) return;
    const edit = `<button class="btn btn-p" id="t-edit">${ic('edit', 15)} Tahrirlash</button>`;
    const p = f.querySelector('.btn-p'); p ? p.outerHTML = edit : f.insertAdjacentHTML('afterbegin', edit);
    $('#t-edit').onclick = () => { closeDrawer(); this.form(id); };
    if (!taskMine(id)) return;
    f.insertAdjacentHTML('beforeend', `<button class="btn t-del" id="t-del">${ic('x', 15)} O'chirish</button>`);
    const b = $('#t-del');
    b.onclick = () => {
      if (!b.classList.contains('arm')) { b.classList.add('arm'); b.innerHTML = `${ic('alert', 15)} Rostdan o'chirilsinmi?`; return; }
      TASKS_NEW.splice(TASKS_NEW.indexOf(taskMine(id)), 1);
      const col = TASK_BOARD.cols[taskColOf(id)]; if (col) col.splice(col.indexOf(id), 1);
      tasksSave(); closeDrawer(); this.refresh(); toast(`${id} kartochkasi o'chirildi`, 'x');
    };
  },
  /* Yangi kartochka (id yo'q) yoki mavjudini tahrirlash formasi */
  form(id) {
    const ed = id ? taskF(id) : null;
    const today = new Date(), d14 = new Date(); d14.setDate(d14.getDate() + 14);
    const req = '<i class="req" aria-hidden="true">*</i>';
    const opt = a => a.map(x => `<option>${x}</option>`).join('');
    openModal(`${drHead(ed ? 'Kartochkani tahrirlash' : 'Yangi nazorat kartochkasi', ed ? `<span class="mono">${id}</span> · o'zgarishlar shu brauzerda saqlanadi` : 'Kamchilikni ijro nazoratiga olish: ijrochi, muddat va bosqich')}
    <form class="dr-b" id="t-form" novalidate autocomplete="off">
      <label class="form-r" data-req><span>Kamchilik nomi ${req}</span><input name="title" maxlength="160" placeholder="Masalan: Bir davr uchun ish haqi ikki marta hisoblangan"></label>
      <div class="grid g-11" style="margin-top:0">
        <label class="form-r">Hudud<select name="reg">${opt(REGIONS.map(r => r.n))}</select></label>
        <label class="form-r" data-req><span>Tashkilot ${req}</span><input name="org" maxlength="80" placeholder="Masalan: 3-son quyi tashkilot"></label>
        <label class="form-r">Yo'nalish<select name="dir">${opt(TASK_DIRS)}</select></label>
        <label class="form-r">Toifa<select name="cat">${opt(CATS.map(c => c.n))}</select></label>
        <label class="form-r">Xavf darajasi<select name="risk">${Object.keys(RISK).map(k => `<option value="${k}">${RISK[k].t}</option>`).join('')}</select></label>
        <label class="form-r">Summa, mln so'm<input name="sum" type="number" min="0" step="0.1" inputmode="decimal" placeholder="0"></label>
        <label class="form-r" data-req><span>Mas'ul bo'lim ${req}</span><input name="dept" maxlength="60" placeholder="Masalan: Buxgalteriya bo'limi"></label>
        <label class="form-r" data-req><span>Ijrochi (F.I.O.) ${req}</span><input name="who" maxlength="60" placeholder="Masalan: Rahimova D."></label>
        <label class="form-r" data-req="due"><span>Ijro muddati ${req}</span><input name="due" type="date"></label>
        <label class="form-r">Bosqich<select name="col">${opt(TASK_COLS.map(c => c[0]))}</select></label>
      </div>
      <label class="form-r">Tavsif<textarea name="desc" maxlength="600" placeholder="Nima aniqlandi, qaysi davr va hujjatlar bo'yicha"></textarea></label>
      <label class="form-r">Tavsiya etiladigan chora<textarea name="action" maxlength="400" style="min-height:64px" placeholder="Masalan: ortiqcha to'lovni qaytarish, ichki nazoratni kuchaytirish"></textarea></label>
      <div class="t-err" id="t-err" hidden>${ic('alert', 15)}<span>Yulduzcha (*) bilan belgilangan maydonlarni to'ldiring.</span></div>
    </form>
    <div class="dr-f" style="justify-content:flex-end"><button class="btn" data-close>Bekor qilish</button><button class="btn btn-p" type="submit" form="t-form">${ed ? `${ic('checkc', 15)} Saqlash` : `${ic('plus', 15)} Kartochka yaratish`}</button></div>`);
    const fm = $('#t-form'), el = fm.elements;
    /* Qiymatlar (tahrirda — kartochkadan); ro'yxatda yo'q qiymat bo'lsa, variant sifatida qo'shiladi */
    const setSel = (s, v) => { if (![...s.options].some(o => o.value === v)) s.add(new Option(v, v)); s.value = v; s.dispatchEvent(new Event('change')); };
    const parts = ed ? ed.who.split('·') : [];
    const val = ed ? { title: ed.title, org: ed.org, dept: parts[0] || '', who: parts.length > 1 ? parts[parts.length - 1] : '', sum: ed.sum || '', due: taskDueIso(id), desc: ed.desc, action: ed.action } : { due: isoLocal(d14) };
    Object.entries(val).forEach(([k, v]) => { el[k].value = unesc(v).trim(); });
    setSel(el.reg, ed ? unesc(ed.reg) : 'Toshkent viloyati'); setSel(el.dir, ed ? unesc(ed.dir) : 'Ish haqi'); setSel(el.cat, ed ? unesc(ed.cat) : 'Moliyaviy xavf');
    setSel(el.risk, ed ? ed.risk : 'mid'); setSel(el.col, ed ? taskColOf(id) : 'Yangi');
    const v = k => el[k].value.replace(/·/g, '-').replace(/\s+/g, ' ').trim();
    fm.oninput = e => { const r = e.target.closest('.form-r'); if (r) r.classList.remove('err'); if (!$$('#t-form .form-r.err').length) $('#t-err').hidden = true; };
    fm.onsubmit = e => {
      e.preventDefault();
      /* Yopilgan kartochkada muddat majburiy emas */
      const bad = $$('#t-form [data-req]').filter(r => !(r.dataset.req === 'due' && v('col') === 'Yopildi') && !v(r.querySelector('input').name));
      $$('#t-form .form-r').forEach(r => r.classList.toggle('err', bad.includes(r)));
      $('#t-err').hidden = !bad.length;
      if (bad.length) { bad[0].querySelector('input').focus(); return; }
      const sum = Math.max(0, parseFloat(el.sum.value) || 0), col = v('col');
      const data = { title: esc(v('title')), org: esc(v('org')), reg: esc(v('reg')), dir: esc(v('dir')), cat: esc(v('cat')), risk: RISK[v('risk')] ? v('risk') : 'mid', sum, who: `${esc(v('dept'))} · ${esc(v('who'))}`, desc: esc(v('desc')) || '—', action: esc(v('action')) || '—', dueIso: v('due') };
      if (ed) {
        const m = taskMine(id);
        if (m) Object.assign(m, data, { effect: sum ? `${fmt(sum)} mln so'm` : '—' }); else TASK_BOARD.edits[id] = data;
        const from = taskColOf(id);
        if (from !== col) { TASK_BOARD.cols[from].splice(TASK_BOARD.cols[from].indexOf(id), 1); TASK_BOARD.cols[col].unshift(id); if (m) { m.col = col; m.st = col; } }
        tasksSave(); closeModal(); this.fresh = id; this.refresh();
        toast(`${id} kartochkasi saqlandi`, 'checkc');
        return;
      }
      const yr = today.getFullYear();
      const num = Math.max(0, ...[...FINDINGS, ...TASKS_NEW].map(x => x.id.match(new RegExp(`^RV-${yr}-(\\d+)$`))).filter(Boolean).map(m => +m[1])) + 1;
      const t = { id: `RV-${yr}-${String(num).padStart(4, '0')}`, ...data, date: isoDMY(isoLocal(today)), doc: '—', st: col, basis: "Qo'lda kiritilgan nazorat kartochkasi", norm: '—', cause: '—', effect: sum ? `${fmt(sum)} mln so'm` : '—', col, mine: true };
      TASKS_NEW.unshift(t); TASK_BOARD.cols[col].unshift(t.id); tasksSave(); closeModal();
      this.fresh = t.id; this.refresh();
      toast(`${t.id} nazorat kartochkasi yaratildi · ijrochiga xabarnoma (demo)`, 'listcheck');
    };
    setTimeout(() => el.title.focus(), 60);
  },
};

/* Doskada sudrab o'tkazish (Pointer Events): sichqoncha — 5 px siljiganda boshlanadi,
   sensor — 0.3 s bosib turilganda (shunda oddiy surish sahifani aylantiradi). Esc — bekor qilish.
   Chetga yaqinlashganda doska gorizontal, sahifa vertikal o'zi aylanadi. */
function boardDnD(board, onDrop) {
  let s = null;
  const content = () => $('#content');
  const cards = col => [...col.querySelectorAll('.kb-c:not(.kb-src)')];
  const onMove = e => {
    if (!s || e.pointerId !== s.pid) return;
    s.x = e.clientX; s.y = e.clientY;
    const far = Math.hypot(s.x - s.x0, s.y - s.y0);
    if (!s.on) { if (s.touch) { if (far > 8) stop(); } else if (far > 5) start(); }
    if (s && s.on) update();
  };
  const start = () => {
    clearTimeout(s.timer);
    const r = s.el.getBoundingClientRect();
    s.dx = s.x0 - r.left; s.dy = s.y0 - r.top; s.on = true;
    s.ghost = s.el.cloneNode(true); s.ghost.classList.remove('kb-fresh'); s.ghost.classList.add('kb-ghost'); s.ghost.removeAttribute('tabindex');
    s.ghost.style.width = r.width + 'px'; document.body.appendChild(s.ghost);
    s.ph = document.createElement('div'); s.ph.className = 'kb-ph'; s.ph.style.height = r.height + 'px';
    s.el.after(s.ph); s.el.classList.add('kb-src'); s.col = s.el.closest('.kb-col'); s.col.classList.add('drop');
    board.classList.add('dragging'); document.body.classList.add('kb-grabbing');
    if (s.touch && navigator.vibrate) navigator.vibrate(12);
    update(); s.raf = requestAnimationFrame(frame);
  };
  /* Har kadrda: chetga yaqin bo'lsa avtomatik aylantirish, so'ng joyni yangilash */
  const frame = () => {
    if (!s || !s.on) return;
    const br = board.getBoundingClientRect(), c = content(), cr = c ? c.getBoundingClientRect() : null, E = 56;
    const sp = (d) => Math.ceil(Math.min(18, (E - d) / 3));
    if (s.x < br.left + E) board.scrollLeft -= sp(s.x - br.left); else if (s.x > br.right - E) board.scrollLeft += sp(br.right - s.x);
    if (cr) { if (s.y < cr.top + E) c.scrollBy({ top: -sp(s.y - cr.top), behavior: 'instant' }); else if (s.y > cr.bottom - E) c.scrollBy({ top: sp(cr.bottom - s.y), behavior: 'instant' }); }
    update();
    s.raf = requestAnimationFrame(frame);
  };
  /* Soya ko'rsatkich ortidan yuradi; joy belgisi ko'rsatkich ostidagi ustunga (bo'lmasa — gorizontal bo'yicha eng yaqiniga) qo'yiladi */
  const update = () => {
    s.ghost.style.transform = `translate(${s.x - s.dx}px, ${s.y - s.dy}px) rotate(1.5deg)`;
    const cols = [...board.querySelectorAll('.kb-col')];
    let col = cols.find(k => { const r = k.getBoundingClientRect(); return s.x >= r.left && s.x <= r.right; });
    if (!col) col = cols.reduce((a, k) => { const r = k.getBoundingClientRect(), d = Math.min(Math.abs(s.x - r.left), Math.abs(s.x - r.right)); return !a || d < a.d ? { k, d } : a; }, null).k;
    if (col !== s.col) { s.col.classList.remove('drop'); col.classList.add('drop'); s.col = col; }
    const before = cards(col).find(k => { const r = k.getBoundingClientRect(); return s.y < r.top + r.height / 2; });
    if (before) { if (s.ph.nextElementSibling !== before) col.insertBefore(s.ph, before); }
    else { const last = cards(col).pop(); const anchor = last || col.querySelector('.kb-h'); if (anchor.nextElementSibling !== s.ph) anchor.after(s.ph); }
  };
  const stop = drop => {
    if (!s) return;
    const st = s; s = null;
    clearTimeout(st.timer); cancelAnimationFrame(st.raf);
    window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onCancel); document.removeEventListener('keydown', onKey);
    if (!st.on) return;
    board._noClick = true; setTimeout(() => { board._noClick = false; }, 60);
    const idx = [...st.col.children].filter(k => k.classList.contains('kb-c') && !k.classList.contains('kb-src')).indexOf(st.ph.nextElementSibling);
    const pos = idx < 0 ? cards(st.col).length : idx;
    st.ghost.remove(); st.ph.remove(); st.el.classList.remove('kb-src'); st.col.classList.remove('drop');
    board.classList.remove('dragging'); document.body.classList.remove('kb-grabbing');
    if (drop) onDrop(st.id, TASK_COLS[+st.col.dataset.col][0], pos);
  };
  const onUp = e => { if (s && e.pointerId === s.pid) { if (s.on) { s.x = e.clientX; s.y = e.clientY; update(); } stop(true); } };
  const onCancel = e => { if (s && e.pointerId === s.pid) stop(false); };
  const onKey = e => { if (e.key === 'Escape' && s && s.on) { e.preventDefault(); stop(false); } };
  board.addEventListener('pointerdown', e => {
    if (s || (e.pointerType === 'mouse' && e.button !== 0) || e.target.closest('button, a, input, select, textarea')) return;
    const el = e.target.closest('.kb-c'); if (!el) return;
    if (e.pointerType === 'mouse') e.preventDefault(); /* matn belgilanib ketmasin */
    s = { id: el.dataset.fid, el, pid: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, touch: e.pointerType !== 'mouse', on: false };
    if (s.touch) s.timer = setTimeout(() => { if (s && !s.on) start(); }, 300);
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onCancel); document.addEventListener('keydown', onKey);
  });
  /* Sensorli ekranda sudrash paytida sahifa aylanmasin, uzoq bosishda menyu chiqmasin */
  board.addEventListener('touchmove', e => { if (s && s.on) e.preventDefault(); }, { passive: false });
  board.addEventListener('contextmenu', e => { if (s) e.preventDefault(); });
}

/* ===================== 9. Ijrochilar ===================== */
PAGES.staff = {
  sections: [['u-sig', 'Xavf signallari'], ['u-tbl', 'Ijrochilar reytingi'], ['u-time', 'Qayta ishlash vaqti']],
  render() {
    const sig = [['O\'zi yaratib o\'zi tasdiqlagan', 14, 'crit', 'shield'], ['Ish vaqtidan tashqari kirish', 37, 'high', 'clock'], ["Tasdiqlangandan keyin o'zgartirish", 9, 'high', 'file'], ['Vakolatdan tashqari urinish', 3, 'crit', 'lock']];
    const U = [['Rahimova D.', 'Buxgalter', 'Toshkent v. · 3-son QT', 1842, 3.1, 41, 4.8, ['SoD']], ['Yusupov B.', 'Xarid mutaxassisi', "Farg'ona v. · Ta'minot", 612, 9.4, 18, 2.1, ['Tunda']], ['Ergasheva N.', 'Moliya bo\'limi', 'Samarqand v. · HB', 1324, 2.2, 9, 0.7, []], ['Tursunov S.', 'Kadrlar', 'Qashqadaryo v. · XB', 948, 5.6, 22, 3.4, ['Tahrir']], ['Qodirova M.', 'Bosh buxgalter', 'Buxoro v. · HB', 1106, 1.8, 6, 0.5, []], ['Nazarov O.', 'Buxgalter', 'Toshkent sh. · OM', 1563, 2.7, 12, 1.2, []], ['Aliyev J.', 'Xarid mutaxassisi', 'Toshkent v. · 1-son QT', 487, 7.9, 15, 2.6, ['SoD', 'Tunda']]];
    return `${pageHead('users', 'Ijrochilar faoliyati', "Audit jurnali asosida: kim, qachon, qanday operatsiyani bajargan, qayerda kechikish va uzilish bor", `<button class="btn btn-p" data-toast="Ijrochilar hisoboti tayyorlandi (demo)">${ic('download', 16)} Hisobot</button>`)}
    ${filters()}
    <div class="grid g-4" id="u-sig">${sig.map(s => `<div class="card" style="padding:14px 16px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="kpi-ic" style="color:var(--${RISK[s[2]].c});background:var(--${RISK[s[2]].c}-soft)">${ic(s[3], 18)}</span>${riskBadge(s[2])}</div><div class="kpi-v" style="margin-top:8px">${s[1]}<small>holat</small></div><div class="sub-t" style="font-weight:600;color:var(--text-2)">${s[0]}</div></div>`).join('')}</div>
    <div class="grid g-21">
      ${card('u-tbl', 'Ijrochilar reytingi <small>2026 yan–noy</small>', `<div class="tbl-w"><table class="tbl"><thead><tr><th>Ijrochi</th><th class="num">Operatsiyalar</th><th class="num">O'rt. ishlov, soat</th><th class="num">Qaytarilgan</th><th class="num">Xato, %</th><th>Signallar</th></tr></thead><tbody>
        ${U.map(u => `<tr><td><div style="display:flex;gap:10px;align-items:center"><span class="mini-av" style="width:30px;height:30px;font-size:calc(11px * var(--fs, 1))">${u[0].split(' ').map(x => x[0]).join('')}</span><div><div class="t-main">${u[0]}</div><div class="t-sub">${u[1]} · ${u[2]}</div></div></div></td><td class="num">${fmt0(u[3])}</td><td class="num ${u[4] > 6 ? 'down' : ''}">${fmt(u[4])}</td><td class="num">${u[5]}</td><td class="num ${u[6] > 3 ? 'down' : ''}"><b>${fmt(u[6])}</b></td><td>${u[7].map(s => `<span class="badge ${s === 'SoD' ? 'b-crit' : 'b-high'} nodot" title="${{ SoD: "O'zi yaratib o'zi tasdiqlagan", Tunda: 'Ish vaqtidan tashqari kirish', Tahrir: "Tasdiqlangandan keyin o'zgartirish" }[s]}">${s}</span>`).join(' ') || '<span class="sub-t">—</span>'}</td></tr>`).join('')}
        </tbody></table></div><div class="note info" style="margin-top:12px">${ic('info', 16)}<div>Operatsiyalar soni samaradorlikni avtomatik anglatmaydi: ishning murakkabligi, sifati, xatolar soni va muddatlar ham hisobga olinadi.</div></div>`)}
      ${card('u-time', "Hujjatni qayta ishlash vaqti <small>bo'limlar, soat</small>", `<div class="ch" id="ch-proc"></div><div class="sub-t" style="margin-top:6px">Me'yor: 4 soat</div>`)}
    </div>`;
  },
  mount() { const d = [['Buxgalteriya', 2.6], ['Kadrlar', 5.1], ['Xarid', 8.3], ["G'azna", 1.9], ['Moliya', 3.4], ['Ombor', 6.2]]; chart('ch-proc', barChart, { height: 300, labels: d.map(x => x[0]), labels_on: true, series: [{ name: 'Soat', data: d.map(x => x[1]), color: 'var(--primary)', colors: d.map(x => x[1] > 4 ? 'var(--orange)' : 'var(--primary)') }] }); },
};

/* ===================== 10. Hisobotlar ===================== */
PAGES.reports = {
  sections: [['h-list', 'Tayyor hisobotlar'], ['h-sched', 'Rejalashtirilgan hisobotlar']],
  render() {
    const R = [['clip', 'danger', "Toshkent viloyati: 2026 yan–okt reviziya xulosasi", "584 ta tashkilot · 263 ta kamchilik · dalillar bilan", ['Reviziya', '48 bet'], '27.11.2026'], ['bar', 'primary', "Respublika: ish haqi fondi tahlili (oktabr)", 'Hududlar kesimi, o\'sish omillari, tafovutlar', ['Analitika', '16 bet'], '26.11.2026'], ['cart', 'orange', "Xaridlar narx tafovuti bo'yicha tahliliy ma'lumotnoma", '412 ta pozitsiya, median narx bilan solishtirish', ['Xaridlar', '22 bet'], '25.11.2026'], ['activity', 'cyan', 'Haftalik monitoring dayjesti', '229 ta ogohlantirish, 7 ta kritik holat', ['Monitoring', '9 bet'], '24.11.2026'], ['coins', 'warning', 'Qarzdorliklar yoshi tahlili (30/60/90+ kun)', 'Debitorlik va kreditorlik, kontragentlar kesimi', ['Qarzdorlik', '14 bet'], '22.11.2026'], ['scale', 'purple', "Qonunchilik o'zgarishlari ta'siri: noyabr", "Ish haqi hisoblash tartibi o'zgarishi, 2 814 tashkilot", ['Qonunchilik', '7 bet'], '16.11.2026']];
    return `${pageHead('file', 'AI hisobotlari', "SI tomonidan tayyorlangan tahliliy va revizion hisobotlar · PDF, Word, Excel", `<button class="btn btn-p" data-go="chat">${ic('sparkles', 16)} Hisobot so'rash</button>`)}
    <div class="grid g-111" id="h-list">${R.map(r => `<div class="card rep"><div style="display:flex;justify-content:space-between;align-items:flex-start"><span class="rep-ic" style="color:var(--${r[1]});background:var(--${r[1]}-soft)">${ic(r[0], 20)}</span><span class="badge b-info nodot">${ic('sparkles', 11)} SI tayyorladi</span></div><h4>${r[2]}</h4><p>${r[3]}</p><div class="m">${r[4].map(t => `<span class="tag">${t}</span>`).join('')}<span class="tag">${ic('cal', 11)} ${r[5]}</span></div>
      <div class="f"><span class="sub-t">Manbalar: 6 modul</span><div class="acts">${['PDF', 'Word', 'Excel'].map(x => `<button class="btn btn-sm" data-toast="${x} yuklab olindi (demo)">${x}</button>`).join('')}</div></div></div>`).join('')}</div>
    ${card('h-sched', 'Rejalashtirilgan avtomatik hisobotlar', `<div class="tbl-w"><table class="tbl"><thead><tr><th>Hisobot</th><th>Davriylik</th><th>Qabul qiluvchilar</th><th>Format</th><th>Keyingi</th><th>Holat</th></tr></thead><tbody>
      ${[['Monitoring dayjesti', 'Har kuni 08:00', 'Rahbariyat', 'PDF', '28.11.2026 08:00'], ['Hududlar reytingi', 'Har dushanba', 'Hududiy rahbarlar', 'PDF, Excel', '30.11.2026'], ['Smeta ijrosi', 'Har oy, 3-sana', 'Moliya departamenti', 'Excel', '03.12.2026'], ["Muddati o'tgan topshiriqlar", 'Har kuni 09:00', "Mas'ul ijrochilar", 'Email', '28.11.2026 09:00'], ['Choraklik reviziya xulosasi', 'Har chorak', 'Rahbariyat, revizorlar', 'Word', '05.01.2027']].map(s => `<tr><td class="t-main">${s[0]}</td><td>${s[1]}</td><td class="sub-t">${s[2]}</td><td><span class="tag">${s[3]}</span></td><td class="mono">${s[4]}</td><td><span class="sw on"></span></td></tr>`).join('')}
      </tbody></table></div>`, `<button class="btn btn-sm" data-toast="Yangi jadval (demo)">${ic('plus', 13)} Qo'shish</button>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
};

/* ===================== 11. Boshqaruv › Tizim holati ===================== */
PAGES['settings/system'] = {
  sections: [['z-infra', 'Infratuzilma va xavfsizlik'], ['z-rules', 'Nazorat qoidalari']],
  render() {
    // Ma'lumot manbalari (E-Moliya bazasi, CDC, reyestrlar) — Integratsiya bo'limida; rollar — Foydalanuvchilar va rollar bo'limida
    const infra = [['server', 'Til modeli (ichki GPU server)', 'Faol · 41% yuklama', 'ok'], ['book', 'Qonunchilik bazasi', 'Yangilandi: 27.11 06:00', 'ok'], ['shield', "O'zgarmas audit jurnali", '18.2 mln yozuv · xesh zanjiri', 'ok'], ['globe', 'Tashqi internetga chiqish', 'Bloklangan', 'ok'], ['mail', 'Email shlyuzi', 'Faol', 'ok']];
    const links = [['integration', 'puzzle', "Ma'lumot manbalari: Integratsiya"], ['settings/access', 'users', 'Foydalanuvchilar va rollar']].filter(l => canAccess(l[0]));
    const rules = [['IH-004', 'Bir davr uchun takroriy ish haqi', 'Ish haqi', 'crit', 1], ['IH-011', "Bo'shatilgandan keyingi to'lov", 'Ish haqi', 'crit', 1], ['XR-014', "Xaridni bo'lib yuborish", 'Xaridlar', 'high', 1], ['XR-021', 'Chegara yaqinidagi summalar', 'Xaridlar', 'mid', 1], ['XR-033', 'Narx medianidan >30% og\'ish', 'Xaridlar', 'high', 1], ['BG-012', 'Takroriy hisobvaraq-faktura', "Bank-G'azna", 'mid', 1], ['BX-007', "Noto'g'ri hisobvaraq", 'Buxgalteriya', 'mid', 1], ['AU-002', "O'zi yaratib o'zi tasdiqlash", 'Audit jurnali', 'high', 1], ['TM-005', 'Manfiy ombor qoldig\'i', 'TMZ', 'low', 0]];
    return `${pageHead('sliders', 'Tizim holati', 'Infratuzilma, xavfsizlik va nazorat qoidalari', links.map(l => `<button class="btn" data-go="${l[0]}">${ic(l[1], 16)} ${l[2]}</button>`).join(''))}
    <div class="grid g-11">
      ${card('z-infra', 'Infratuzilma va xavfsizlik holati', infra.map(i => `<div class="chan"><span class="l">${ic(i[0], 17)}${i[1]}</span><span style="display:flex;gap:8px;align-items:center"><span class="sub-t">${i[2]}</span><span class="${i[3] === 'ok' ? 'ok-c' : 'warn-c'}">${ic(i[3] === 'ok' ? 'checkc' : 'alert', 16)}</span></span></div>`).join(''))}
      ${card('', 'Xavfsizlik tamoyillari', ["SI bazaga erkin SQL yubormaydi — faqat nazoratli API va faqat o'qish huquqi", "Har bir foydalanuvchi faqat o'z vakolati doirasidagi ma'lumotni ko'radi (qator darajasida)", "Har bir so'rov va ma'lumotga murojaat audit jurnalida qayd etiladi", "To'lov, tasdiqlash, bekor qilish — faqat inson tasdig'i bilan", 'Maxfiy ma\'lumotlar shifrlangan, zaxira nusxa har kuni', "Moliyaviy ma'lumotlar tashqi internetga chiqmaydi"].map(r => `<div class="rule" style="padding:6px 0;font-size:calc(13px * var(--fs, 1))">${ic('lock', 15)}<span>${r}</span></div>`).join(''))}
    </div>
    ${card('z-rules', 'Nazorat qoidalari katalogi <small>1 146 ta qoida · ko\'rsatilgan: 9</small>', `<div class="tbl-w"><table class="tbl"><thead><tr><th>ID</th><th>Qoida</th><th>Yo'nalish</th><th>Xavf</th><th>Versiya</th><th>Faol</th></tr></thead><tbody>${rules.map(r => `<tr><td class="mono">${r[0]}</td><td class="t-main">${r[1]}</td><td><span class="tag">${r[2]}</span></td><td>${riskBadge(r[3])}</td><td class="mono">v2.${r[0].length % 4}</td><td><span class="sw ${r[4] ? 'on' : ''}" data-sw style="cursor:pointer"></span></td></tr>`).join('')}</tbody></table></div>`, `<button class="btn btn-sm" data-toast="Yangi qoida (demo)">${ic('plus', 13)} Qoida</button>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  mount() { $$('[data-sw]').forEach(s => s.onclick = () => { s.classList.toggle('on'); toast(s.classList.contains('on') ? 'Qoida yoqildi' : "Qoida o'chirildi", 'sliders'); }); },
};

/* ===================== Ishga tushirish ===================== */
/* Ishga tushirish — extra.js oxirida */
