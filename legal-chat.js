'use strict';
/* =====================================================================
   Qonunchilik › AI chat — qonun doirasida
   AI Chat dizayni asosida, lekin javoblar faqat normativ baza (qonunlar, qarorlar,
   idoraviy va ichki hujjatlar) va ularga bog'langan nazorat qoidalari doirasida beriladi.
   Har javobda: hujjat, norma, operatsiya (tekshiruv) sanasidagi amaldagi tahrir.
   Barcha holatlar — demo. Norma matnlari qisqacha mazmun, rasmiy matn emas.
   ===================================================================== */
NAV.find(n => n.id === 'legal').pages.push(['legal/chat', 'AI chat — qonun doirasida', 'sparkles']);

const LCHAT_EMPTY = { 'Hujjat': '—', 'Norma': '—', 'Tahrir': '—', 'Tekshiruv sanasi': '27.11.2026', 'Nazorat qoidasi': '—' };
const LCHAT = { msgs: [], ctx: { ...LCHAT_EMPTY }, active: 0, convs: {}, date: '27.11.2026' };
const LCHAT_HIST = [
  ['Bugun', "Xaridni bo'lib yuborish qaysi normaga zid?", ["Xaridni bo'lib yuborish qaysi normaga zid?"]],
  ['Bugun', "Buyruqsiz mukofot: qaysi tahrir qo'llanadi?", ["14.06.2026 da buyruqsiz mukofot to'langan bo'lsa qaysi tahrir qo'llanadi?"]],
  ['Kecha', "Ishdan bo'shagan xodimga ish haqi", ["Ishdan bo'shagan xodimga ish haqi hisoblash mumkinmi?"]],
  ['Kecha', 'Smeta limitidan oshish', ['Smeta limitidan ortiq xarajat qilish qaysi normaga zid?']],
  ["O'tgan hafta", 'Bekor qilingan tartib asosida to\'lov', ["Bekor qilingan tartib asosida budjetdan tashqari mablag' sarflash"]],
  ["O'tgan hafta", 'Yopilgan davrga tuzatish', ['Yopilgan davrga tuzatish kiritish tartibi qanday?']],
];
/* Har bir norma bo'yicha qisqa javob (demo, rasmiy matn emas) */
const LCHAT_TXT = {
  'XR-014': "Bir turdagi tovar (ish, xizmat)ga bo'lgan ehtiyojni xarid usulini tanlash talablarini chetlab o'tish uchun bir nechta kichik xaridlarga bo'lish <b>taqiqlanadi</b>. SI qisqa muddatda bir xil tovar bo'yicha chegaradan biroz past summali xaridlar ketma-ketligini shu normaga solishtiradi.",
  'XR-022': "Xarid ishtirokchisi bilan aloqador shaxslar xarid komissiyasi tarkibida bo'lishi va qaror qabul qilishda qatnashishi <b>mumkin emas</b>. Aloqadorlik davlat reyestrlari orqali tasdiqlanishi kerak — umumiy telefon yoki manzil faqat ehtimol belgisi.",
  'XR-031': "Har bir xo'jalik operatsiyasi birlamchi hujjat bilan rasmiylashtiriladi. Oldindan to'liq to'langan xaridda tovar kirimi va qabul dalolatnomasi bo'lmasa, operatsiya <b>hujjat bilan tasdiqlanmagan</b> hisoblanadi.",
  'IH-007': "Ustama va mukofotlar faqat <b>rahbar buyrug'i asosida</b> va belgilangan chegaralar doirasida to'lanadi. Tartibning <b>15.11.2026 dan yangi tahriri</b> amalda — operatsiya sanasiga qarab tegishli tahrir qo'llanadi.",
  'IH-012': "Mehnat shartnomasi bekor qilingan kundan keyin ish haqi <b>hisoblanmaydi</b>; yakuniy hisob-kitob bo'shatish kuni amalga oshiriladi. Vakant lavozim bo'yicha hisoblash uchun tayinlash buyrug'i bo'lishi shart.",
  'BJ-004': "Xarajatlar <b>tasdiqlangan smeta va ajratilgan limitlar doirasida</b> amalga oshiriladi. Limit qoldig'idan oshadigan majburiyat smetaga o'zgartirish kiritilmasdan ro'yxatdan o'tkazilmaydi.",
  'BJ-011': "Budjetdan tashqari mablag'larni sarflash bo'yicha idoraviy tartib <b>31.12.2025 dan kuchini yo'qotgan</b>. Shu sanadan keyingi operatsiyalarga u qo'llanmaydi — asos sifatida ko'rsatilsa, nomuvofiqlik hisoblanadi.",
  'BX-003': "Yopilgan hisobot davriga tuzatish faqat <b>asoslovchi hujjat bilan</b> va belgilangan tartibda kiritiladi. Hujjatsiz yoki hujjati keyinroq ilova qilingan tuzatish nazoratga olinadi.",
  'XS-002': "Xizmat safari bo'yicha kunlik va yashash xarajatlari <b>belgilangan me'yorlar doirasida</b> qoplanadi. Me'yordan ortiq qism asossiz to'lov sifatida qaytarilishi kerak.",
};
const LCHAT_RX = [
  ['XR-014', /bo ?lib|bolib|qismlarga|дробл|разбив|split/],
  ['XR-022', /manfaat|affil|aloqador|konflikt|конфликт|аффил|conflict/],
  ['XR-031', /dalolatnoma|qabul|birlamchi|kirim|первичн|акт приём/],
  ['IH-007', /mukofot|ustama|премия|премии|надбав|bonus/],
  ['IH-012', /bo ?shat|boshagan|ishdan|vakant|уволен|вакант|dismiss/],
  ['BJ-011', /bekor qilingan|kuchini yo|budjetdan tashqari|отмен|внебюджет/],
  ['BJ-004', /limit|smeta|смет|лимит/],
  ['BX-003', /yopilgan|tuzatish|davrga|закрыт|исправлен/],
  ['XS-002', /safar|komandirov|kunlik|командиров|суточ/],
];
const lcDate = q => { const m = q.match(/(\d{2})\.(\d{2})\.(\d{4})/); return m ? m[0] : null; };

function legalAnswer(q) {
  const s = q.toLowerCase().replace(/[‘’ʻʼ`']/g, ' ').replace(/\s+/g, ' ');
  const lang = detectLang(q), qd = lcDate(q), date = qd || LCHAT.date;
  const A = { lang, intent: 'legal', steps: [], blocks: [] };
  const hit = LCHAT_RX.find(([, rx]) => rx.test(s));
  if (hit) {
    const n = lvNorm(hit[0]), ed = lvEd(n, date), cases = LV.filter(x => x.rule === n.id);
    A.steps = [`Savol mazmuni aniqlandi: ${n.n.toLowerCase()}`, `Normativ bazadan qidiruv (3 482 hujjat): «${n.doc}»`, `Tekshiruv sanasi ${date}${qd ? ' (savoldan olindi)' : ''} — shu sanadagi amaldagi tahrir: ${ed}`, `Bog'langan nazorat qoidasi: ${n.id}${n.on ? '' : ' (hozir o\'chirilgan)'}`, "Talqin bo'yicha ziddiyatlar va bekor qilingan normalar tekshirildi"];
    A.blocks.push({ t: 'text', h: LCHAT_TXT[n.id] });
    A.blocks.push({ t: 'cite', doc: n.doc, art: n.n, ed, basis: `Tekshiruv sanasi ${date} → ${ed} qo'llanadi`, q: n.q });
    if (n.eds) A.blocks.push({ t: 'table', head: ['Tahrir', 'Amal qilish boshlanishi', `${date} uchun`], rows: n.eds.map(([from, t]) => [t, from, t === ed ? '<span class="badge b-low">Qo\'llanadi</span>' : '<span class="badge b-muted">Qo\'llanmaydi</span>']) });
    if (cases.length) {
      A.blocks.push({ t: 'text', h: `Shu norma bo'yicha AI norma nazoratida <b>${cases.length} ta holat</b> qayd etilgan:` });
      A.blocks.push({ t: 'table', head: ['ID', 'Holat', 'Hudud', "Summa, mln so'm", 'Maqom'], num: [3], rows: cases.slice(0, 4).map(c => [`<span class="mono">${c.id}</span>`, c.t, shortReg(lvReg(c.reg).n), fmt(c.sum), `<span class="badge ${LV_ST[c.st]}">${c.st}</span>`]) });
    }
    if (!n.on) A.blocks.push({ t: 'note', tone: 'info', icon: 'info', h: `<b>${n.id}</b> nazorat qoidasi hozir o'chirilgan: yangi operatsiyalar bu norma bo'yicha avtomatik tekshirilmayapti.` });
    A.blocks.push({ t: 'note', tone: 'warn', icon: 'help', h: "Bu SI tahlili, rasmiy huquqiy xulosa emas. <b>Yakuniy xulosa uchun yurist ko'rib chiqishi tavsiya etiladi.</b>" });
    A.blocks.push(src(`tahrir: ${ed}`, 'Qonunchilik › Normativ baza · AI norma nazorati', "operatsiya sanasidagi amaldagi tahrir; bekor qilinganlar ajratilgan"));
    A.blocks.push({ t: 'acts' });
    A.ctx = { 'Hujjat': n.doc, 'Norma': n.n, 'Tahrir': ed, 'Tekshiruv sanasi': date, 'Nazorat qoidasi': n.id };
  } else if (/tahrir|qaysi sana|sanadagi|amaldagi|редакц/.test(s)) {
    A.steps = ["Savol mazmuni: qaysi tahrir qo'llanishi", "Qoida: operatsiya sanasidagi amaldagi tahrir", 'Tahrirlar tarixi tekshirildi'];
    A.blocks.push({ t: 'text', h: `Operatsiya <b>qaysi sanada bajarilgan bo'lsa, o'sha sanada amalda bo'lgan tahrir</b> bo'yicha tekshiriladi. Keyin kiritilgan o'zgarishlar orqaga qaytib qo'llanmaydi, bekor qilingan normalar esa bekor qilingan sanadan keyin asos bo'la olmaydi.` });
    A.blocks.push({ t: 'table', head: ['Hujjat', 'Tahrir', `${date} holatiga`], rows: [["Davlat xaridlari to'g'risidagi Qonun", '01.03.2026 tahriri', '<span class="badge b-low">Amalda</span>'], ['Budjet tashkilotlarida ish haqi hisoblash tartibi', lvEd(lvNorm('IH-007'), date), '<span class="badge b-low">Amalda</span>'], ["Budjetdan tashqari mablag'larni sarflash tartibi", '31.12.2025 dan bekor', '<span class="badge b-crit">Bekor qilingan</span>']] });
    A.blocks.push({ t: 'chips', items: ["14.06.2026 da buyruqsiz mukofot to'langan bo'lsa qaysi tahrir qo'llanadi?", "Bekor qilingan tartib asosida budjetdan tashqari mablag' sarflash"] });
    A.ctx = { ...LCHAT.ctx, 'Tekshiruv sanasi': date };
  } else if (/qoidalar|normalar|qanday normalar|ro yxat|список|правил/.test(s)) {
    A.steps = ['Nazorat qoidalari katalogi ochildi', "Har qoida bog'langan normasi bilan ko'rsatildi"];
    A.blocks.push({ t: 'text', h: `AI norma nazoratida <b>${LV_NORMS.length} ta</b> asosiy qoida normaga bog'langan:` });
    A.blocks.push({ t: 'table', head: ['Qoida', 'Norma', 'Hujjat', 'Holat'], rows: LV_NORMS.map(n => [`<span class="mono">${n.id}</span>`, n.n, `<span class="sub-t">${n.doc}</span>`, n.on ? '<span class="badge b-low">Faol</span>' : '<span class="badge b-muted">O\'chirilgan</span>']) });
    A.blocks.push({ t: 'acts' });
  } else if (/qonun|modda|norma|kodeks|qaror|nizom|tartib|huquq|закон|стать|норм|кодекс|law|legal/.test(s)) {
    A.steps = ['Normativ bazadan qidiruv', "Aniq mos norma topilmadi — savolni aniqlashtirish kerak"];
    A.blocks.push({ t: 'text', h: "Savolingizga mos normani aniq topa olmadim. Qaysi operatsiya (xarid, ish haqi, smeta, safar, hisob yozuvi) va qaysi sana haqida so'rayapsiz?" });
    A.blocks.push({ t: 'chips', items: ["Xaridni bo'lib yuborish qaysi normaga zid?", 'Smeta limitidan ortiq xarajat qilish qaysi normaga zid?', 'Qanday nazorat qoidalari normaga bog\'langan?'] });
    A.blocks.push({ t: 'note', tone: 'info', icon: 'info', h: "Norma topilmasa, SI taxmin qilmaydi va bu haqda ochiq aytadi." });
  } else {
    A.steps = ['Savol mavzusi aniqlandi', "Mavzu qonunchilik doirasidan tashqarida"];
    A.blocks.push({ t: 'text', h: `Bu chat faqat <b>qonunchilik doirasida</b> javob beradi: normativ hujjatlar, moddalar, tahrirlar va ularga bog'langan nazorat qoidalari. Moliyaviy raqamlar, hisobotlar va tahlil uchun umumiy AI chatdan foydalaning. <a class="btn btn-sm" data-go="chat" style="margin-left:4px">${ic('sparkles', 13)} AI Chat'ga o'tish</a>` });
    A.blocks.push({ t: 'chips', items: ["Xaridni bo'lib yuborish qaysi normaga zid?", "Ishdan bo'shagan xodimga ish haqi hisoblash mumkinmi?", "Operatsiyaga qaysi tahrir qo'llanadi?"] });
  }
  if (A.ctx) LCHAT.ctx = A.ctx;
  return A;
}
CHAT_ENGINES.legal = { answer: legalAnswer, S: LCHAT, ctx: () => lcRenderCtx() };

function lcRenderCtx() {
  const el = $('#ctxBox'); if (!el) return;
  el.innerHTML = Object.entries(LCHAT.ctx).map(([k, v]) => `<div class="ctx-row"><span>${k}</span><b>${v}</b></div>`).join('');
}
const LCHAT_NEW = () => `<div class="msg ai"><span class="ai-av">${ic('scale', 16, 2)}</span><div class="ai-body">
  <p>Salom! Men <b>qonunchilik doirasida</b> javob beraman: qaysi norma qo'llanadi, operatsiya sanasida qaysi tahrir amalda bo'lgan va bu holat qaysi nazorat qoidasiga tegishli. Masalan:</p>
  ${renderBlocks([{ t: 'chips', items: ["Xaridni bo'lib yuborish qaysi normaga zid?", "14.06.2026 da buyruqsiz mukofot to'langan bo'lsa qaysi tahrir qo'llanadi?", "Ishdan bo'shagan xodimga ish haqi hisoblash mumkinmi?"] }]).html}</div></div>`;

PAGES['legal/chat'] = {
  sections: [['msgs', 'Joriy suhbat'], ['ctxCard', 'Suhbat konteksti']],
  render() {
    const groups = ['Bugun', 'Kecha', "O'tgan hafta"];
    const sugg = ["Xaridni bo'lib yuborish qaysi normaga zid?", "14.06.2026 da buyruqsiz mukofot to'langan bo'lsa qaysi tahrir qo'llanadi?", "Ishdan bo'shagan xodimga ish haqi hisoblash mumkinmi?", 'Smeta limitidan ortiq xarajat qilish qaysi normaga zid?', "G'olib bilan komissiya a'zosi aloqador bo'lsa-chi?", 'Yopilgan davrga tuzatish kiritish tartibi qanday?', 'Qanday nazorat qoidalari normaga bog\'langan?'];
    const dates = [['27.11.2026', '27.11.2026 (bugun)'], ['14.06.2026', '14.06.2026'], ['01.01.2025', '01.01.2025']];
    return `<div class="chat-wrap">
      <aside class="card chat-hist">
        <button class="btn btn-p w100" id="newChat">${ic('plus', 16)} Yangi suhbat</button>
        <div class="search-in">${ic('search', 15)}<input placeholder="Suhbatlardan qidirish"></div>
        <div id="histList">${groups.map(g => `<div class="hist-g">${g}</div>${LCHAT_HIST.map((h, i) => h[0] !== g ? '' : `<div class="hist-i ${i === LCHAT.active ? 'on' : ''}" data-hist="${i}" title="${esc(h[1])}">${ic('scale', 15)}<span>${h[1]}</span></div>`).join('')}`).join('')}</div>
      </aside>
      <section class="card chat-main">
        <div class="chat-h"><div class="ai-id"><span class="ai-av">${ic('scale', 17, 2)}</span><div><b>AI chat — qonun doirasida</b><small><i class="live"></i> Faol · faqat normativ baza va nazorat qoidalari</small></div></div>
          <div class="acts"><a class="btn btn-sm" href="#legal">${ic('book', 13)} Normativ baza</a><button class="btn btn-sm" data-toast="Suhbat PDF ko'rinishida eksport qilindi (demo)">${ic('download', 13)} Eksport</button></div></div>
        <div class="msgs" id="msgs" data-engine="legal"></div>
        <div class="composer">
          <div class="sugg">${sugg.map(s => `<button data-ask="${esc(s)}">${ic('scale', 13, 2.2)}${s}</button>`).join('')}</div>
          <div class="comp-box"><textarea id="chatIn" rows="1" placeholder="Qonunchilik bo'yicha savol bering… Masalan: mukofot qaysi tartib bilan to'lanadi?"></textarea>
            <div class="comp-row"><button class="tb-btn" id="attachBtn" title="Fayl biriktirish: audio (mp3, wav, ogg, m4a), PDF, Word, Excel">${ic('clipfile', 17)}</button><input type="file" id="attachIn" accept="audio/*,.pdf,.doc,.docx,.xls,.xlsx" hidden><button class="tb-btn mic-btn" id="micBtn" title="Ovozli xabar yozish (Esc — bekor qilish)">${ic('mic', 17)}</button>
            <span class="lang-pill" id="langPill"><b>O'zb</b> · Рус · Eng</span><div class="grow"></div><span class="sub-t" style="margin-right:6px">Enter — yuborish</span><button class="send" id="chatSend" title="Yuborish">${ic('send', 16)}</button></div></div>
        </div>
      </section>
      <aside class="card chat-ctx" id="ctxCard">
        <div class="sec-t">${ic('cal', 14)} Tekshiruv sanasi</div>
        <div class="sub-t">Savolda sana bo'lmasa, shu sanadagi amaldagi tahrir qo'llanadi</div>
        <select id="lcDate">${dates.map(([v, t]) => `<option value="${v}" ${LCHAT.date === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <div class="sec-t" style="margin-top:12px">${ic('pin', 14)} Suhbat konteksti</div>
        <div id="ctxBox"></div>
        <div class="sec-t" style="margin-top:12px">${ic('shield', 14)} Qonun doirasidagi qoidalar</div>
        ${["Javob faqat normativ bazadagi hujjatlarga tayanadi", "Har javobda hujjat, norma va tahrir ko'rsatiladi", "Operatsiya sanasidagi amaldagi tahrir qo'llanadi", "Bekor qilingan normalar alohida belgilanadi", "Talqin noaniq bo'lsa — yuristga yo'naltiriladi", "Mavzudan tashqari savolga javob berilmaydi"].map(r => `<div class="rule">${ic('checkc', 14)}<span>${r}</span></div>`).join('')}
        <div class="sec-t" style="margin-top:12px">${ic('book', 14)} Normativ baza</div>
        <div class="sub-t">3 482 ta hujjat · ${LV_NORMS.length} ta normaga bog'langan nazorat qoidasi · yangilandi 27.11.2026 06:00</div>
      </aside></div>`;
  },
  mount() {
    const S = LCHAT, box = $('#msgs');
    if (S.active === 0 && !S.msgs.length) LCHAT_HIST[0][2].forEach(q => S.msgs.push({ role: 'user', text: q }, { role: 'ai', ans: legalAnswer(q) }));
    const draw = () => {
      const mounts = [];
      box.innerHTML = S.msgs.length ? S.msgs.map(m => { if (m.role === 'user') return m.audio ? audioMsgHTML(m) : userMsgHTML(m.text); const r = aiMsgHTML(m.ans); mounts.push(...r.mounts); return r.html; }).join('') : LCHAT_NEW();
      mountCharts(mounts); lcRenderCtx(); box.scrollTop = box.scrollHeight;
    };
    draw();
    const keep = () => { if (S.active != null && S.active >= 0) S.convs[S.active] = { msgs: S.msgs, ctx: S.ctx }; };
    $$('#histList [data-hist]').forEach(el => el.onclick = () => {
      const i = +el.dataset.hist; if (i === S.active) return;
      keep(); S.active = i;
      if (S.convs[i]) Object.assign(S, S.convs[i]);
      else { S.msgs = []; S.ctx = { ...LCHAT_EMPTY, 'Tekshiruv sanasi': S.date }; LCHAT_HIST[i][2].forEach(q => S.msgs.push({ role: 'user', text: q }, { role: 'ai', ans: legalAnswer(q) })); }
      $$('#histList .hist-i').forEach(x => x.classList.toggle('on', x === el));
      CHARTS.length = 0; draw();
    });
    const inp = $('#chatIn');
    const go = () => { ask(inp.value, box); inp.value = ''; inp.style.height = ''; };
    $('#chatSend').onclick = go;
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } };
    inp.oninput = () => { inp.style.height = 'auto'; inp.style.height = Math.min(120, inp.scrollHeight) + 'px'; const l = detectLang(inp.value); $('#langPill').innerHTML = [['uz', "O'zb"], ['ru', 'Рус'], ['en', 'Eng']].map(([k, t]) => k === l ? `<b>${t}</b>` : t).join(' · '); };
    $('#newChat').onclick = () => {
      keep(); S.active = -1; S.msgs = []; S.ctx = { ...LCHAT_EMPTY, 'Tekshiruv sanasi': S.date };
      $$('#histList .hist-i').forEach(x => x.classList.remove('on'));
      box.innerHTML = LCHAT_NEW(); lcRenderCtx(); inp.focus();
    };
    $('#lcDate').onchange = e => { S.date = e.target.value; S.ctx = { ...S.ctx, 'Tekshiruv sanasi': S.date }; lcRenderCtx(); toast(`Tekshiruv sanasi: ${S.date} — shu sanadagi tahrirlar qo'llanadi`, 'cal'); };
    inp.focus();
  },
};
