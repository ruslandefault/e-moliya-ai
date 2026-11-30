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
    A.blocks.push({ t: 'chart', kind: 'bar', h: 230, cfg: { labels: regs.map(r => r.s), full: regs.map(r => r.n), series: [{ name: 'Ish haqi fondi, mlrd', data: regs.map(r => r.ih), color: 'var(--primary)' }] } });
    A.blocks.push(src('01.01.2026 – 27.11.2026', 'Hujjatlar › Ish haqi hisoboti', "hisoblangan summalar; bekor qilingan vedomostlar chiqarilgan"));
    A.blocks.push({ t: 'acts' });
    A.ctx = { 'Ko\'rsatkich': 'Ish haqi fondi', 'Hudud': 'Respublika (14 hudud)', 'Davr': '2026 yan–noy', 'Manba': 'Barcha manbalar', 'Modul': 'Ish haqi hisoboti' };
  } else if (it === 'top5') {
    const t5 = regs.slice(0, 5), tot = sum(REGIONS.map(r => r.ih));
    A.steps = ["Kontekstdan olindi: ko'rsatkich = ish haqi fondi, davr = 2026 yan–noy", "Saralash: hududlar kamayish tartibida", "Ulush va o'sish sur'ati hisoblandi"];
    A.blocks.push({ t: 'note', tone: 'info', icon: 'info', h: "Oldingi so'rovdagi <b>davr va ko'rsatkich saqlandi</b> — qayta ko'rsatish shart emas." });
    A.blocks.push({ t: 'text', h: L("Ish haqiga eng ko'p mablag' sarflagan 5 ta hudud:", 'Топ-5 регионов по фонду оплаты труда:', 'Top 5 regions by payroll:') });
    A.blocks.push({ t: 'table', head: ['#', 'Hudud', 'Ish haqi fondi, mlrd', 'Ulush', "O'sish"], num: [2, 3, 4], rows: t5.map((r, i) => [i + 1, `<b>${r.n}</b>`, fmt(r.ih), fmt(r.ih / tot * 100) + '%', `<span class="up">+${fmt(r.g * 100)}%</span>`]) });
    A.blocks.push(src('01.01.2026 – 27.11.2026', 'Ish haqi hisoboti', 'hisoblangan summalar, hudud bo\'yicha guruhlangan'));
    A.blocks.push({ t: 'acts' });
    A.ctx = { ...CHAT.ctx, 'Hudud': 'TOP-5 hudud' };
  } else if (it === 'compare') {
    const t5 = regs.slice(0, 5);
    A.steps = ["Kontekst: TOP-5 hudud · ish haqi fondi", "Qiyosiy davr: 2025 yan–noy (mos davr)", "Har hudud uchun farq va o'sish sur'ati hisoblandi", "Analitika moduli: xodimlar soni dinamikasi bilan solishtirildi"];
    A.blocks.push({ t: 'text', h: L("Xuddi shu 5 ta hudud 2025-yilning mos davri bilan taqqoslandi:", 'Те же 5 регионов в сравнении с аналогичным периодом 2025 г.:', 'Same 5 regions compared with the same period of 2025:') });
    A.blocks.push({ t: 'chart', kind: 'bar', h: 220, legend: [{ n: '2025 yan–noy', c: 'var(--cyan)' }, { n: '2026 yan–noy', c: 'var(--primary)' }], cfg: { labels: t5.map(r => r.s), full: t5.map(r => r.n), series: [{ name: '2025', data: t5.map(r => +(r.ih / (1 + r.g)).toFixed(1)), color: 'var(--cyan)' }, { name: '2026', data: t5.map(r => r.ih), color: 'var(--primary)' }] } });
    A.blocks.push({ t: 'table', head: ['Hudud', '2025', '2026', 'Farq', "O'sish"], num: [1, 2, 3, 4], rows: t5.map(r => { const p = r.ih / (1 + r.g); return [`<b>${r.n}</b>`, fmt(p), fmt(r.ih), '+' + fmt(r.ih - p), `<span class="${r.g > .15 ? 'down' : 'up'}"><b>+${fmt(r.g * 100)}%</b></span>`]; }) });
    A.blocks.push({ t: 'note', tone: 'warn', icon: 'alert', h: "<b>Farg'ona viloyati:</b> ish haqi fondi +19.0% oshgan, xodimlar soni esa atigi +2.1% ga o'sgan. Tafovut sababini aniqlash uchun reviziya savoli shakllantirildi (bu hali qonunbuzilish degani emas)." });
    A.blocks.push(src('2025 va 2026 yan–noy', 'Ish haqi hisoboti · Kadrlar hisoboti', "mos davrlar taqqoslanadi; qayta hisob-kitoblar o'z davriga biriktirilgan"));
    A.blocks.push({ t: 'acts', audit: true });
    A.ctx = { ...CHAT.ctx, 'Davr': '2026 vs 2025 (yan–noy)' };
  } else if (it === 'xarid') {
    const orgs = [["Samarqand v. hududiy boshqarmasi", 31.4, 412], ["Samarqand v. Xo'jalik boshqarmasi", 22.8, 268], ["Samarqand v. Ta'minot bo'limi", 17.9, 391], ['Samarqand v. 1-son quyi tashkilot', 12.6, 187], ["Samarqand v. O'quv markazi", 9.3, 142], ['Samarqand v. Tibbiyot muassasasi', 8.1, 119]];
    A.steps = ["Savol mazmuni: xaridlar hajmi + eng ko'p xarid qilgan tashkilotlar", 'Hudud: Samarqand viloyati · Davr: 2026 yan–okt', "Xarid hisobotlari moduliga so'rov (521 ta tashkilot)", "Metodika XR-M2: bekor qilingan 37 ta shartnoma chiqarildi, takroriylar birlashtirildi", 'Umumiy summa hisoblandi, tashkilotlar kesimida saralandi'];
    A.blocks.push({ t: 'text', h: "Samarqand viloyatida <b>2026-yil yanvar–oktabr</b> oylarida <b>2 418 ta shartnoma</b> bo'yicha jami <b>138.7 mlrd so'm</b> xarid amalga oshirilgan. Eng ko'p xarid qilgan tashkilotlar:" });
    A.blocks.push({ t: 'chart', kind: 'bar', h: 200, cfg: { labels: orgs.map((o, i) => 'T' + (i + 1)), full: orgs.map(o => o[0]), series: [{ name: 'Xarid hajmi, mlrd', data: orgs.map(o => o[1]), color: 'var(--orange)' }] } });
    A.blocks.push({ t: 'table', head: ['#', 'Tashkilot', 'Summa, mlrd', 'Shartnomalar', 'Ulush'], num: [2, 3, 4], rows: orgs.map((o, i) => ['T' + (i + 1), o[0], fmt(o[1]), fmt0(o[2]), fmt(o[1] / 138.7 * 100) + '%']) });
    A.blocks.push(src('01.01.2026 – 31.10.2026', 'Xarid hisobotlari · UZEX hujjatlari', 'XR-M2: bekor qilinganlar chiqarilgan'));
    A.blocks.push({ t: 'acts' });
    A.ctx = { 'Ko\'rsatkich': 'Xaridlar hajmi', 'Hudud': 'Samarqand viloyati', 'Davr': '2026 yan–okt', 'Manba': 'Barcha manbalar', 'Modul': 'Xarid hisobotlari' };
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
    A.blocks.push({ t: 'acts' });
  } else if (it === 'forecast') {
    const act = [212.4, 218.9, 221.3, 226.8, 229.1, 233.6, 238.2, 236.9, 241.5, 244.8, 249.3];
    const lab = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek', 'Yan 27', 'Fev 27', 'Mar 27'];
    const fc = [null, null, null, null, null, null, null, null, null, null, 249.3, 271.8, 252.6, 255.1, 258.4];
    A.steps = ['Tarixiy qator: 2023–2026 oylik ish haqi fondi', 'Model: mavsumiylik hisobga olingan vaqt qatori (dekabr mukofotlari)', 'Ishonch oralig\'i: 90%', 'Prognoz haqiqiy ma\'lumotlardan alohida belgilandi'];
    A.blocks.push({ t: 'note', tone: 'warn', icon: 'trend', h: "<b>Taxminiy hisob-kitob.</b> Bu haqiqiy operatsiyalar emas: prognoz tarixiy ma'lumotlar va mavjud majburiyatlar asosida hisoblangan." });
    A.blocks.push({ t: 'text', h: "Kelgusi 4 oy uchun respublika bo'yicha oylik ish haqi ehtiyoji (mlrd so'm). Dekabrda yillik mukofotlar hisobiga <b>~271.8 mlrd</b> (oraliq: 262–282) kutilmoqda." });
    A.blocks.push({ t: 'chart', kind: 'line', h: 220, legend: [{ n: 'Haqiqiy', c: 'var(--primary)' }, { n: 'Prognoz', c: 'var(--purple)', t: 'dash' }, { n: '90% oraliq', c: 'var(--purple)' }], cfg: { labels: lab, marker: 10, markerLabel: 'Bugun', min: 180, band: { lo: fc.map(v => v && +(v * .965).toFixed(1)), hi: fc.map(v => v && +(v * 1.035).toFixed(1)), color: 'var(--purple)' }, series: [{ name: 'Haqiqiy', data: act.concat([null, null, null, null]), color: 'var(--primary)', area: true }, { name: 'Prognoz', data: fc, color: 'var(--purple)', dash: true }] } });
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
      case 'table': return `<div class="tbl-w"><table class="tbl"><thead><tr>${b.head.map((h, i) => `<th class="${(b.num || []).includes(i) ? 'num' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map((c, i) => `<td class="${(b.num || []).includes(i) ? 'num' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'chart': { const id = uid(); mounts.push({ id, kind: b.kind, cfg: { ...b.cfg, height: b.h } }); return `${b.legend ? legend(b.legend) : ''}<div class="ch" id="${id}"></div>`; }
      case 'note': return `<div class="note ${b.tone}">${ic(b.icon, 16)}<div>${b.h}</div></div>`;
      case 'cite': return `<div class="cite"><b>${ic('book', 14)} ${b.doc}</b><span>${b.art} · <span class="badge b-info nodot">${b.ed}</span></span><q>${b.q}</q><span class="sub-t">Qo'llanilish asosi: ${b.basis}</span></div>`;
      case 'src': return `<div class="src">${ic('db', 14)}<span><b>Davr:</b> ${b.davr}</span><span><b>Manba moduli:</b> ${b.modul}</span><span><b>Metodika:</b> ${b.met}</span><span><b>So'rov ID:</b> <span class="mono">${b.id}</span></span><a data-toast="Manba yozuvlari ochildi (demo)">Manbaga o'tish ${ic('ext', 12)}</a></div>`;
      case 'chips': return `<div class="acts">${b.items.map(c => `<button class="btn btn-sm" data-ask="${esc(c)}">${ic('arrowr', 13)} ${c}</button>`).join('')}</div>`;
      case 'acts': return `<div class="acts">
          <button class="btn btn-sm" data-toast="Excel fayl tayyorlandi (demo)">${ic('table', 13)} Excel</button>
          <button class="btn btn-sm" data-toast="PDF fayl tayyorlandi (demo)">${ic('file', 13)} PDF</button>
          <button class="btn btn-sm" data-toast="Word fayl tayyorlandi (demo)">${ic('file', 13)} Word</button>
          <button class="btn btn-sm" data-toast="Javob mas'ul xodimga yuborildi (demo)">${ic('send', 13)} Mas'ulga yuborish</button>
          ${b.audit ? `<button class="btn btn-sm btn-p" data-newaudit>${ic('play', 13)} Reviziya boshlash</button>` : ''}
          ${b.goAudit ? `<button class="btn btn-sm btn-p" data-go="audit">${ic('clip', 13)} Reviziyani kuzatish</button>` : ''}
          <span style="flex:1"></span>
          <button class="btn btn-sm btn-ghost" data-explain title="Xulosa qaysi ma'lumot va qoidalar asosida chiqqanini ko'rsatish">${ic('help', 13)} Qanday hisoblandi?</button>
          <button class="btn btn-sm" data-fb="up" title="To'g'ri javob">${ic('thumbup', 13)}</button>
          <button class="btn btn-sm" data-fb="down" title="Noto'g'ri raqam yoki xulosa">${ic('thumbdown', 13)}</button>
        </div>`;
      default: return '';
    }
  }).join('');
  return { html, mounts };
}
function mountCharts(mounts) {
  mounts.forEach(m => chart(m.id, m.kind === 'line' ? lineChart : barChart, m.cfg));
}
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
  ["Respublika bo'yicha ish haqi xarajatlarini ko'rsat", "Eng ko'p xarajat qilgan 5 ta viloyatni ko'rsat", 'Endi o\'tgan yil bilan taqqosla'].forEach(q => {
    CHAT.msgs.push({ role: 'user', text: q }, { role: 'ai', ans: answer(q) });
  });
}

function renderCtx() {
  const el = $('#ctxBox'); if (!el) return;
  el.innerHTML = Object.entries(CHAT.ctx).map(([k, v]) => `<div class="ctx-row"><span>${k}</span><b>${v}</b></div>`).join('');
}

/* Xabar yuborish: "fikrlash" qadamlari animatsiyasi bilan */
function ask(text, box, opts = {}) {
  text = text.trim(); if (!text || !box) return;
  /* Ovozli xabar (voice.js): audio pufakcha + transkripsiya */
  box.insertAdjacentHTML('beforeend', opts.audio ? audioMsgHTML({ text, audio: opts.audio }) : userMsgHTML(text));
  const A = answer(text);
  if (opts.audio) A.steps = [`Ovozli xabar matnga aylantirildi (${Math.max(1, Math.round(opts.audio.dur || 0))} s · nutqni aniqlash, ichki server)`, ...A.steps];
  if (!opts.mini) CHAT.msgs.push({ role: 'user', text, audio: opts.audio }, { role: 'ai', ans: A });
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
      holder.outerHTML = m.html; mountCharts(m.mounts); renderCtx();
      box.scrollTop = box.scrollHeight;
    }
  }, 330);
}

/* Har sahifada mavjud suzuvchi SI yordamchi (TZ 14.2) */
function openAssistant() {
  const nav = NAV.find(n => n.id === state.mod);
  openDrawer(`${drHead('SI yordamchi', 'Sahifa konteksti: ' + nav.t.uz, '')}
    <div class="dr-b" id="miniMsgs">
      <div class="msg ai"><span class="ai-av">${ic('sparkles', 16, 2)}</span><div class="ai-body"><p>Salom! Men <b>${nav.t.uz}</b> sahifasidagi ma'lumotlar bo'yicha savollaringizga javob beraman. Masalan:</p>
      ${renderBlocks([{ t: 'chips', items: ["Eng ko'p xarajat qilgan 5 ta viloyat", 'Kelgusi oylar uchun ish haqi prognozi', "Xaridni bo'lib yuborish qaysi normaga zid?"] }]).html}</div></div>
    </div>
    <div class="composer"><div class="comp-box"><textarea id="miniIn" rows="1" placeholder="Savolingizni yozing…"></textarea>
      <div class="comp-row"><span class="lang-pill"><b>O'zb</b> · Рус · Eng</span><div class="grow"></div><button class="btn btn-sm btn-ghost" data-go="chat">${ic('ext', 13)} To'liq chat</button><button class="send" id="miniSend">${ic('send', 16)}</button></div></div></div>`);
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
  if (e.target.closest('[data-newaudit]')) { location.hash = '#audit'; setTimeout(() => newAuditModal(), 120); }
});
