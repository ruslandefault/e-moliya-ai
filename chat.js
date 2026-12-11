'use strict';
/* ===================== AI Chat: javob mexanizmi (demo) =====================
   Haqiqiy tizimda: LLM savoldan parametrlarni ajratadi → nazoratli API so'rovi →
   hisob dvigateli → javob. Bu yerda shu jarayon ssenariy bo'yicha ko'rsatiladi. */
const CHAT = {
  ctx: { 'Ko\'rsatkich': '—', 'Hudud': '—', 'Davr': '—', 'Manba': '—', 'Modul': '—' },
  msgs: [], qn: 141,
};
const qid = () => 'Q-2026-1127-' + String(++CHAT.qn).padStart(4, '0');
const byIH = () => REGIONS.slice().sort((a, b) => b.ih - a.ih);
const detectLang = t => /[а-яё]/i.test(t) ? 'ru' : /\b(the|what|show|salary|payroll|how|compare|region)\b/i.test(t) ? 'en' : 'uz';
const src = (davr, modul, met) => ({ t: 'src', davr, modul, met, id: qid() });

function intentOf(q) {
  const s = q.toLowerCase().replace(/[‘’ʻʼ`']/g, '');
  if (/xodim|shaxs|odam|kimlar|сотрудник|работник|employee|people|person/.test(s)) return 'people';
  if (/prognoz|kelgusi|keyingi oy|прогноз|forecast/.test(s)) return 'forecast';
  if (/narx|цен|price/.test(s) && CHAT.last === 'xarid') return 'price';
  if (/reviziya|tekshiruv|tekshir|ревизи|audit/.test(s)) return 'audit';
  if (/qonun|modda|norma|закон|норм|law|legal/.test(s)) return 'legal';
  if (/taqqosla|otgan yil|солиштир|сравни|compare|last year/.test(s)) return 'compare';
  if (/\btop\b|eng kop|eng ko p|5 ta|топ|самы|most/.test(s)) return 'top5';
  if (/xarid|закуп|procure|purchas/.test(s)) return 'xarid';
  if (/ish haq|ishhaq|oylik|maosh|зарплат|оплат|salary|payroll|fond/.test(s)) return 'payroll';
  return 'clarify';
}

function answer(q) {
  const lang = detectLang(q), it = intentOf(q);
  const A = { lang, intent: it, steps: [], blocks: [] };
  const L = (uz, ru, en) => ({ uz, ru, en }[lang]);
  const regs = byIH();
  if (it === 'payroll') {
    const tot = sum(REGIONS.map(r => r.ih)), prev = sum(REGIONS.map(r => r.ih / (1 + r.g)));
    A.steps = ["Savol mazmuni aniqlandi: ish haqi fondi (sinonimlar: oylik, maosh, ish haqi xarajatlari)", "Parametrlar: Respublika · 2026 yan–noy · barcha manbalar", "Ish haqi moduliga nazoratli so'rov — API payroll.summary (faqat o'qish)", "Hisob dvigateli: 14 hudud bo'yicha yig'indi va o'sish sur'ati", "Tekshiruv: javobdagi barcha raqamlar bazadagi yozuvlarga mos (0 ta to'qima raqam)"];
    A.blocks.push({ t: 'text', h: L(`Respublika bo'yicha <b>2026-yil yanvar–noyabr</b> oylarida jami <b>${fmt(tot)} mlrd so'm</b> ish haqi hisoblangan. Bu 2025-yilning mos davriga nisbatan <b class="up">+${fmt((tot / prev - 1) * 100)}%</b> ko'p. Hududlar kesimidagi ma'lumotlar quyida:`, `Фонд оплаты труда по Республике за <b>январь–ноябрь 2026 г.</b> составил <b>${fmt(tot)} млрд сум</b>, что на <b class="up">+${fmt((tot / prev - 1) * 100)}%</b> больше, чем за аналогичный период 2025 г. Разбивка по регионам:`, `Total payroll for the Republic in <b>Jan–Nov 2026</b> is <b>${fmt(tot)} bn UZS</b>, <b class="up">+${fmt((tot / prev - 1) * 100)}%</b> vs the same period of 2025. Breakdown by region:`) });
    A.blocks.push({ t: 'kpis', items: [['Jami ish haqi fondi', fmt(tot), 'mlrd'], ["O'sish (2025 ga nisbatan)", '+' + fmt((tot / prev - 1) * 100), '%'], ["Hisoblangan va to'langan farqi", '41.3', 'mlrd'], ["O'rtacha oylik ish haqi", '6.42', 'mln']] });
    A.blocks.push({ t: 'chart', kind: 'bar', h: 230, topic: 'ish haqi fondini', cfg: { labels: regs.map(r => r.s), full: regs.map(r => r.n), series: [{ name: 'Ish haqi fondi, mlrd', data: regs.map(r => r.ih), color: 'var(--primary)' }] } });
    A.blocks.push(src('01.01.2026 – 27.11.2026', 'Hujjatlar › Ish haqi hisoboti', "hisoblangan summalar; bekor qilingan vedomostlar chiqarilgan"));
    A.blocks.push({ t: 'acts' });
    A.ctx = { 'Ko\'rsatkich': 'Ish haqi fondi', 'Hudud': 'Respublika (14 hudud)', 'Davr': '2026 yan–noy', 'Manba': 'Barcha manbalar', 'Modul': 'Ish haqi hisoboti' };
  } else if (it === 'top5') {
    const t5 = regs.slice(0, 5), tot = sum(REGIONS.map(r => r.ih));
    A.steps = ["Kontekstdan olindi: ko'rsatkich = ish haqi fondi, davr = 2026 yan–noy", "Saralash: hududlar kamayish tartibida", "Ulush va o'sish sur'ati hisoblandi"];
    A.blocks.push({ t: 'note', tone: 'info', icon: 'info', h: "Oldingi so'rovdagi <b>davr va ko'rsatkich saqlandi</b> — qayta ko'rsatish shart emas." });
    A.blocks.push({ t: 'text', h: L("Ish haqiga eng ko'p mablag' sarflagan 5 ta hudud:", 'Топ-5 регионов по фонду оплаты труда:', 'Top 5 regions by payroll:') });
    A.blocks.push({ t: 'table', head: ['#', 'Hudud', 'Ish haqi fondi, mlrd', 'Ulush', "O'sish"], num: [2, 3, 4], rows: t5.map((r, i) => [i + 1, `<b>${r.n}</b>`, fmt(r.ih), fmt(r.ih / tot * 100) + '%', `<span class="up">+${fmt(r.g * 100)}%</span>`]), ents: t5.map(r => 'r:' + r.id) });
    A.blocks.push(src('01.01.2026 – 27.11.2026', 'Ish haqi hisoboti', 'hisoblangan summalar, hudud bo\'yicha guruhlangan'));
    A.blocks.push({ t: 'acts' });
    A.ctx = { ...CHAT.ctx, 'Hudud': 'TOP-5 hudud' };
  } else if (it === 'compare') {
    const t5 = regs.slice(0, 5);
    A.steps = ["Kontekst: TOP-5 hudud · ish haqi fondi", "Qiyosiy davr: 2025 yan–noy (mos davr)", "Har hudud uchun farq va o'sish sur'ati hisoblandi", "Analitika moduli: xodimlar soni dinamikasi bilan solishtirildi"];
    A.blocks.push({ t: 'text', h: L("Xuddi shu 5 ta hudud 2025-yilning mos davri bilan taqqoslandi:", 'Те же 5 регионов в сравнении с аналогичным периодом 2025 г.:', 'Same 5 regions compared with the same period of 2025:') });
    A.blocks.push({ t: 'chart', kind: 'bar', h: 220, topic: 'ish haqi fondini', legend: [{ n: '2025 yan–noy', c: 'var(--cyan)' }, { n: '2026 yan–noy', c: 'var(--primary)' }], cfg: { labels: t5.map(r => r.s), full: t5.map(r => r.n), series: [{ name: '2025', data: t5.map(r => +(r.ih / (1 + r.g)).toFixed(1)), color: 'var(--cyan)' }, { name: '2026', data: t5.map(r => r.ih), color: 'var(--primary)' }] } });
    A.blocks.push({ t: 'table', head: ['Hudud', '2025', '2026', 'Farq', "O'sish"], num: [1, 2, 3, 4], rows: t5.map(r => { const p = r.ih / (1 + r.g); return [`<b>${r.n}</b>`, fmt(p), fmt(r.ih), '+' + fmt(r.ih - p), `<span class="${r.g > .15 ? 'down' : 'up'}"><b>+${fmt(r.g * 100)}%</b></span>`]; }), ents: t5.map(r => 'r:' + r.id) });
    A.blocks.push({ t: 'note', tone: 'warn', icon: 'alert', h: "<b>Farg'ona viloyati:</b> ish haqi fondi +19.0% oshgan, xodimlar soni esa atigi +2.1% ga o'sgan. Tafovut sababini aniqlash uchun reviziya savoli shakllantirildi (bu hali qonunbuzilish degani emas)." });
    A.blocks.push(src('2025 va 2026 yan–noy', 'Ish haqi hisoboti · Kadrlar hisoboti', "mos davrlar taqqoslanadi; qayta hisob-kitoblar o'z davriga biriktirilgan"));
    A.blocks.push({ t: 'acts', audit: true });
    A.blocks.push({ t: 'chips', items: ["Farg'ona viloyatida ish haqi eng ko'p oshgan xodimlarni ko'rsat"] });
    A.ctx = { ...CHAT.ctx, 'Davr': '2026 vs 2025 (yan–noy)' };
  } else if (it === 'xarid') {
    const orgs = XARID_ORGS;
    A.steps = ["Savol mazmuni: xaridlar hajmi + eng ko'p xarid qilgan tashkilotlar", 'Hudud: Samarqand viloyati · Davr: 2026 yan–okt', "Xarid hisobotlari moduliga so'rov (521 ta tashkilot)", "Metodika XR-M2: bekor qilingan 37 ta shartnoma chiqarildi, takroriylar birlashtirildi", 'Umumiy summa hisoblandi, tashkilotlar kesimida saralandi'];
    A.blocks.push({ t: 'text', h: "Samarqand viloyatida <b>2026-yil yanvar–oktabr</b> oylarida <b>2 418 ta shartnoma</b> bo'yicha jami <b>138.7 mlrd so'm</b> xarid amalga oshirilgan. Eng ko'p xarid qilgan tashkilotlar:" });
    A.blocks.push({ t: 'chart', kind: 'bar', h: 200, topic: 'xaridlarni', cfg: { labels: orgs.map((o, i) => 'T' + (i + 1)), full: orgs.map(o => o[0]), series: [{ name: 'Xarid hajmi, mlrd', data: orgs.map(o => o[1]), color: 'var(--orange)' }] } });
    A.blocks.push({ t: 'table', head: ['#', 'Tashkilot', 'Summa, mlrd', 'Shartnomalar', 'Ulush'], num: [2, 3, 4], rows: orgs.map((o, i) => ['T' + (i + 1), o[0], fmt(o[1]), fmt0(o[2]), fmt(o[1] / 138.7 * 100) + '%']), ents: orgs.map((o, i) => 'o:' + i) });
    A.blocks.push(src('01.01.2026 – 31.10.2026', 'Xarid hisobotlari · UZEX hujjatlari', 'XR-M2: bekor qilinganlar chiqarilgan'));
    A.blocks.push({ t: 'acts' });
    A.ctx = { 'Ko\'rsatkich': 'Xaridlar hajmi', 'Hudud': 'Samarqand viloyati', 'Davr': '2026 yan–okt', 'Manba': 'Barcha manbalar', 'Modul': 'Xarid hisobotlari' };
  } else if (it === 'people') {
    const reg = regionInText(q) || REGIONS.find(r => r.n === CHAT.ctx['Hudud']) || REGIONS.find(r => r.id === 'far'), ppl = peopleOf(reg);
    A.steps = [`Savol mazmuni: ish haqi o'sishi bo'yicha xodimlar ro'yxati · Hudud: ${reg.n}`, "Ish haqi hisoboti va Kadrlar hisobotiga nazoratli so'rov (shaxsga oid ma'lumot — niqoblangan)", "Har xodim uchun 2026 yan–noy oylik ish haqi qatori va o'sish sur'ati hisoblandi", "Ish joylari tarixi va o'rindoshliklar kadrlar bazasi bilan solishtirildi", 'Shubhali belgilar aniqlandi (qonunbuzilish deb baholanmaydi)'];
    A.blocks.push({ t: 'text', h: `${reg.n}da 2026-yil davomida ish haqi eng ko'p oshgan <b>${ppl.length} nafar xodim</b>. Xodim qatorini bosing — o'ng panelda uning <b>ish joylari va oylik maoshlari</b> ochiladi:` });
    A.blocks.push({ t: 'table', head: ['#', 'F.I.Sh.', 'Lavozim / tashkilot', "O'rtacha oylik, mln", "O'sish", 'Belgi'], num: [3, 4], rows: ppl.map((p, i) => [i + 1, `<b>${p.fio}</b>`, `<div class="t-main">${p.pos}</div><div class="t-sub">${p.org}</div>`, fmt(sum(p.pay.slice(-6)) / 6), `<span class="down"><b>+${fmt(p.g * 100)}%</b></span>`, riskBadge(p.risk)]), ents: ppl.map(p => p.key) });
    A.blocks.push({ t: 'note', tone: 'warn', icon: 'alert', h: `<b>${ppl.filter(p => p.jobs.some(j => j.kind === "O'rindoshlik")).length} nafar xodim</b> bir vaqtda ikki tashkilotdan ish haqi olmoqda. Bu <b>shubhali holat</b>: ish vaqti tabellari tekshirilishi kerak.` });
    A.blocks.push(src('01.01.2026 – 27.11.2026', 'Ish haqi hisoboti · Kadrlar hisoboti', "hisoblangan summalar; JShShIR niqoblangan, ko'rish huquqi jurnalga yoziladi"));
    A.blocks.push({ t: 'acts', audit: true });
    A.ctx = { 'Ko\'rsatkich': "Xodimlar ish haqi o'sishi", 'Hudud': reg.n, 'Davr': '2026 yan–noy', 'Manba': 'Barcha manbalar', 'Modul': 'Ish haqi · Kadrlar' };
  } else if (it === 'price') {
    const rows = [['Ofis qog\'ozi A4 (quti)', 182, 241, 196, 32.4, 'mid'], ['Kartrij (lazer, standart)', 410, 698, 455, 70.2, 'crit'], ['Dizel yoqilg\'isi (litr)', 11.2, 12.9, 11.6, 15.2, 'low'], ['Ofis stuli', 920, 1480, 1010, 60.9, 'high'], ['Monitor 24"', 1870, 2640, 1950, 41.2, 'high']];
    A.steps = ["Kontekstdan: Samarqand v. · 2026 yan–okt · TOP-6 tashkilot", "Bir xil mahsulotlar tasniflagich kodi bo'yicha guruhlandi (412 ta pozitsiya)", "Tashkilotlararo va respublika median narxi bilan solishtirildi", "Tafovut > 30% bo'lgan holatlar reviziya navbatiga qo'shildi"];
    A.blocks.push({ t: 'text', h: "Eng ko'p xarid qilgan tashkilotlarda bir xil mahsulotlar narxi solishtirildi (ming so'm):" });
    A.blocks.push({ t: 'table', head: ['Mahsulot', 'Min', 'Maks', 'Respublika mediani', 'Tafovut', 'Xavf'], num: [1, 2, 3, 4], rows: rows.map(r => [r[0], fmt0(r[1]), fmt0(r[2]), fmt0(r[3]), `<b>${fmt(r[4])}%</b>`, riskBadge(r[5])]) });
    A.blocks.push({ t: 'note', tone: 'warn', icon: 'alert', h: "Kartrij xaridida narx respublika medianidan 53% yuqori. Bu <b>shubhali holat</b>: qonunbuzilish deb baholanmaydi. Avval texnik xususiyatlar va yetkazib berish shartlari tekshiriladi." });
    A.blocks.push(src('2026 yan–okt', 'Xarid hisobotlari · UZEX hujjatlari', 'median narx; mahsulot tasniflagich kodi bo\'yicha guruhlash'));
    A.blocks.push({ t: 'acts', audit: true });
  } else if (it === 'audit') {
    A.steps = ['Topshiriq tahlil qilindi: hudud, davr, yo\'nalishlar', "12 ta tekshiruv yo'nalishiga ajratildi", 'Agentlar navbati yaratildi, ruxsatlar tekshirildi (faqat o\'qish)'];
    A.blocks.push({ t: 'text', h: "Reviziya topshirig'i qabul qilindi va <b>12 ta tekshiruv yo'nalishiga</b> ajratildi. Jarayonni Reviziya bo'limida real vaqtda kuzatishingiz mumkin." });
    A.blocks.push({ t: 'table', head: ['#', "Yo'nalish", 'Holat'], rows: AUDIT_PLAN.slice(0, 6).map((p, i) => [i + 1, p[0], i < 2 ? '<span class="badge b-info">Boshlandi</span>' : '<span class="badge b-muted">Navbatda</span>']) });
    A.blocks.push({ t: 'note', tone: 'info', icon: 'shield', h: "SI faqat o'qish huquqi bilan ishlaydi. To'lovni to'xtatish, hujjatni bekor qilish kabi harakatlar faqat mas'ul xodim tasdig'i bilan amalga oshiriladi." });
    A.blocks.push({ t: 'acts', goAudit: true });
  } else if (it === 'legal') {
    A.steps = ["Qonunchilik bazasidan qidiruv (RAG): 'xaridni bo'lib yuborish'", 'Operatsiya sanasi: 14.06.2026 — shu sanadagi amaldagi tahrir tanlandi', "Tegishli modda va bandlar aniqlandi", "Talqin bo'yicha ziddiyatlar tekshirildi"];
    A.blocks.push({ t: 'text', h: "Bir xil tovarga bo'lgan ehtiyojni xarid usuli talablarini chetlab o'tish uchun bir nechta kichik xaridlarga bo'lish <b>taqiqlanadi</b>. Operatsiya amalga oshirilgan sanada (14.06.2026) quyidagi tahrir amalda bo'lgan:" });
    A.blocks.push({ t: 'cite', doc: "Davlat xaridlari to'g'risidagi Qonun", art: "Xaridni bo'lib yuborishning taqiqlanishi — 2-band", ed: '01.03.2026 tahriri', basis: "Operatsiya sanasi 14.06.2026 → 01.03.2026 tahriri qo'llanadi", q: "Buyurtmachi bir turdagi tovarlarni xarid qilishni xarid usulini tanlash talablarini chetlab o'tish maqsadida qismlarga bo'lishga haqli emas." });
    A.blocks.push({ t: 'note', tone: 'warn', icon: 'help', h: "\"Bir turdagi tovar\" tushunchasini talqin qilishda ikki xil yondashuv mavjud. <b>Yakuniy huquqiy xulosa uchun yurist ko'rib chiqishi tavsiya etiladi.</b>" });
    A.blocks.push({ t: 'note', tone: 'info', icon: 'scale', h: `Qonunchilik bo'yicha batafsil savollar — normalar, tahrirlar va nazorat qoidalari uchun alohida chat bor. <a class="btn btn-sm" data-go="legal/chat" style="margin-left:4px">${ic('scale', 13)} Qonun doirasidagi AI chat</a>` });
    A.blocks.push({ t: 'acts' });
  } else if (it === 'forecast') {
    const act = [212.4, 218.9, 221.3, 226.8, 229.1, 233.6, 238.2, 236.9, 241.5, 244.8, 249.3];
    const lab = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek', 'Yan 27', 'Fev 27', 'Mar 27'];
    const fc = [null, null, null, null, null, null, null, null, null, null, 249.3, 271.8, 252.6, 255.1, 258.4];
    A.steps = ['Tarixiy qator: 2023–2026 oylik ish haqi fondi', 'Model: mavsumiylik hisobga olingan vaqt qatori (dekabr mukofotlari)', 'Ishonch oralig\'i: 90%', 'Prognoz haqiqiy ma\'lumotlardan alohida belgilandi'];
    A.blocks.push({ t: 'note', tone: 'warn', icon: 'trend', h: "<b>Taxminiy hisob-kitob.</b> Bu haqiqiy operatsiyalar emas: prognoz tarixiy ma'lumotlar va mavjud majburiyatlar asosida hisoblangan." });
    A.blocks.push({ t: 'text', h: "Kelgusi 4 oy uchun respublika bo'yicha oylik ish haqi ehtiyoji (mlrd so'm). Dekabrda yillik mukofotlar hisobiga <b>~271.8 mlrd</b> (oraliq: 262–282) kutilmoqda." });
    A.blocks.push({ t: 'chart', kind: 'line', h: 220, topic: 'ish haqi prognozini', legend: [{ n: 'Haqiqiy', c: 'var(--primary)' }, { n: 'Prognoz', c: 'var(--purple)', t: 'dash' }, { n: '90% oraliq', c: 'var(--purple)' }], cfg: { labels: lab, marker: 10, markerLabel: 'Bugun', min: 180, band: { lo: fc.map(v => v && +(v * .965).toFixed(1)), hi: fc.map(v => v && +(v * 1.035).toFixed(1)), color: 'var(--purple)' }, series: [{ name: 'Haqiqiy', data: act.concat([null, null, null, null]), color: 'var(--primary)', area: true }, { name: 'Prognoz', data: fc, color: 'var(--purple)', dash: true }] } });
    A.blocks.push(src('Tarix: 2023–2026 · Prognoz: Dek 2026 – Mar 2027', 'Ish haqi hisoboti · Shtat va lavozimlar', 'mavsumiy vaqt qatori modeli, MAPE 2.8%'));
    A.blocks.push({ t: 'acts' });
  } else {
    A.steps = ["Savol mazmuni to'liq aniqlanmadi", "Muhim parametrlar yetishmayapti: hudud, davr"];
    A.blocks.push({ t: 'text', h: L("Savolingizga aniq javob berish uchun bir nechta parametrni aniqlashtirib bering. Qaysi hudud va davr bo'yicha ma'lumot kerak?", 'Чтобы дать точный ответ, уточните, пожалуйста: какой регион и период вас интересует?', 'To answer precisely, please clarify the region and the period.') });
    A.blocks.push({ t: 'chips', items: ["Respublika bo'yicha ish haqi fondi, 2026 yil", "Samarqand viloyatida 2026-yil yanvar–oktabrda qancha xarid qilingan?", 'Kelgusi oylar uchun ish haqi prognozi'] });
    A.blocks.push({ t: 'note', tone: 'info', icon: 'info', h: "Ma'lumot yetarli bo'lmasa, SI taxmin qilmaydi va bu haqda ochiq aytadi." });
  }
  CHAT.last = it === 'price' ? 'xarid' : it;
  if (A.ctx) CHAT.ctx = A.ctx;
  return A;
}

/* ---------- Bloklarni chizish ---------- */
function renderBlocks(blocks) {
  const mounts = [];
  const html = blocks.map(b => {
    switch (b.t) {
      case 'text': return `<p>${b.h}</p>`;
      case 'kpis': return `<div class="mini-kpis">${b.items.map(k => `<div class="stat"><span>${k[0]}</span><b>${k[1]}<small>${k[2]}</small></b></div>`).join('')}</div>`;
      case 'table': return `<div class="tbl-w"><table class="tbl"><thead><tr>${b.head.map((h, i) => `<th class="${(b.num || []).includes(i) ? 'num' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r, k) => `<tr${b.ents ? ` class="click ent-row" data-ent="${b.ents[k]}" title="Tafsilotni o'ng panelda ochish"` : ''}>${r.map((c, i) => `<td class="${(b.num || []).includes(i) ? 'num' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'chart': { const r = aichHTML(b); mounts.push({ id: r.id, aich: true }); return r.html; }
      case 'note': return `<div class="note ${b.tone}">${ic(b.icon, 16)}<div>${b.h}</div></div>`;
      case 'cite': return `<div class="cite"><b>${ic('book', 14)} ${b.doc}</b><span>${b.art} · <span class="badge b-info nodot">${b.ed}</span></span><q>${b.q}</q><span class="sub-t">Qo'llanilish asosi: ${b.basis}</span></div>`;
      case 'src': return `<div class="src">${ic('db', 14)}<span><b>Davr:</b> ${b.davr}</span><span><b>Manba moduli:</b> ${b.modul}</span><span><b>Metodika:</b> ${b.met}</span><span><b>So'rov ID:</b> <span class="mono">${b.id}</span></span><a data-toast="Manba yozuvlari ochildi (demo)">Manbaga o'tish ${ic('ext', 12)}</a></div>`;
      case 'chips': return `<div class="acts aa-chips">${b.items.map(c => `<button class="aa-chip" data-ask="${esc(c)}">${ic('arrowr', 14, 2.2)}<span>${c}</span></button>`).join('')}</div>`;
      case 'acts': return `<div class="acts ai-acts">
          <div class="aa-grp"><span class="aa-l">${ic('download', 13, 2.2)} Yuklab olish</span>
            <button class="aa-btn aa-xl" data-toast="Excel fayl tayyorlandi (demo)" title="Excel (.xlsx)">${ic('table', 15, 2.1)}<span>Excel</span></button>
            <button class="aa-btn aa-pdf" data-toast="PDF fayl tayyorlandi (demo)" title="PDF">${ic('file', 15, 2.1)}<span>PDF</span></button>
            <button class="aa-btn aa-doc" data-toast="Word fayl tayyorlandi (demo)" title="Word (.docx)">${ic('file', 15, 2.1)}<span>Word</span></button></div>
          <div class="aa-grp">
            <button class="aa-btn" data-toast="Javob mas'ul xodimga yuborildi (demo)">${ic('send', 15, 2.1)}<span>Mas'ulga yuborish</span></button>
            ${b.audit ? `<button class="aa-btn aa-main" data-newaudit>${ic('play', 15, 2.1)}<span>Reviziya boshlash</span></button>` : ''}
            ${b.goAudit ? `<button class="aa-btn aa-main" data-go="tasks">${ic('listcheck', 15, 2.1)}<span>Topshiriqlarda kuzatish</span></button>` : ''}</div>
          <span class="grow"></span>
          <div class="aa-grp">
            <button class="aa-btn aa-soft" data-explain title="Xulosa qaysi ma'lumot va qoidalar asosida chiqqanini ko'rsatish">${ic('help', 15, 2.1)}<span>Qanday hisoblandi?</span></button>
            <span class="aa-fb"><button data-fb="up" title="To'g'ri javob">${ic('thumbup', 15, 2.1)}</button><button data-fb="down" title="Noto'g'ri raqam yoki xulosa">${ic('thumbdown', 15, 2.1)}</button></span></div>
        </div>`;
      default: return '';
    }
  }).join('');
  return { html, mounts };
}
function mountCharts(mounts) {
  mounts.forEach(m => m.aich ? aichMount(m.id) : chart(m.id, m.kind === 'line' ? lineChart : barChart, m.cfg));
}

/* ---------- Interaktiv diagramma (AI javobidagi) ----------
   Ko'rinish: ustun / chiziq / jadval · saralash · qiymatlar · legenda orqali qatorni yashirish
   · ustun yoki nuqtani bosib tanlash (tafsilot paneli, tumanlar kesimi, davomiy savol) · kattalashtirish */
ICONS.sort = '<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/>';
ICONS.hash = '<path d="M4 9h16"/><path d="M4 15h16"/><path d="M10 3 8 21"/><path d="M16 3l-2 18"/>';
ICONS.expand = '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/>';
ICONS.image = '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>';
const AICH = {};
function aichHTML(b) {
  const id = uid(), cfg = b.cfg, hasNull = cfg.series.some(s => s.data.some(v => v == null));
  const S = AICH[id] = { kind: b.kind, view: b.kind, cfg, h: b.h, topic: b.topic || '', legend: b.legend, sort: 0, labels: false, hidden: [], band: true, sel: null, canBar: !hasNull, canSort: !hasNull && cfg.marker == null };
  const vb = (v, icon, t) => `<button data-av="${v}" title="${t} ko'rinishi">${ic(icon, 14, 2.2)}<span>${t}</span></button>`;
  return { id, html: `<div class="aich" data-aich="${id}">
    <div class="aich-bar"><div class="seg aich-seg">${S.canBar ? vb('bar', 'bar', 'Ustun') : ''}${vb('line', 'trend', 'Chiziq')}${vb('table', 'table', 'Jadval')}</div>
      <span class="grow"></span>
      ${S.canSort ? `<button class="aich-tb" data-aa="sort" title="Qiymat bo'yicha saralash">${ic('sort', 15, 2.1)}<span>Saralash</span></button>` : ''}
      <button class="aich-tb" data-aa="labels" title="Qiymatlarni diagrammada ko'rsatish">${ic('hash', 15, 2.1)}<span>Qiymatlar</span></button>
      <button class="aich-tb icon" data-aa="expand" title="Kattalashtirish">${ic('expand', 15, 2.1)}</button>
      <button class="aich-tb icon" data-aa="png" title="Rasm (PNG) sifatida saqlash">${ic('image', 15, 2.1)}</button></div>
    <div class="aich-lg"></div>
    <div class="ch" id="${id}"></div>
    <div class="aich-hint">${ic('info', 13)} Ustun yoki nuqtani bosing — tafsilotlar ochiladi</div>
    <div class="aich-sel"></div></div>` };
}
/* Ko'rinish uchun hosila sozlama: yashirilgan qatorlar, saralash, qiymat yorliqlari */
function aichCfg(S, h) {
  const c = S.cfg, idx = c.labels.map((_, i) => i), vis = c.series.filter((_, k) => !S.hidden.includes(k));
  if (S.sort && S.canSort) { const key = vis[vis.length - 1]; idx.sort((a, b) => S.sort * (key.data[b] - key.data[a])); }
  const pick = a => a && idx.map(i => a[i]);
  const out = { ...c, height: h || S.h, labels: pick(c.labels), full: pick(c.full || c.labels), noscale: true, lfmt: v => fmt(v),
    series: vis.map(s => ({ ...s, data: pick(s.data), labels: S.labels && S.view === 'line' })), labels_on: S.labels && S.view === 'bar' };
  if (c.band) out.band = S.band ? { ...c.band, lo: pick(c.band.lo), hi: pick(c.band.hi) } : null;
  if (S.view === 'bar') delete out.min;
  if (c.marker != null) out.marker = idx.indexOf(c.marker);
  S.idx = idx;
  return out;
}
function aichTable(cfg, sel) {
  const ser = cfg.series, mx = ser.map(s => Math.max(...s.data.filter(v => v != null)));
  return `<div class="tbl-w aich-tbl"><table class="tbl cmp2"><thead><tr><th>Nomi</th>${ser.map(s => `<th>${s.name}</th>`).join('')}</tr></thead><tbody>
    ${cfg.labels.map((l, p) => `<tr class="click ${sel === p ? 'on' : ''}" data-ap="${p}"><td class="t-main">${cfg.full[p]}</td>${ser.map((s, k) => { const v = s.data[p];
      return `<td>${v == null ? '<span class="sub-t">—</span>' : `<div class="cmp-cell"><span class="cmp-bar"><i style="width:${Math.max(4, v / mx[k] * 100)}%;background:${s.color}"></i></span><b>${fmt(v)}</b></div>`}</td>`; }).join('')}</tr>`).join('')}
    </tbody></table></div>`;
}
function aichLegend(S) {
  const ser = S.cfg.series, items = S.legend || (ser.length > 1 ? ser.map(s => ({ n: s.name, c: s.color, t: s.dash ? 'dash' : '' })) : []);
  if (!items.length) return '';
  return items.map((it, k) => { const off = k < ser.length ? S.hidden.includes(k) : !S.band;
    return `<button class="aich-li ${off ? 'off' : ''}" data-al="${k}" title="${off ? "Ko'rsatish" : 'Yashirish'}"><i class="${it.t || ''}" style="background:${it.c};border-color:${it.c}"></i>${it.n}</button>`; }).join('') + `<span class="aich-lg-h">bosib yoqing / o'chiring</span>`;
}
/* Diagrammani chizish va CHARTS ro'yxatida yangilash (o'lcham o'zgarsa qayta chiziladi) */
function aichPaint(id, el, h) {
  const S = AICH[id], cfg = aichCfg(S, h), ent = CHARTS.find(c => c.el === el);
  if (S.view === 'table') { if (ent) CHARTS.splice(CHARTS.indexOf(ent), 1); el.innerHTML = aichTable(cfg, S.sel == null ? null : S.idx.indexOf(S.sel)); return; }
  const base = S.view === 'line' ? lineChart : barChart, fn = (e, c) => { base(e, c); aichHL(id, e, c); };
  if (ent) { ent.fn = fn; ent.cfg = cfg; } else CHARTS.push({ el, fn, cfg });
  fn(el, cfg);
}
function aichDraw(id) {
  const S = AICH[id], el = document.getElementById(id); if (!S || !el) return;
  const w = el.closest('.aich');
  w.querySelector('.aich-lg').innerHTML = aichLegend(S);
  $$('[data-av]', w).forEach(b => b.classList.toggle('on', b.dataset.av === S.view));
  $$('[data-aa="sort"]', w).forEach(b => { b.classList.toggle('on', !!S.sort); b.querySelector('span').textContent = S.sort > 0 ? 'Kamayish ↓' : S.sort < 0 ? "O'sish ↑" : 'Saralash'; });
  $$('[data-aa="labels"]', w).forEach(b => { b.classList.toggle('on', S.labels); b.disabled = S.view === 'table'; });
  w.querySelector('.aich-hint').style.display = S.sel == null && S.view !== 'table' ? '' : 'none';
  aichPaint(id, el);
  aichSel(id);
}
/* Tanlangan ustun/nuqtani ajratib ko'rsatish */
function aichHL(id, el, cfg) {
  const S = AICH[id], svg = el.querySelector('svg'); if (!svg) return;
  const p = S.sel == null ? -1 : S.idx.indexOf(S.sel);
  if (S.view === 'bar') { const m = cfg.series.length; $$('path.bar', svg).forEach((b, k) => b.classList.toggle('dim', p >= 0 && Math.floor(k / m) !== p)); return; }
  if (p < 0) return;
  const W = +svg.getAttribute('width'), H = +svg.getAttribute('height'), pl = cfg.pl ?? 46, n = cfg.labels.length, x = pl + (n === 1 ? 0 : p * (W - pl - 14) / (n - 1));
  svg.insertAdjacentHTML('afterbegin', `<rect class="aich-hl" x="${x - 14}" y="10" width="28" height="${H - 36}" rx="8"/>`);
}
function aichPick(id, el, e) {
  const S = AICH[id], svg = el.querySelector('svg'); if (!svg || S.view === 'table') return;
  const r = svg.getBoundingClientRect(), mx = e.clientX - r.left, W = r.width, cfg = CHARTS.find(c => c.el === el)?.cfg; if (!cfg) return;
  const n = cfg.labels.length, pl = cfg.pl ?? 46;
  if (mx < pl - 6) return;
  const p = Math.max(0, Math.min(n - 1, S.view === 'bar' ? Math.floor((mx - pl) / ((W - pl - 10) / n)) : Math.round((mx - pl) / ((W - pl - 14) / Math.max(1, n - 1)))));
  const i = S.idx[p];
  S.sel = S.sel === i ? null : i;
  aichDraw(id);
}
/* Tafsilot paneli: qiymatlar, ulush, o'rin, farq va keyingi qadamlar */
function aichSel(id) {
  const S = AICH[id], w = document.querySelector(`[data-aich="${id}"]`); if (!w) return;
  const box = w.querySelector('.aich-sel');
  if (S.sel == null) { box.innerHTML = ''; box.classList.remove('on'); return; }
  const c = S.cfg, i = S.sel, name = (c.full || c.labels)[i], vis = c.series.filter((_, k) => !S.hidden.includes(k)), s0 = vis[vis.length - 1];
  const vals = s0.data.filter(v => v != null), v0 = s0.data[i], tot = sum(vals), rank = vals.filter(v => v > v0).length + 1;
  const reg = REGIONS.find(r => r.s === c.labels[i] || r.n === name);
  const st = (l, v, cls = '') => `<div class="aich-st"><span>${l}</span><b class="${cls}">${v}</b></div>`;
  let extra = '';
  if (v0 != null && c.marker == null) extra += st('Ulushi', fmt(v0 / tot * 100) + '%') + st("O'rni", `${rank} / ${vals.length}`) + st("O'rtachadan", (v0 / (tot / vals.length) - 1) * 100 >= 0 ? '+' + fmt((v0 / (tot / vals.length) - 1) * 100) + '%' : fmt((v0 / (tot / vals.length) - 1) * 100) + '%');
  if (vis.length === 2 && vis[0].data[i] != null && vis[1].data[i] != null) { const d = (vis[1].data[i] / vis[0].data[i] - 1) * 100; extra += st(`${vis[1].name} / ${vis[0].name}`, (d > 0 ? '+' : '') + fmt(d) + '%', d > 15 ? 'down' : 'up'); }
  if (c.marker != null && i > c.marker) extra += st('Turi', 'Prognoz (taxminiy)', 'aich-fc');
  const q = `${name} bo'yicha ${S.topic || s0.name.split(',')[0].toLowerCase() + 'ni'} batafsil ko'rsat`;
  box.innerHTML = `<div class="aich-sel-h"><span class="aich-sel-dot" style="background:${s0.color}"></span><b>${name}</b><button class="aich-x" data-aa="unsel" title="Tanlovni bekor qilish">${ic('x', 14, 2.2)}</button></div>
    <div class="aich-sts">${vis.map(s => st(`<i style="background:${s.color}"></i>${s.name}`, s.data[i] == null ? '—' : fmt(s.data[i]))).join('')}${extra}</div>
    <div class="aich-sel-a">${reg && typeof openRegionDrill === 'function' ? `<button class="aa-btn" data-aa="drill" data-reg="${reg.id}">${ic('building', 15, 2.1)}<span>Tumanlar va tashkilotlar kesimi</span></button>` : ''}
      ${reg ? `<button class="aa-btn" data-ent="r:${reg.id}">${ic('panel', 15, 2.1)}<span>O'ng panelda ochish</span></button>` : ''}
      <button class="aa-btn aa-main" data-ask="${esc(q)}">${ic('sparkles', 15, 2.1)}<span>AI'dan batafsil so'rash</span></button></div>`;
  box.classList.add('on');
}
function aichMount(id) {
  const el = document.getElementById(id); if (!el) return;
  el.onclick = e => aichPick(id, el, e);
  aichDraw(id);
}
function aichExpand(id) {
  const S = AICH[id];
  openModal(`${drHead(S.topic ? S.topic.replace(/ni$/, '').replace(/^./, ch => ch.toUpperCase()) : 'Diagramma', 'AI javobidagi diagramma · kattalashtirilgan')}<div class="dr-b"><div class="aich-lg" style="margin-bottom:4px">${aichLegend(S).replace(/data-al="\d+"/g, 'disabled')}</div><div class="ch" id="aichBig"></div></div>`);
  $('#modal .modal').classList.add('modal-xl');
  setTimeout(() => { const big = $('#aichBig'); if (!big) return; const cfg = aichCfg(S, 420); if (S.view === 'table') big.innerHTML = aichTable(cfg); else { const fn = S.view === 'line' ? lineChart : barChart; CHARTS.push({ el: big, fn, cfg }); fn(big, cfg); } }, 30);
}
document.addEventListener('click', e => {
  const w = e.target.closest('.aich'); if (!w) return;
  const id = w.dataset.aich, S = AICH[id]; if (!S) return;
  const v = e.target.closest('[data-av]'), a = e.target.closest('[data-aa]'), l = e.target.closest('[data-al]'), row = e.target.closest('[data-ap]');
  if (v) { S.view = v.dataset.av; return aichDraw(id); }
  if (l) {
    const k = +l.dataset.al;
    if (k >= S.cfg.series.length) S.band = !S.band;
    else if (S.hidden.includes(k)) S.hidden = S.hidden.filter(x => x !== k);
    else { if (S.hidden.length >= S.cfg.series.length - 1) return toast("Kamida bitta qator ko'rinib turishi kerak", 'info'); S.hidden.push(k); }
    return aichDraw(id);
  }
  if (row) { const i = S.idx[+row.dataset.ap]; S.sel = S.sel === i ? null : i; return aichDraw(id); }
  if (!a) return;
  const act = a.dataset.aa;
  if (act === 'sort') { S.sort = S.sort === 0 ? 1 : S.sort === 1 ? -1 : 0; aichDraw(id); }
  else if (act === 'labels') { S.labels = !S.labels; aichDraw(id); }
  else if (act === 'unsel') { S.sel = null; aichDraw(id); }
  else if (act === 'expand') aichExpand(id);
  else if (act === 'png') toast('Diagramma PNG rasm sifatida saqlandi (demo)', 'image');
  else if (act === 'drill') { const r = REGIONS.find(x => x.id === a.dataset.reg); if (r) openRegionDrill(r); }
});
function aiMsgHTML(A) {
  const r = renderBlocks(A.blocks);
  return { html: `<div class="msg ai"><span class="ai-av">${ic('sparkles', 16, 2)}</span><div class="ai-body">
    <details class="steps"><summary>${ic('checkc', 14)} ${A.steps.length} ta qadam bajarildi · ${(0.8 + A.steps.length * .25).toFixed(1)} s</summary><ol>${A.steps.map(s => `<li>${s}</li>`).join('')}</ol></details>
    ${r.html}</div></div>`, mounts: r.mounts };
}
const userMsgHTML = t => `<div class="msg user"><div class="bubble-u">${esc(t)}</div></div>`;

/* Boshlang'ich suhbat — TZ 3.2 dagi misol */
function seedChat() {
  if (CHAT.msgs.length) return;
  ["Respublika bo'yicha ish haqi xarajatlarini ko'rsat", "Eng ko'p xarajat qilgan 5 ta viloyatni ko'rsat", 'Endi o\'tgan yil bilan taqqosla', "Farg'ona viloyatida ish haqi eng ko'p oshgan xodimlarni ko'rsat"].forEach(q => {
    CHAT.msgs.push({ role: 'user', text: q }, { role: 'ai', ans: answer(q) });
  });
}

function renderCtx() {
  const el = $('#ctxBox'); if (!el) return;
  el.innerHTML = Object.entries(CHAT.ctx).map(([k, v]) => `<div class="ctx-row"><span>${k}</span><b>${v}</b></div>`).join('');
}

/* Boshqa chat dvigatellari (masalan, Qonunchilik › qonun doirasidagi AI chat):
   xabarlar qutisida data-engine="nom" bo'lsa — javob shu dvigateldan olinadi.
   { answer(q) → A, S: { msgs }, ctx() } */
const CHAT_ENGINES = {};
/* Xabar yuborish: "fikrlash" qadamlari animatsiyasi bilan */
function ask(text, box, opts = {}) {
  text = text.trim(); if (!text || !box) return;
  const eng = CHAT_ENGINES[box.dataset.engine];
  /* Ovozli xabar (voice.js): audio pufakcha + transkripsiya */
  box.insertAdjacentHTML('beforeend', opts.audio ? audioMsgHTML({ text, audio: opts.audio }) : userMsgHTML(text));
  const A = eng ? eng.answer(text) : answer(text);
  if (opts.audio) A.steps = [`Ovozli xabar matnga aylantirildi (${Math.max(1, Math.round(opts.audio.dur || 0))} s · nutqni aniqlash, ichki server)`, ...A.steps];
  if (!opts.mini) (eng ? eng.S : CHAT).msgs.push({ role: 'user', text, audio: opts.audio }, { role: 'ai', ans: A });
  const tid = uid();
  box.insertAdjacentHTML('beforeend', `<div class="msg ai" id="${tid}"><span class="ai-av">${ic('sparkles', 16, 2)}</span><div class="ai-body"><div class="thinking"></div></div></div>`);
  box.scrollTop = box.scrollHeight;
  const th = $('#' + tid + ' .thinking');
  let i = 0;
  const tick = setInterval(() => {
    if (!th.isConnected) return clearInterval(tick);
    if (i < A.steps.length) {
      $$('.spin', th).forEach(s => s.outerHTML = `<span style="color:var(--success)">${ic('check', 14, 2.5)}</span>`);
      th.insertAdjacentHTML('beforeend', `<div><span class="spin"></span>${A.steps[i]}</div>`); i++; box.scrollTop = box.scrollHeight;
    } else {
      clearInterval(tick);
      const m = aiMsgHTML(A); const holder = document.getElementById(tid);
      holder.outerHTML = m.html; mountCharts(m.mounts); if (eng) eng.ctx(); else renderCtx();
      box.scrollTop = box.scrollHeight;
    }
  }, 330);
}

/* Har sahifada mavjud suzuvchi SI yordamchi (TZ 14.2) */
function openAssistant() {
  const nav = NAV.find(n => n.id === state.mod);
  /* Qonunchilik sahifalarida yordamchi qonun doirasida javob beradi (legal-chat.js) */
  const legal = state.mod === 'legal' && CHAT_ENGINES.legal;
  const intro = legal ? `Salom! Men <b>qonunchilik doirasida</b> javob beraman: qaysi norma qo'llanadi va operatsiya sanasida qaysi tahrir amalda bo'lgan. Masalan:` : `Salom! Men <b>${nav.t.uz}</b> sahifasidagi ma'lumotlar bo'yicha savollaringizga javob beraman. Masalan:`;
  const chips = legal ? ["Xaridni bo'lib yuborish qaysi normaga zid?", "Ishdan bo'shagan xodimga ish haqi hisoblash mumkinmi?", "Operatsiyaga qaysi tahrir qo'llanadi?"] : ["Eng ko'p xarajat qilgan 5 ta viloyat", 'Kelgusi oylar uchun ish haqi prognozi', 'Debitorlik va kreditorlik qarzlari qancha?'];
  openDrawer(`${drHead(legal ? 'SI yordamchi · qonun doirasida' : 'SI yordamchi', 'Sahifa konteksti: ' + nav.t.uz, '')}
    <div class="dr-b" id="miniMsgs" ${legal ? 'data-engine="legal"' : ''}>
      <div class="msg ai"><span class="ai-av">${ic(legal ? 'scale' : 'sparkles', 16, 2)}</span><div class="ai-body"><p>${intro}</p>
      ${renderBlocks([{ t: 'chips', items: chips }]).html}</div></div>
    </div>
    <div class="composer"><div class="comp-box"><textarea id="miniIn" rows="1" placeholder="Savolingizni yozing…"></textarea>
      <div class="comp-row"><span class="lang-pill"><b>O'zb</b> · Рус · Eng</span><div class="grow"></div><button class="btn btn-sm btn-ghost" data-go="${legal ? 'legal/chat' : 'chat'}">${ic('ext', 13)} To'liq chat</button><button class="send" id="miniSend">${ic('send', 16)}</button></div></div></div>`);
  const box = $('#miniMsgs'), inp = $('#miniIn');
  const go = () => { ask(inp.value, box, { mini: true }); inp.value = ''; };
  $('#miniSend').onclick = go;
  inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } };
  setTimeout(() => inp.focus(), 300);
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-ask]');
  if (a) { const box = a.closest('#miniMsgs') || $('#msgs'); ask(a.dataset.ask, box, { mini: !!a.closest('#miniMsgs') }); }
  const ex = e.target.closest('[data-explain]');
  if (ex) { const d = ex.closest('.ai-body').querySelector('details.steps'); if (d) { d.open = true; scrollToEl(d, 60); } }
  const fb = e.target.closest('[data-fb]');
  if (fb) {
    $$('[data-fb]', fb.parentElement).forEach(b => b.classList.remove('b-sel'));
    fb.classList.add('b-sel');
    if (fb.dataset.fb === 'up') toast("Rahmat! Baho sifat nazorati jurnaliga yozildi", 'thumbup');
    else openModal(`${drHead("Javobda xatolik haqida xabar berish", "TZ 15 — javoblar sifati nazorati")}<div class="dr-b">
      <div class="form-r">Xatolik turi<div class="checks">${["Noto'g'ri raqam", "Noto'g'ri davr yoki hudud", "Manba noto'g'ri", "Huquqiy xulosa xato", 'Savol noto\'g\'ri tushunilgan'].map((c, i) => `<label><input type="checkbox" ${i === 0 ? 'checked' : ''}>${c}</label>`).join('')}</div></div>
      <label class="form-r">Izoh<textarea placeholder="Qaysi raqam yoki xulosa noto'g'ri? To'g'ri qiymat qanday bo'lishi kerak?"></textarea></label>
      <div class="note info">${ic('info', 16)}<div>Xabar so'rov ID va javobdagi barcha qadamlar bilan birga sifat guruhiga yuboriladi.</div></div></div>
      <div class="dr-f" style="justify-content:flex-end"><button class="btn" data-close>Bekor qilish</button><button class="btn btn-p" data-close data-toast="Xabar sifat guruhiga yuborildi">${ic('send', 15)} Yuborish</button></div>`);
  }
  if (e.target.closest('[data-newaudit]')) newAuditModal();
});
