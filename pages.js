'use strict';
/* ===================== Umumiy demo ma'lumotlar ===================== */
const TOT_IH = sum(REGIONS.map(r => r.ih));
REGIONS.forEach(r => { r.use = +(70 + rnd() * 24).toFixed(1); r.debt = +(r.ih * .19 * (1 + (r.risk - 50) / 90)).toFixed(1); r.fin = +(r.ih / TOT_IH * 8742.6).toFixed(1); r.issues = Math.round(r.risk * 1.55 + rnd() * 20); });
const CATS = [
  { n: 'Texnik xato', v: 312, c: 'var(--cyan)' }, { n: 'Buxgalteriya xatosi', v: 248, c: 'var(--primary)' },
  { n: 'Hujjatlar kamchiligi', v: 221, c: 'var(--purple)' }, { n: 'Moliyaviy xavf', v: 164, c: 'var(--orange)' },
  { n: 'Huquqiy nomuvofiqlik', v: 118, c: 'var(--danger)' }, { n: 'Jarayon buzilishi', v: 109, c: 'var(--warning)' },
  { n: 'Shubhali operatsiya', v: 74, c: 'var(--pink)' }, { n: 'Tizimli kamchilik', v: 38, c: 'var(--success)' },
];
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
      <aside class="card chat-ctx" id="ctxCard"><div id="ctxDet" class="cd" hidden></div><div id="ctxDef" class="ctx-def">
        <div class="sec-t">${ic('pin', 14)} Suhbat konteksti</div>
        <div class="sub-t">SI oldingi savollardagi parametrlarni eslab qoladi</div>
        <div id="ctxBox"></div>
        <div class="sec-t" style="margin-top:12px">${ic('shield', 14)} Ishonchlilik qoidalari</div>
        ${["Raqamlar faqat bazadagi yozuvlardan olinadi", "Hisob-kitobni matematik dvigatel bajaradi", "Har javobda davr, modul va metodika ko'rsatiladi", "Prognoz haqiqiy ma'lumotdan ajratiladi", "Shubha qonunbuzilish deb e'lon qilinmaydi", "Ma'lumot yetmasa — ochiq aytiladi"].map(r => `<div class="rule">${ic('checkc', 14)}<span>${r}</span></div>`).join('')}
        <div class="sec-t" style="margin-top:12px">${ic('globe', 14)} Tillar</div>
        <div class="sub-t">O'zbek (adabiy va shevalar), rus, ingliz. Javob savol berilgan tilda qaytariladi.</div>
        <div class="note info cd-hint">${ic('info', 16)}<div>Javobdagi xodim, hudud yoki tashkilot qatorini bosing — uning tafsiloti shu panelda ochiladi.</div></div>
      </div></aside></div>`;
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
      CHARTS.length = 0; closeEnt(); draw();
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
      closeEnt(); box.innerHTML = NEW_CHAT_HTML(); renderCtx(); inp.focus();
    };
    inp.focus();
  },
};

/* Kamchilik tafsiloti (Topshiriqlar kartochkasi) va yangi reviziya topshirig'i (AI Chat) */
function openFinding(f) {
  const fields = [['Kamchilik nomi', f.title], ['Tashkilot va hudud', `${f.org}, ${f.reg}`], ['Operatsiya turi', f.dir], ['Operatsiya sanasi', f.date], ['Hujjat raqami / ID', `<span class="mono">${f.doc}</span>`], ['Aniqlangan summa', f.sum ? fmt(f.sum) + " mln so'm" : '—'], ['Batafsil tavsif', f.desc], ['Aniqlash asosi (ma\'lumotlar)', f.basis], ['Tegishli norma', `${f.norm} <a class="sub-t" style="color:var(--primary);cursor:pointer" data-go="legal">→ ochish</a>`], ['Ehtimoliy sabab', f.cause], ["Moliyaviy va tashkiliy oqibat", f.effect], ['Tavsiya etiladigan chora', f.action], ["Mas'ul bo'lim / ijrochi", f.who], ['Joriy maqom', `<span class="badge b-info">${f.st}</span>`]];
  openDrawer(`${drHead(f.title, f.id + ' · ' + f.cat, `<div style="display:flex;gap:6px;margin-top:8px">${riskBadge(f.risk)}<span class="tag">${f.dir}</span></div>`)}
    <div class="dr-b">
      <div class="note warn">${ic('shield', 16)}<div>Bu <b>shubhali holat</b>. SI dalillarni to'pladi va muqobil izohlarni tekshirdi, ammo yakuniy baho mas'ul revizor tomonidan beriladi.</div></div>
      <div>${fields.map(x => `<div class="fld"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>
      <div><div class="sec-t" style="margin-bottom:6px">${ic('db', 14)} Dalillar</div>${['Asosiy yozuv: ' + f.doc, "Bog'liq bank to'lovlari: 2 ta", 'Audit jurnali: yaratish/tasdiqlash izlari', 'Tarixiy solishtirish: 2024–2026'].map(d => `<div class="rule">${ic('file', 14)}<span>${d}</span></div>`).join('')}</div>
      <div><div class="sec-t" style="margin-bottom:6px">${ic('help', 14)} Tekshirilgan muqobil izohlar</div>${["Qonuniy qayta hisob-kitob (buyruq bor-yo'qligi) — tasdiqlanmadi", "Avvalgi davr tuzatishi — tasdiqlanmadi", "Texnik takrorlanish (bekor qilingan yozuv) — tekshirilmoqda"].map(d => `<div class="rule">${ic('checkc', 14)}<span>${d}</span></div>`).join('')}</div>
    </div>
    <div class="dr-f"><button class="btn btn-p" data-toast="Nazorat kartochkasi yaratildi, mas'ulga xabarnoma yuborildi (demo)">${ic('listcheck', 15)} Nazorat kartochkasi</button><button class="btn" data-go="chat">${ic('sparkles', 15)} AI'dan so'rash</button><button class="btn" data-toast="Dalolatnoma PDF tayyorlandi (demo)">${ic('download', 15)} PDF</button></div>`);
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

/* ===================== 6. Qonunchilik ===================== */
const DOCS = [
  ["Davlat xaridlari to'g'risida", 'Qonun', 'Amalda', '01.03.2026 tahriri', 'b-low'], ['Budjet kodeksi', 'Kodeks', 'Amalda', "2026 yil o'zgartirishlari", 'b-low'], ['Mehnat kodeksi', 'Kodeks', 'Amalda', '2025 tahriri', 'b-low'],
  ["Buxgalteriya hisobi to'g'risida", 'Qonun', 'Amalda', '2024 tahriri', 'b-low'], ["Budjet tashkilotlarida ish haqi hisoblash tartibi", 'VM qarori', "O'zgartirilgan", '15.11.2026 yangi tahrir', 'b-mid'],
  ['Smetani tuzish va ijro etish tartibi', 'VM qarori', 'Amalda', '2025 tahriri', 'b-low'], ["Budjetdan tashqari mablag'larni sarflash tartibi", 'Idoraviy', 'Bekor qilingan', '31.12.2025 dan', 'b-crit'],
  ["Inventarizatsiya o'tkazish tartibi", 'BHMS', 'Amalda', '2023 tahriri', 'b-low'], ['Xizmat safari xarajatlarini qoplash', 'VM qarori', 'Amalda', '2026 tahriri', 'b-low'], ['Ichki nazorat reglamenti', 'Ichki', 'Amalda', '2026 tahriri', 'b-low'],
];
PAGES.legal = {
  sections: [], // yon panelda "Sahifa qismlari" ko'rsatilmaydi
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

/* ===================== 8. Topshiriqlar (ijro nazorati) ===================== */
/* Doska — muhimlik va shoshilinchlik matritsasi: ustunlar [nomi, rang, demo kartochkalar, izoh]. Shu brauzerda (localStorage) saqlanadi:
   em-task-cards — "+ Kartochka" formasida yaratilganlar; em-task-board — ustunlardagi tartib va demo kartochkalar tahriri. */
const TASK_COLS = [
  ['Muhim va shoshilinch', 'danger', ['RV-2026-0412', 'RV-2026-0402', 'RV-2026-0307', 'RV-2026-0371'], 'Zudlik bilan bajarilishi lozim'],
  ['Muhim, ammo shoshilinch emas', 'orange', ['RV-2026-0388', 'RV-2026-0359', 'RV-2026-0344'], 'Belgilangan muddatda bajariladi'],
  ['Shoshilinch, ammo muhim emas', 'yellow', ['RV-2026-0318', 'RV-2026-0296'], 'Tezroq hal etish tavsiya etiladi'],
  ['Shoshilinch ham, muhim ham emas', 'sky', ['RV-2026-0271'], 'Keyingi muddatga qoldirilishi mumkin'],
  ['Bajarilgan', 'success', ['RV-2026-0331', 'RV-2026-0284'], 'Yakunlangan vazifalar'],
];
const TASK_FIRST = TASK_COLS[0][0], TASK_DONE = 'Bajarilgan';
const TASK_SOON_DAYS = 7; // "Muddati yaqin": shuncha kun ichida
/* Demo kartochkalar muddati — sahifa ochilgan paytdan necha soat keyin (manfiy — kechikkan; null — muddatsiz).
   Shunda demo har doim real ko'rinadi: bir nechtasi yaqin, bir nechtasi kechikkan. */
const TASK_DUE_H = { 'RV-2026-0412': 5, 'RV-2026-0402': 30, 'RV-2026-0307': 52, 'RV-2026-0371': -507, 'RV-2026-0344': 98, 'RV-2026-0296': -386, 'RV-2026-0271': 458, 'RV-2026-0388': 218, 'RV-2026-0318': -555, 'RV-2026-0359': 78, 'RV-2026-0331': null, 'RV-2026-0284': null };
/* Muddat filtri: [kalit, nomi] */
const TASK_FLT = [['all', 'Hammasi'], ['over', 'Kechiktirilgan'], ['today', 'Bugun'], ['24h', '24 soat ichida'], ['7d', '7 kun ichida'], ['30d', '30 kun ichida'], ['range', 'Oraliq']];
const TASK_FLT_KEY = 'em-task-filter';
const TASK_DIRS = ['Ish haqi', 'Xaridlar', 'Buxgalteriya', "Bank-G'azna", 'Qarzdorlik', 'Asosiy vositalar', 'TMZ', 'Budjet', 'Pensiya'];
const TASK_KEY = 'em-task-cards', BOARD_KEY = 'em-task-board';
const tkGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : d; } catch (e) { return d; } };
const tkSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* saqlash shart emas */ } };
/* Eski ustun nomi bilan saqlangan kartochka birinchi ustunga o'tadi */
const TASKS_NEW = (() => { const a = tkGet(TASK_KEY, []); return Array.isArray(a) ? a.filter(t => t && t.id).map(t => TASK_COLS.some(c => c[0] === t.col) ? t : { ...t, col: TASK_FIRST, st: TASK_FIRST }) : []; })();
/* Saqlangan tartibni tekshiradi: har bir kartochka bitta ustunda, bir marta; yangilari o'z joyiga qo'shiladi */
const TASK_BOARD = (() => {
  const b = tkGet(BOARD_KEY, {}), cols = b.cols && typeof b.cols === 'object' ? b.cols : {};
  const known = new Set([...TASK_COLS.flatMap(c => c[2]), ...TASKS_NEW.map(t => t.id)]), seen = new Set(), out = {};
  TASK_COLS.forEach(c => { out[c[0]] = (Array.isArray(cols[c[0]]) ? cols[c[0]] : []).filter(id => known.has(id) && !seen.has(id) && seen.add(id)); });
  TASKS_NEW.slice().reverse().forEach(t => { if (!seen.has(t.id)) { seen.add(t.id); out[t.col].unshift(t.id); } });
  TASK_COLS.forEach(c => c[2].forEach(id => { if (!seen.has(id)) { seen.add(id); out[c[0]].push(id); } }));
  return { cols: out, edits: b.edits && typeof b.edits === 'object' ? b.edits : {} };
})();
const tasksSave = () => { tkSet(TASK_KEY, TASKS_NEW); tkSet(BOARD_KEY, TASK_BOARD); };
const isoLocal = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
/* Muddat daqiqagacha: 'YYYY-MM-DDTHH:MM' (mahalliy vaqt) — matn sifatida solishtiriladi */
const isoDT = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
const nowDT = () => isoDT(new Date());
const dtAfter = h => isoDT(new Date(Date.now() + h * 36e5));
const dueNorm = s => /^\d{4}-\d\d-\d\d$/.test(s || '') ? s + 'T18:00' : (s || ''); // eski (faqat sana) qiymatlar — kun oxiri 18:00
const dtShow = s => `${isoDMY(s.slice(0, 10))} ${s.slice(11, 16)}`;
const TASK_DUE = (() => { const q = 9e5, o = {}; Object.entries(TASK_DUE_H).forEach(([id, h]) => { o[id] = h == null ? '' : isoDT(new Date(Math.round((Date.now() + h * 36e5) / q) * q)); }); return o; })();
const isoDMY = s => s.split('-').reverse().join('.');
const unesc = s => { const t = document.createElement('textarea'); t.innerHTML = s == null || s === '—' ? '' : String(s); return t.value; };
const taskColOf = id => Object.keys(TASK_BOARD.cols).find(c => TASK_BOARD.cols[c].includes(id));
const taskMine = id => TASKS_NEW.find(x => x.id === id);
const taskF = id => {
  const m = taskMine(id); if (m) return { ...m, st: m.col };
  const f = FINDINGS.find(x => x.id === id); if (!f) return null;
  return { ...f, ...(TASK_BOARD.edits[id] || {}), st: taskColOf(id) || f.st };
};
const taskDueIso = id => { const f = taskF(id); return f.dueIso != null ? dueNorm(f.dueIso) : (TASK_DUE[id] || ''); };
const taskOver = id => { const due = taskDueIso(id); return taskColOf(id) !== TASK_DONE && !!due && due < nowDT(); };
/* Muddati yaqin: bajarilmagan, kechikmagan va muddati TASK_SOON_DAYS kun ichida */
const taskSoon = id => { const due = taskDueIso(id); return taskColOf(id) !== TASK_DONE && !!due && due >= nowDT() && due <= dtAfter(TASK_SOON_DAYS * 24); };
/* Qolgan / o'tgan vaqt: "2 kun 4 soat", "3 soat 15 daq", "40 daq" */
const taskLeft = due => {
  const m = Math.round(Math.abs(new Date(due) - Date.now()) / 6e4), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mm = m % 60;
  return d ? `${d} kun${h ? ` ${h} soat` : ''}` : h ? `${h} soat${mm ? ` ${mm} daq` : ''}` : `${Math.max(1, mm)} daq`;
};
/* Ustunda: muddati eng yaqini tepada, muddatsizlar oxirida */
const taskSort = ids => ids.slice().sort((a, b) => { const x = taskDueIso(a) || '\uffff', y = taskDueIso(b) || '\uffff'; return x < y ? -1 : x > y ? 1 : 0; });
/* Holat: bajarilgan / muddati o'tgan / muddati yaqin / ijroda — [nomi, badge klassi, rang tokeni, ikon] */
const taskStatus = id => taskColOf(id) === TASK_DONE ? ['Bajarilgan', 'b-low', 'success', 'checkc'] : taskOver(id) ? ["Muddati o'tgan", 'b-crit', 'danger', 'alert'] : taskSoon(id) ? ['Muddati yaqin', 'b-mid', 'warning', 'hourglass'] : ['Ijroda', 'b-info', 'primary', 'activity'];
/* Ko'rsatkich bloklari (ikkala sahifada bir xil dizayn): [nomi, soni, rang, ikon, izoh] */
const taskStatHtml = s => s.map(x => `<div class="card t-stat" style="--tc:var(--${x[2]})"><span class="t-stat-ic">${ic(x[3], 26, 2)}</span><div class="t-stat-b"><div class="t-stat-n">${x[0]}</div><div class="kpi-v">${x[1]}</div><div class="sub-t">${x[4]}</div></div><span class="t-stat-wm" aria-hidden="true">${ic(x[3], 96, 1.6)}</span></div>`).join('');
/* Muddat filtri qatori (#t-bar): bosilganda / sana kiritilganda joriy sahifa yangilanadi */
function taskBarBind() {
  const P = PAGES.tasks, bar = $('#t-bar');
  bar.addEventListener('click', e => {
    const c = e.target.closest('[data-tf]'); if (!c || c.dataset.tf === P.flt.k) return;
    P.flt.k = c.dataset.tf; tkSet(TASK_FLT_KEY, P.flt); P.refresh();
  });
  bar.addEventListener('change', e => {
    const r = e.target.closest('[data-tr]'); if (!r) return;
    P.flt[r.dataset.tr] = r.value; tkSet(TASK_FLT_KEY, P.flt); P.refresh();
  });
  /* Muddat daqiqagacha: har daqiqada "qoldi"/"kechikdi" yangilanadi (sudrash, forma yoki menyu ochiq bo'lsa — kutadi) */
  state.timers.push(setInterval(() => {
    const b = $('#t-board');
    if (!$('#t-bar') || (b && b.classList.contains('dragging')) || $('#modal').classList.contains('on') || $('.t-menu') || $('#t-bar').contains(document.activeElement)) return;
    P.refresh();
  }, 6e4));
}
const taskIni = w => w.split('·').pop().trim().split(' ').filter(Boolean).map(x => x[0]).join('').slice(0, 2);

PAGES.tasks = {
  sections: [['t-stats', "Ko'rsatkichlar"], ['t-board', 'Muhimlik doskasi']],
  fresh: null,
  render() {
    return `${pageHead('pie', "Ko'rsatkichlar", "Kamchiliklar ijrosi nazorati: muhimlik va shoshilinchlik doskasi", `<button class="btn" data-toast="Takroriy kamchiliklar: 9 ta tizimli muammo (demo)">${ic('refresh', 15)} Takroriylar</button><button class="btn btn-p" id="t-add">${ic('plus', 16)} Kartochka</button>`)}
    <div class="grid g-4" id="t-stats">${this.statsHtml()}</div>
    <div class="t-bar" id="t-bar">${this.fltHtml()}</div>
    <div class="sub-t t-hint">${ic('info', 13)}<span>Ustunda kartochkalar muddati bo'yicha tartiblanadi — eng yaqini tepada. Kartochkani boshqa ustunga sudrab o'tkazing (sensorli ekranda — bosib turib, keyin suring). Bosilsa — tafsilot, ${ic('edit', 12)} — tahrirlash.</span></div>
    <div class="kb" id="t-board">${this.boardHtml()}</div>`;
  },
  /* [nomi, soni, rang, ikon, izoh] */
  statsHtml() {
    const all = Object.values(TASK_BOARD.cols).flat(), n = all.length;
    const done = TASK_BOARD.cols[TASK_DONE].length, soon = all.filter(taskSoon).length, late = all.filter(taskOver).length;
    const pct = v => n ? Math.round(v / n * 100) : 0;
    const s = [
      ['Umumiy rejalar', n, 'primary', 'listcheck', 'Nazoratdagi barcha vazifalar'],
      ['Bajarilgan vazifalar', done, 'success', 'checkc', `Jamining ${pct(done)}% i yakunlangan`],
      ['Muddati yaqin', soon, 'warning', 'hourglass', `${TASK_SOON_DAYS} kun ichida bajarilishi kerak`],
      ['Kechiktirilgan', late, 'danger', 'alert', 'Ijro muddati o\'tib ketgan'],
    ];
    return taskStatHtml(s);
  },
  /* Muddat filtri: { k, from, to } — shu brauzerda saqlanadi */
  flt: (() => { const f = tkGet(TASK_FLT_KEY, {}); return { k: TASK_FLT.some(x => x[0] === f.k) ? f.k : 'all', from: f.from || '', to: f.to || '' }; })(),
  fltOk(id) {
    const { k, from, to } = this.flt, due = taskDueIso(id);
    if (k === 'all') return true;
    if (!due) return false;
    if (k === 'over') return taskOver(id);
    if (k === 'today') return due.slice(0, 10) === nowDT().slice(0, 10);
    if (k === 'range') return (!from || due >= from) && (!to || due <= to);
    const h = { '24h': 24, '7d': 168, '30d': 720 }[k];
    return due >= nowDT() && due <= dtAfter(h);
  },
  fltHtml() {
    const f = this.flt, all = Object.values(TASK_BOARD.cols).flat(), n = all.filter(id => this.fltOk(id)).length;
    return `<span class="t-bar-l">${ic('clock', 15, 2.2)} Muddat bo'yicha:</span>
      <div class="filter-chips">${TASK_FLT.map(([k, t]) => `<button class="fchip ${f.k === k ? 'on' : ''}" data-tf="${k}">${t}</button>`).join('')}</div>
      ${f.k === 'range' ? `<div class="t-range"><label>dan<input type="datetime-local" step="60" data-tr="from" value="${esc(f.from)}"></label><label>gacha<input type="datetime-local" step="60" data-tr="to" value="${esc(f.to)}"></label></div>` : ''}
      <span class="t-bar-n">${f.k === 'all' ? `Jami: <b>${all.length}</b>` : `Topildi: <b>${n}</b> / ${all.length}`}</span>`;
  },
  cardHtml(id) {
    const f = taskF(id), o = taskOver(id), due = taskDueIso(id), done = taskColOf(id) === TASK_DONE, soon = taskSoon(id);
    return `<div class="kb-c ${o ? 'overdue' : ''} ${id === this.fresh ? 'kb-fresh' : ''}" data-fid="${id}" tabindex="0"><div class="id"><span class="mono">${id}</span><span class="kb-r">${riskBadge(f.risk)}<button class="kb-ed" data-edit title="Tahrirlash" aria-label="${id} kartochkasini tahrirlash">${ic('edit', 13, 2.1)}</button></span></div><b>${f.title}</b><div class="sub-t">${shortReg(f.reg)} · ${f.org}</div><div class="f"><span style="display:flex;gap:6px;align-items:center"><span class="mini-av">${taskIni(f.who)}</span>${f.who.split('·')[0].trim()}</span><span class="${o ? 'down' : ''}" style="font-weight:600;white-space:nowrap" title="Ijro muddati">${ic('cal', 12)} ${due ? dtShow(due) : '—'}</span></div>${o ? `<span class="badge b-crit" style="align-self:flex-start">Muddati o'tgan · ${taskLeft(due)}</span>` : due && !done ? `<span class="badge ${soon ? 'b-mid' : 'b-muted'} nodot t-left">${ic('clock', 11, 2.4)} ${taskLeft(due)} qoldi</span>` : ''}</div>`;
  },
  boardHtml() {
    return TASK_COLS.map((c, i) => { const ids = taskSort(TASK_BOARD.cols[c[0]]).filter(id => this.fltOk(id)); return `<div class="kb-col kb-tone" data-col="${i}" style="--kc:var(--${c[1]})"><div class="kb-h"><span class="kb-t"><i class="dot"></i>${c[0]}</span><span>${ids.length}</span></div><div class="kb-d">${c[3]}</div>
      ${ids.map(id => this.cardHtml(id)).join('')}${ids.length ? '' : `<div class="kb-empty">${this.flt.k === 'all' ? "Kartochka yo'q — bu yerga sudrab tashlang" : "Bu muddat bo'yicha kartochka yo'q"}</div>`}</div>`; }).join('');
  },
  /* Sahifani qayta chizmasdan doska va ko'rsatkichlarni yangilaydi (aylantirish joyi saqlanadi).
     Nazorat kartochkalari sahifasida — o'sha sahifaning jadvali yangilanadi (forma va tafsilot ikkala sahifada umumiy) */
  refresh() {
    if (state.page === 'tasks/list') return PAGES['tasks/list'].refresh();
    const b = $('#t-board'); if (!b) return;
    const x = b.scrollLeft; b.innerHTML = this.boardHtml(); b.scrollLeft = x;
    $('#t-stats').innerHTML = this.statsHtml();
    $('#t-bar').innerHTML = this.fltHtml();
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
    taskBarBind();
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
    const today = new Date(), d14 = new Date(); d14.setDate(d14.getDate() + 14); d14.setHours(18, 0, 0, 0);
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
        <label class="form-r" data-req="due"><span>Ijro muddati (sana va vaqt) ${req}</span><input name="due" type="datetime-local" step="60"></label>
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
    const val = ed ? { title: ed.title, org: ed.org, dept: parts[0] || '', who: parts.length > 1 ? parts[parts.length - 1] : '', sum: ed.sum || '', due: taskDueIso(id), desc: ed.desc, action: ed.action } : { due: isoDT(d14) };
    Object.entries(val).forEach(([k, v]) => { el[k].value = unesc(v).trim(); });
    setSel(el.reg, ed ? unesc(ed.reg) : 'Toshkent viloyati'); setSel(el.dir, ed ? unesc(ed.dir) : 'Ish haqi'); setSel(el.cat, ed ? unesc(ed.cat) : 'Moliyaviy xavf');
    setSel(el.risk, ed ? ed.risk : 'mid'); setSel(el.col, ed ? taskColOf(id) : TASK_FIRST);
    const v = k => el[k].value.replace(/·/g, '-').replace(/\s+/g, ' ').trim();
    fm.oninput = e => { const r = e.target.closest('.form-r'); if (r) r.classList.remove('err'); if (!$$('#t-form .form-r.err').length) $('#t-err').hidden = true; };
    fm.onsubmit = e => {
      e.preventDefault();
      /* Bajarilgan kartochkada muddat majburiy emas */
      const bad = $$('#t-form [data-req]').filter(r => !(r.dataset.req === 'due' && v('col') === TASK_DONE) && !v(r.querySelector('input').name));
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

/* ===================== 8.1 Topshiriqlar › Nazorat kartochkalari (jadval) ===================== */
/* Doskadagi kartochkalar bir ro'yxatda, muddati eng yaqinidan boshlab. Ma'lumot, forma, filtr — Ko'rsatkichlar sahifasi bilan umumiy */
ICONS.dots = '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>';
PAGES['tasks/list'] = {
  sections: [['t-stats', "Ko'rsatkichlar"], ['t-list', 'Nazorat varaqalari']],
  render() {
    return `${pageHead('listcheck', 'Nazorat kartochkalari', "Barcha nazorat varaqalari: berilgan sana, ijro muddati va holati — muddati eng yaqini tepada", `<button class="btn btn-p" id="t-add">${ic('plus', 16)} Kartochka</button>`)}
    <div class="grid g-4" id="t-stats">${this.statsHtml()}</div>
    <div class="t-bar" id="t-bar">${PAGES.tasks.fltHtml()}</div>
    ${card('t-list', `<span class="card-ic">${ic('listcheck', 18, 2.2)}</span>Nazorat varaqalari`, `<div class="tbl-w" id="t-tbl">${this.tableHtml()}</div>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  statsHtml() {
    const all = Object.values(TASK_BOARD.cols).flat(), n = all.length;
    const done = TASK_BOARD.cols[TASK_DONE].length, soon = all.filter(taskSoon).length, late = all.filter(taskOver).length, act = n - done;
    return taskStatHtml([
      ['Jami topshiriqlar', n, 'primary', 'listcheck', 'Nazoratdagi barcha nazorat varaqalari'],
      ['Ijro muddati yaqinlashgan', soon, 'warning', 'hourglass', `${TASK_SOON_DAYS} kun ichida bajarilishi kerak`],
      ['Bajarilgan', done, 'success', 'checkc', `Jamining ${n ? Math.round(done / n * 100) : 0}% i yakunlangan`],
      ['Ijro jarayonida', act, 'purple', 'activity', late ? `Shundan ${late} tasi kechikkan` : "Kechikkan topshiriq yo'q"],
    ]);
  },
  tableHtml() {
    const P = PAGES.tasks, ids = taskSort(Object.values(TASK_BOARD.cols).flat()).filter(id => P.fltOk(id));
    return ids.length ? `<table class="tbl t-tbl"><thead><tr><th class="t-no-h">№</th><th>Nazorat varaqasi</th><th>Berilgan sana</th><th>Ijro muddati</th><th>Holati</th><th class="t-act-h">Amallar</th></tr></thead><tbody>
      ${ids.map((id, i) => {
        const f = taskF(id), due = taskDueIso(id), st = taskStatus(id), o = taskOver(id), done = st[0] === 'Bajarilgan', col = TASK_COLS.find(c => c[0] === taskColOf(id));
        const desc = f.desc && f.desc !== '—' ? `<div class="t-desc">${f.desc}</div>` : '';
        /* Sana katagi: kalendar belgisi + sana, ostida qo'shimcha satrlar */
        const dateCell = (main, subs = [], cls = '') => `<div class="t-date ${cls}"><span class="t-cal">${ic('cal', 16, 2)}</span><div><b class="mono">${main}</b>${subs.map(x => `<small>${x}</small>`).join('')}</div></div>`;
        const left = done ? 'Yakunlangan' : o ? `${taskLeft(due)} kechikdi` : `${taskLeft(due)} qoldi`;
        return `<tr class="click t-row ${id === P.fresh ? 't-fresh' : ''}" data-fid="${id}" style="--sc:var(--${st[2]})">
          <td class="t-no"><span>${i + 1}</span></td>
          <td class="t-doc"><div class="t-main">${f.title}</div>${desc}<div class="t-meta"><span class="mono">${id}</span><span class="t-pri" style="--kc:var(--${col[1]})"><i class="dot"></i>${col[0]}</span><span>${shortReg(f.reg)} · ${f.org}</span></div></td>
          <td class="t-nw">${dateCell(f.date || '—', [], 't-given')}</td>
          <td class="t-nw">${due ? dateCell(dtShow(due).slice(0, 10), [`${ic('clock', 11, 2.4)} ${dtShow(due).slice(11)}`, left], 't-due') : dateCell('—', ['Belgilanmagan'], 't-given')}</td>
          <td class="t-nw"><span class="t-st">${ic(st[3], 14, 2.4)}<span>${st[0]}</span></span></td>
          <td class="t-acts"><button class="t-act" data-a="view" title="Ko'rish" aria-label="${id}: ko'rish">${ic('eye', 16, 2)}</button><button class="t-act" data-a="stat" title="Ijro tahlili" aria-label="${id}: ijro tahlili">${ic('bar', 16, 2)}</button><button class="t-act" data-a="more" title="Boshqa amallar" aria-label="${id}: boshqa amallar" aria-haspopup="menu">${ic('dots', 16, 2.6)}</button></td>
        </tr>`;
      }).join('')}</tbody></table>`
      : `<div class="rc-empty">${ic('search', 20)}<b>${P.flt.k === 'all' ? "Nazorat varaqasi yo'q" : "Bu muddat bo'yicha nazorat varaqasi yo'q"}</b><span>Muddat filtrini o'zgartiring yoki yangi kartochka qo'shing.</span></div>`;
  },
  refresh() {
    if (!$('#t-tbl')) return;
    taskMenuClose();
    $('#t-tbl').innerHTML = this.tableHtml();
    $('#t-stats').innerHTML = this.statsHtml();
    $('#t-bar').innerHTML = PAGES.tasks.fltHtml();
    const n = PAGES.tasks.fresh && $(`#t-tbl [data-fid="${PAGES.tasks.fresh}"]`);
    if (n) n.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    PAGES.tasks.fresh = null;
  },
  mount() {
    const P = PAGES.tasks;
    $('#t-add').onclick = () => P.form();
    $('#t-tbl').addEventListener('click', e => {
      const tr = e.target.closest('tr[data-fid]'); if (!tr) return;
      const id = tr.dataset.fid, a = e.target.closest('[data-a]');
      if (!a || a.dataset.a === 'view') return P.open(id);
      if (a.dataset.a === 'stat') return taskStatDrawer(id);
      taskMenu(a, id);
    });
    taskBarBind();
  },
};

/* Ijro tahlili: berilgan sanadan muddatgacha o'tgan vaqt, qolgan vaqt va bosqichlar */
function taskStatDrawer(id) {
  const f = taskF(id), due = taskDueIso(id), st = taskStatus(id), done = st[0] === 'Bajarilgan', col = TASK_COLS.find(c => c[0] === taskColOf(id));
  const start = f.date && /^\d\d\.\d\d\.\d{4}$/.test(f.date) ? f.date.split('.').reverse().join('-') + 'T09:00' : '';
  const t0 = start ? new Date(start).getTime() : NaN, t1 = due ? new Date(due).getTime() : NaN;
  const span = t1 - t0, pct = done ? 100 : span > 0 ? Math.max(0, Math.min(100, Math.floor((Date.now() - t0) / span * 100))) : NaN;
  const tone = done ? 'success' : taskOver(id) ? 'danger' : taskSoon(id) ? 'warning' : 'primary';
  const days = span > 0 ? Math.max(1, Math.round(span / 864e5)) : null;
  const steps = [
    ['Nazorat varaqasi berildi', f.date || '—', 'file', true],
    [`Toifa: ${col[0]}`, col[3], 'layers', true],
    ['Ijro jarayoni', done ? 'Yakunlangan' : taskOver(id) ? `Muddatdan ${taskLeft(due)} o'tdi` : due ? `${taskLeft(due)} qoldi` : 'Muddat belgilanmagan', 'activity', true],
    ['Ijro muddati', due ? dtShow(due) : '—', 'cal', done || taskOver(id)],
    ['Bajarildi', done ? 'Ha' : 'Hali bajarilmagan', 'checkc', done],
  ];
  openDrawer(`${drHead('Ijro tahlili', `<span class="mono">${id}</span> · ${f.title}`, `<div style="display:flex;gap:6px;margin-top:8px"><span class="badge ${st[1]}">${st[0]}</span>${riskBadge(f.risk)}</div>`)}
    <div class="dr-b">
      <div class="t-ex" style="--tc:var(--${tone})">
        <div class="t-ex-h"><span>Muddatdan foydalanildi</span><b>${isNaN(pct) ? '—' : pct + '%'}</b></div>
        <div class="pb t-ex-pb"><i style="width:${isNaN(pct) ? 0 : pct}%"></i></div>
        <div class="t-ex-k"><div><span>Berilgan sana</span><b class="mono">${f.date || '—'}</b></div><div><span>Ijro muddati</span><b class="mono">${due ? dtShow(due) : '—'}</b></div><div><span>Ajratilgan vaqt</span><b>${days ? days + ' kun' : '—'}</b></div><div><span>${taskOver(id) ? 'Kechikish' : 'Qolgan vaqt'}</span><b>${done ? '—' : due ? taskLeft(due) : '—'}</b></div></div>
      </div>
      <div><div class="sec-t" style="margin-bottom:8px">${ic('activity', 14)} Ijro bosqichlari</div>
        <div class="t-steps">${steps.map(x => `<div class="t-step ${x[3] ? 'on' : ''}"><span>${ic(x[2], 14, 2.2)}</span><div><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}</div></div>
      <div><div class="sec-t" style="margin-bottom:6px">${ic('users', 14)} Mas'ul</div><div class="fld"><span>Bo'lim / ijrochi</span><b>${f.who}</b></div><div class="fld"><span>Tashkilot va hudud</span><b>${f.org}, ${f.reg}</b></div></div>
    </div>
    <div class="dr-f"><button class="btn btn-p" id="t-st-open">${ic('eye', 15)} Nazorat varaqasini ochish</button><button class="btn" data-close>${ic('x', 15)} Yopish</button></div>`);
  $('#t-st-open').onclick = () => PAGES.tasks.open(id);
}

/* "Uch nuqta" menyusi: tahrirlash, bajarildi / qayta ochish, toifani o'zgartirish, o'chirish (faqat o'zi yaratgan) */
function taskMenuClose() { const m = $('.t-menu'); if (m) { m._off(); m.remove(); } }
function taskMenu(btn, id) {
  const was = $('.t-menu'); taskMenuClose(); if (was && was._id === id) return;
  const P = PAGES.tasks, cur = taskColOf(id), done = cur === TASK_DONE;
  const m = document.createElement('div'); m.className = 't-menu'; m.setAttribute('role', 'menu'); m._id = id;
  m.innerHTML = `<button role="menuitem" data-m="edit">${ic('edit', 15)} Tahrirlash</button>
    <button role="menuitem" data-m="${done ? 'reopen' : 'done'}">${ic(done ? 'refresh' : 'checkc', 15)} ${done ? 'Qayta ochish' : 'Bajarildi deb belgilash'}</button>
    <div class="t-menu-l">Toifaga o'tkazish</div>
    ${TASK_COLS.filter(c => c[0] !== TASK_DONE && c[0] !== cur).map(c => `<button role="menuitem" data-m="col" data-col="${esc(c[0])}" style="--kc:var(--${c[1]})"><i class="dot"></i>${c[0]}</button>`).join('')}
    ${taskMine(id) ? `<div class="t-menu-sep"></div><button role="menuitem" class="t-menu-del" data-m="del">${ic('trash', 15)} O'chirish</button>` : ''}`;
  document.body.appendChild(m);
  const r = btn.getBoundingClientRect(), mw = m.offsetWidth, mh = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(r.right - mw, innerWidth - mw - 8)) + 'px';
  m.style.top = (r.bottom + 6 + mh > innerHeight - 8 ? Math.max(8, r.top - mh - 6) : r.bottom + 6) + 'px';
  btn.classList.add('on');
  const away = e => { if (!m.contains(e.target) && e.target !== btn && !btn.contains(e.target)) taskMenuClose(); };
  const key = e => { if (e.key === 'Escape') { taskMenuClose(); btn.focus(); } };
  const scr = () => taskMenuClose();
  document.addEventListener('pointerdown', away, true); document.addEventListener('keydown', key); window.addEventListener('resize', scr); window.addEventListener('hashchange', scr);
  const content = $('#content'); if (content) content.addEventListener('scroll', scr, { once: true });
  m._off = () => { btn.classList.remove('on'); document.removeEventListener('pointerdown', away, true); document.removeEventListener('keydown', key); window.removeEventListener('resize', scr); window.removeEventListener('hashchange', scr); if (content) content.removeEventListener('scroll', scr); };
  m.addEventListener('click', e => {
    const b = e.target.closest('[data-m]'); if (!b) return;
    const a = b.dataset.m;
    if (a === 'del' && !b.classList.contains('arm')) { b.classList.add('arm'); b.innerHTML = `${ic('alert', 15)} Rostdan o'chirilsinmi?`; return; }
    taskMenuClose();
    if (a === 'edit') return P.form(id);
    if (a === 'done') return P.move(id, TASK_DONE, 0);
    if (a === 'reopen') return P.move(id, TASK_FIRST, 0);
    if (a === 'col') return P.move(id, b.dataset.col, 0);
    if (a === 'del') {
      TASKS_NEW.splice(TASKS_NEW.indexOf(taskMine(id)), 1);
      const c = TASK_BOARD.cols[taskColOf(id)]; if (c) c.splice(c.indexOf(id), 1);
      tasksSave(); P.refresh(); toast(`${id} kartochkasi o'chirildi`, 'x');
    }
  });
  const first = m.querySelector('button'); if (first) first.focus();
}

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
  sections: [['z-infra', 'Infratuzilma va xavfsizlik']],
  render() {
    // Ma'lumot manbalari (E-Moliya bazasi, CDC, reyestrlar) — Integratsiya bo'limida; rollar — Foydalanuvchilar va rollar bo'limida
    const infra = [['server', 'Til modeli (ichki GPU server)', 'Faol · 41% yuklama', 'ok'], ['book', 'Qonunchilik bazasi', 'Yangilandi: 27.11 06:00', 'ok'], ['shield', "O'zgarmas audit jurnali", '18.2 mln yozuv · xesh zanjiri', 'ok'], ['globe', 'Tashqi internetga chiqish', 'Bloklangan', 'ok'], ['mail', 'Email shlyuzi', 'Faol', 'ok']];
    const links = [['integration', 'puzzle', "Ma'lumot manbalari: Integratsiya"], ['settings/access', 'users', 'Foydalanuvchilar va rollar']].filter(l => canAccess(l[0]));
    return `${pageHead('sliders', 'Tizim holati', 'Infratuzilma va xavfsizlik', links.map(l => `<button class="btn" data-go="${l[0]}">${ic(l[1], 16)} ${l[2]}</button>`).join(''))}
    <div class="grid g-11">
      ${card('z-infra', 'Infratuzilma va xavfsizlik holati', infra.map(i => `<div class="chan"><span class="l">${ic(i[0], 17)}${i[1]}</span><span style="display:flex;gap:8px;align-items:center"><span class="sub-t">${i[2]}</span><span class="${i[3] === 'ok' ? 'ok-c' : 'warn-c'}">${ic(i[3] === 'ok' ? 'checkc' : 'alert', 16)}</span></span></div>`).join(''))}
      ${card('', 'Xavfsizlik tamoyillari', ["SI bazaga erkin SQL yubormaydi — faqat nazoratli API va faqat o'qish huquqi", "Har bir foydalanuvchi faqat o'z vakolati doirasidagi ma'lumotni ko'radi (qator darajasida)", "Har bir so'rov va ma'lumotga murojaat audit jurnalida qayd etiladi", "To'lov, tasdiqlash, bekor qilish — faqat inson tasdig'i bilan", 'Maxfiy ma\'lumotlar shifrlangan, zaxira nusxa har kuni', "Moliyaviy ma'lumotlar tashqi internetga chiqmaydi"].map(r => `<div class="rule" style="padding:6px 0;font-size:calc(13px * var(--fs, 1))">${ic('lock', 15)}<span>${r}</span></div>`).join(''))}
    </div>`;
  },
};

/* ===================== Ishga tushirish ===================== */
/* Ishga tushirish — extra.js oxirida */
