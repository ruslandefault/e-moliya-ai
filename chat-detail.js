'use strict';
/* ===================== AI Chat: o'ng panel — tafsilot sahifasi =====================
   Javobdagi shaxs, hudud yoki tashkilot bosilsa, o'ng panel (Suhbat konteksti) o'rnida
   uning tafsiloti ochiladi: shaxs — ish joylari va oylik maoshlari, hudud — ko'rsatkichlar
   va tumanlar, tashkilot — xaridlar. "← Suhbat konteksti" bilan qaytiladi.
   Kalit: data-ent="p:<hudud>-<n>" | "r:<hudud>" | "o:<n>". Barcha ma'lumot to'qima. */
ICONS.user = '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>';
ICONS.brief = '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 13h20"/>';
ICONS.chevl2 = '<path d="m15 18-6-6 6-6"/>';

/* Samarqand viloyatidagi eng ko'p xarid qilgan tashkilotlar (AI chat · xarid javobi) */
const XARID_ORGS = [["Samarqand v. hududiy boshqarmasi", 31.4, 412], ["Samarqand v. Xo'jalik boshqarmasi", 22.8, 268], ["Samarqand v. Ta'minot bo'limi", 17.9, 391], ['Samarqand v. 1-son quyi tashkilot', 12.6, 187], ["Samarqand v. O'quv markazi", 9.3, 142], ['Samarqand v. Tibbiyot muassasasi', 8.1, 119]];

/* ---------- Shaxslar (to'qima) ---------- */
const P_SUR = ['Karimov', 'Rahimov', 'Yusupov', 'Tursunov', 'Nazarov', 'Abdullayev', 'Ergashev', 'Sobirov', 'Qodirov', 'Mirzayev', 'Xolmatov', 'Islomov'];
const P_NAME = ['Jasur', 'Sherzod', 'Dilshod', 'Bekzod', 'Rustam', 'Otabek', 'Sardor', 'Anvar', 'Farrux', 'Ulug\'bek', 'Akmal', 'Nodir'];
const P_PATR = ['Abdullayevich', 'Rustamovich', 'Karimovich', 'Erkinovich', 'Shavkatovich', 'Baxtiyorovich', 'Olimovich', 'Ilhomovich'];
const P_POS = ["Bo'lim boshlig'i", "Bosh hisobchi", "Bo'lim boshlig'i o'rinbosari", 'Katta inspektor', "Ta'minot bo'yicha mutaxassis", 'Moliya bo\'limi bosh mutaxassisi', 'Kadrlar bo\'yicha inspektor', 'Xo\'jalik mudiri'];
const P_FLAGS = [
  ['crit', "Bir vaqtda 2 tashkilotdan ish haqi", "Asosiy ish joyi va o'rindoshlik bo'yicha ish vaqti to'liq ustma-ust tushadi"],
  ['high', "Mukofot ulushi 45% dan yuqori", "Oxirgi 4 oyda mukofot va ustamalar oklad summasiga yaqinlashgan"],
  ['high', "Lavozim o'zgarmasdan oylik keskin oshgan", "Shtat jadvalida lavozim va razryad o'zgarmagan"],
  ['mid', "Ta'tildagi oyda to'liq oylik hisoblangan", "Ta'til puli va oylik bir oyda alohida hisoblangan"],
  ['mid', "Ish haqi 2 ta kartaga bo'lib o'tkazilgan", "Kadrlar hujjatlarida faqat bitta karta ko'rsatilgan"],
];
const PEOPLE = {};
function peopleOf(r) {
  if (PEOPLE[r.id]) return PEOPLE[r.id];
  const list = [];
  for (let i = 0; i < 6; i++) {
    const h = k => hr(r.id + '-' + i, k), pick = (a, k) => a[Math.floor(h(k) * a.length)];
    const base = 4.6 + h(1) * 5.2, jump = 3 + Math.floor(h(2) * 6), g = .28 + (5 - i) * .11 + h(3) * .12;
    const pay = MONTHS.map((_, m) => +(base * (1 + (m >= jump ? g : 0)) * (1 + (h(10 + m) - .5) * .08) * (m === 0 ? 1.35 : 1)).toFixed(2));
    const ot = Math.floor(h(4) * ORG_TYPES.length), by = 1968 + Math.floor(h(5) * 27);
    const org = `${shortReg(r.n)} ${ORG_TYPES[ot]}`, pos = pick(P_POS, 6);
    const conc = i < 2 || h(7) > .7;
    const fl = [P_FLAGS[i < 2 ? 0 : 1 + Math.floor(h(8) * 2)], ...(h(9) > .5 ? [P_FLAGS[3 + Math.floor(h(15) * 2)]] : [])];
    if (conc && fl[0][0] !== 'crit') fl.unshift(P_FLAGS[0]);
    const start = 2026 - 2 - Math.floor(h(16) * 6);
    const jobs = [
      { org, pos, from: `0${1 + Math.floor(h(17) * 9)}.${start}`, to: null, kind: 'Asosiy', avg: sum(pay.slice(-6)) / 6 },
      ...(conc ? [{ org: `${shortReg(r.n)} ${ORG_TYPES[(ot + 3) % ORG_TYPES.length]}`, pos: "O'rindosh mutaxassis (0.5 stavka)", from: `0${3 + Math.floor(h(18) * 6)}.2026`, to: null, kind: "O'rindoshlik", avg: +(base * .48).toFixed(2) }] : []),
      { org: `${shortReg(REGIONS[Math.floor(h(19) * REGIONS.length)].n)} ${ORG_TYPES[(ot + 1) % ORG_TYPES.length]}`, pos: pick(P_POS, 20), from: `0${1 + Math.floor(h(21) * 9)}.${start - 4}`, to: `12.${start - 1}`, kind: 'Oldingi', avg: +(base * .74).toFixed(2) },
      { org: `${shortReg(r.n)} ${ORG_TYPES[(ot + 2) % ORG_TYPES.length]}`, pos: 'Inspektor', from: `09.${start - 9}`, to: `0${2 + Math.floor(h(22) * 7)}.${start - 4}`, kind: 'Oldingi', avg: +(base * .46).toFixed(2) },
    ];
    list.push({
      key: `p:${r.id}-${i}`, reg: r, fio: `${pick(P_SUR, 11)} ${pick(P_NAME, 12)} ${pick(P_PATR, 13)}`,
      jsh: `${3 + Math.floor(h(23) * 2)}${String(10 + Math.floor(h(24) * 18)).padStart(2, '0')}${String(by).slice(2)}****${String(Math.floor(h(25) * 900) + 100)}`,
      by, org, pos, pay, jump, g: (pay.at(-1) / pay[1] - 1), jobs, flags: fl, risk: fl[0][0],
      cards: conc || h(26) > .6 ? 2 : 1,
    });
  }
  return PEOPLE[r.id] = list.sort((a, b) => b.g - a.g);
}
const regionInText = q => { const s = q.toLowerCase().replace(/[‘’ʻʼ`']/g, ''); return REGIONS.find(r => s.includes(r.n.toLowerCase().replace(/[‘’ʻʼ`']/g, '').split(' ')[0].slice(0, 6))); };

/* ---------- Kalitni obyektga aylantirish ---------- */
function entOf(key) {
  const [t, v] = String(key).split(':');
  if (t === 'r') { const r = REGIONS.find(x => x.id === v); return r && { t, r }; }
  if (t === 'o') { const o = XARID_ORGS[+v]; return o && { t, o, i: +v }; }
  if (t === 'p') { const [rid] = v.split('-'), r = REGIONS.find(x => x.id === rid); const p = r && peopleOf(r).find(x => x.key === key); return p && { t, p }; }
  return null;
}

/* ---------- Tafsilot HTML: { title, sub, av, badges, tabs: [[id, nom]], body(tab) } ---------- */
const cdSt = (l, v, cls = '') => `<div class="cd-st"><span>${l}</span><b class="${cls}">${v}</b></div>`;
const cdRow = (l, v) => `<div class="cd-row"><span>${l}</span><b>${v}</b></div>`;
function entView(E) {
  if (E.t === 'p') {
    const p = E.p, avg = sum(p.pay.slice(-6)) / 6, tot = sum(p.pay.slice(1));
    return {
      title: p.fio, sub: `${p.pos} · ${p.org}`, av: p.fio.split(' ').slice(0, 2).map(x => x[0]).join(''), icon: 'user',
      badges: `${riskBadge(p.risk)}<span class="tag">${p.jobs.filter(j => !j.to).length} ta faol ish joyi</span>`,
      tabs: [['sum', 'Umumiy'], ['jobs', 'Ish joylari'], ['pay', 'Maoshlar']],
      ask: `${p.fio} bo'yicha ish haqi hisob-kitoblarini tekshir`,
      body(tab) {
        if (tab === 'jobs') return `<div class="cd-tl">${p.jobs.map(j => `<div class="cd-job ${j.to ? '' : 'now'}"><i></i><div>
            <div class="cd-job-h"><b>${j.org}</b><span class="badge ${j.kind === "O'rindoshlik" ? 'b-warn' : j.to ? 'b-muted' : 'b-info'} nodot">${j.kind}</span></div>
            <div class="sub-t">${j.pos}</div>
            <div class="cd-job-m"><span>${ic('cal', 12)} ${j.from} – ${j.to || 'hozir'}</span><span>${ic('wallet', 12)} o'rtacha ${fmt(j.avg)} mln</span></div></div></div>`).join('')}</div>
          ${p.jobs.some(j => j.kind === "O'rindoshlik") ? `<div class="note warn">${ic('alert', 16)}<div>Asosiy ish joyi va o'rindoshlik bir vaqtda davom etmoqda. Ish vaqti tabellari solishtirilishi kerak — bu hali qonunbuzilish degani emas.</div></div>` : ''}
          <div class="src">${ic('db', 14)}<span><b>Manba:</b> Kadrlar hisoboti · Shtat va lavozimlar</span></div>`;
        if (tab === 'pay') {
          const rows = p.pay.map((v, m) => ({ m: MONTHS[m], v, ok: v * (p.flags.some(f => f[1].startsWith('Mukofot')) ? .52 : .78) })).slice(-6).reverse();
          return `<div class="ch cd-ch"></div>
            <div class="tbl-w"><table class="tbl cd-tbl"><thead><tr><th>Oy</th><th class="num">Hisobl.</th><th class="num">Oklad</th><th class="num">Ustama</th></tr></thead><tbody>
            ${rows.map(r => `<tr><td>${r.m}</td><td class="num"><b>${fmt(r.v)}</b></td><td class="num">${fmt(r.ok)}</td><td class="num">${fmt(r.v - r.ok)}</td></tr>`).join('')}</tbody></table></div>
            <div class="sub-t">mln so'm · ushlanmalardan oldin</div>
            ${cdRow("Ish haqi kartalari", `${p.cards} ta`)}${cdRow("Dekabr 2025 (yillik mukofot bilan)", fmt(p.pay[0]) + ' mln')}
            <div class="src">${ic('db', 14)}<span><b>Manba:</b> Ish haqi hisoboti · vedomostlar</span></div>`;
        }
        return `<div class="cd-sts">${cdSt("O'rtacha oylik (6 oy)", fmt(avg) + ' mln')}${cdSt("O'sish", '+' + fmt(p.g * 100) + '%', p.g > .4 ? 'down' : '')}${cdSt('Jami 2026', fmt(tot) + ' mln')}${cdSt("Ish joylari", p.jobs.length)}</div>
          <div class="cd-spark">${spark(p.pay.slice(1), 'var(--primary)')}<span class="sub-t">Yan – Noy 2026 · oylik ish haqi</span></div>
          <div class="cd-sec">${ic('user', 14)} Shaxsiy ma'lumotlar</div>
          ${cdRow('JShShIR', `<span class="mono">${p.jsh}</span>`)}${cdRow("Tug'ilgan yili", p.by)}${cdRow('Hudud', p.reg.n)}${cdRow('Joriy lavozim', p.pos)}
          <div class="cd-sec">${ic('alert', 14)} SI aniqlagan belgilar</div>
          ${p.flags.map(f => `<div class="cd-flag">${riskBadge(f[0])}<div><b>${f[1]}</b><span class="sub-t">${f[2]}</span></div></div>`).join('')}
          <div class="note info">${ic('shield', 16)}<div>Bu <b>shubhali belgi</b>, qonunbuzilish emas. Yakuniy baho mas'ul revizor tomonidan beriladi.</div></div>`;
      },
      mount(tab, root) {
        if (tab !== 'pay') return;
        chart(root.querySelector('.cd-ch'), lineChart, { height: 170, pl: 38, labels: MONTHS.map(m => m.split(' ')[0]), series: [{ name: 'Hisoblangan, mln', data: p.pay, color: 'var(--primary)', area: true }], marker: p.jump, markerLabel: "O'sish" });
      },
    };
  }
  if (E.t === 'r') {
    const r = E.r, ds = typeof districtsOf === 'function' ? districtsOf(r).sort((a, b) => b.risk - a.risk) : [];
    const ppl = peopleOf(r);
    return {
      title: r.n, sub: 'Hudud · 2026 yan–noy', av: r.s, icon: 'building',
      badges: `${riskBadge(riskLvl(r.risk))}<span class="tag">${fmt0(r.org)} ta tashkilot</span>`,
      tabs: [['sum', 'Umumiy'], ['dist', 'Tumanlar'], ['ppl', 'Xodimlar']],
      ask: `${r.n} bo'yicha ish haqi eng ko'p oshgan xodimlarni ko'rsat`,
      body(tab) {
        if (tab === 'dist') return `<div class="cd-list">${ds.slice(0, 8).map(d => `<div class="cd-li"><div><b>${d.n}</b><span class="sub-t">${d.org} tashkilot · ish haqi ${fmt(d.ih)} mlrd</span></div>${riskBadge(riskLvl(d.risk))}</div>`).join('')}</div>
          ${typeof openRegionDrill === 'function' ? `<button class="aa-btn w100" data-cd-drill="${r.id}">${ic('building', 15, 2.1)}<span>Tumanlar va tashkilotlar kesimi</span></button>` : ''}`;
        if (tab === 'ppl') return `<div class="sub-t">Ish haqi eng ko'p oshgan xodimlar — bosing, shaxs tafsiloti ochiladi</div>
          <div class="cd-list">${ppl.map(p => `<button class="cd-li click" data-ent="${p.key}"><div><b>${p.fio}</b><span class="sub-t">${p.pos}</span></div><span class="down"><b>+${fmt(p.g * 100)}%</b></span></button>`).join('')}</div>`;
        return `<div class="cd-sts">${cdSt('Ish haqi fondi', fmt(r.ih) + ' mlrd')}${cdSt("O'sish", '+' + fmt(r.g * 100) + '%', r.g > .15 ? 'down' : 'up')}${cdSt('Xaridlar', fmt(r.xr) + ' mlrd')}${cdSt('Xavf indeksi', r.risk)}</div>
          <div class="cd-spark">${spark(MONTHS.map((_, m) => r.ih / 11 * (1 + r.g * m / 11) * (1 + (hr(r.id, m) - .5) * .06)), 'var(--primary)')}<span class="sub-t">Oylik ish haqi fondi dinamikasi</span></div>
          ${cdRow("Respublikadagi o'rni", `${REGIONS.filter(x => x.ih > r.ih).length + 1} / ${REGIONS.length}`)}${cdRow('Ulushi', fmt(r.ih / sum(REGIONS.map(x => x.ih)) * 100) + '%')}${cdRow('Tumanlar', ds.length)}
          ${r.g > .15 ? `<div class="note warn">${ic('alert', 16)}<div>Ish haqi fondi o'sishi respublika o'rtachasidan yuqori. Sababini aniqlash uchun <b>Xodimlar</b> bo'limini ko'ring.</div></div>` : ''}`;
      },
    };
  }
  const o = E.o, share = o[1] / 138.7 * 100;
  const sup = ['"Baraka Savdo Servis" MChJ', '"Zarafshon Ta\'minot" MChJ', '"Registon Texno" MChJ', '"Afrosiyob Print" XK', '"Silk Supply" MChJ'];
  return {
    title: o[0], sub: 'Tashkilot · xaridlar 2026 yan–okt', av: 'T' + (E.i + 1), icon: 'building',
    badges: `${riskBadge(E.i === 0 || E.i === 2 ? 'high' : 'mid')}<span class="tag">${fmt0(o[2])} ta shartnoma</span>`,
    tabs: [['sum', 'Umumiy'], ['sup', 'Yetkazib beruvchilar']],
    ask: `${o[0]} xaridlarida narxlarni tekshir`,
    body(tab) {
      if (tab === 'sup') return `<div class="cd-list">${sup.map((s, k) => { const v = o[1] * [.31, .22, .17, .12, .08][k]; return `<div class="cd-li"><div><b>${s}</b><span class="sub-t">${Math.round(o[2] * [.28, .2, .16, .1, .07][k])} shartnoma</span></div><b>${fmt(v)} mlrd</b></div>`; }).join('')}</div>
        <div class="note warn">${ic('alert', 16)}<div>Eng yirik yetkazib beruvchi ulushi 31% — raqobat darajasi past bo'lishi mumkin.</div></div>`;
      return `<div class="cd-sts">${cdSt('Xarid hajmi', fmt(o[1]) + ' mlrd')}${cdSt('Shartnomalar', fmt0(o[2]))}${cdSt('Viloyatdagi ulushi', fmt(share) + '%')}${cdSt("O'rtacha shartnoma", fmt(o[1] * 1000 / o[2]) + ' mln')}</div>
        ${cdRow('Hudud', 'Samarqand viloyati')}${cdRow("Bir manbadan xarid", fmt(18 + hr(o[0], 1) * 22) + '%')}${cdRow('Bekor qilingan shartnomalar', Math.round(2 + hr(o[0], 2) * 9))}
        <div class="src">${ic('db', 14)}<span><b>Manba:</b> Xarid hisobotlari · UZEX hujjatlari</span></div>`;
    },
  };
}

/* ---------- Panelni ochish / yopish ---------- */
const CD = { key: null, tab: 'sum' };
function cdHTML(V, tab, inPanel) {
  return `${inPanel ? `<button class="cd-back" data-cd-back>${ic('chevl2', 15, 2.2)}<span>Suhbat konteksti</span></button>
    <div class="cd-head"><span class="cd-av">${V.av}</span><div><b>${V.title}</b><span class="sub-t">${V.sub}</span></div></div>` : ''}
    <div class="cd-badges">${V.badges}</div>
    <div class="seg cd-tabs">${V.tabs.map(t => `<button data-cdt="${t[0]}" class="${t[0] === tab ? 'on' : ''}">${t[1]}</button>`).join('')}</div>
    <div class="cd-body">${V.body(tab)}</div>
    <div class="cd-acts"><button class="aa-btn aa-main w100" data-ask="${esc(V.ask)}">${ic('sparkles', 15, 2.1)}<span>AI'dan batafsil so'rash</span></button>
      <button class="aa-btn w100" data-toast="Tafsilot PDF ko'rinishida yuklab olindi (demo)">${ic('download', 15, 2.1)}<span>Yuklab olish</span></button></div>`;
}
function openEnt(key, tab = 'sum') {
  const E = entOf(key); if (!E) return;
  const V = entView(E), card = $('#ctxCard'), det = $('#ctxDet');
  CD.key = key; CD.tab = tab;
  $$('[data-ent]').forEach(x => x.classList.toggle('ent-on', x.dataset.ent === key));
  /* O'ng panel ko'rinmasa (tor ekran yoki suzuvchi yordamchi) — yon oynada ochiladi */
  if (!card || !det || !card.offsetParent || $('#drawer.on #miniMsgs')) {
    openDrawer(`${drHead(V.title, V.sub)}<div class="dr-b cd-drawer">${cdHTML(V, tab, false)}</div>`);
    V.mount && V.mount(tab, $('#drawer'));
    return;
  }
  $('#ctxDef').hidden = true; det.hidden = false;
  card.closest('.chat-wrap').classList.add('cd-on');
  det.innerHTML = cdHTML(V, tab, true);
  card.scrollTop = 0;
  V.mount && V.mount(tab, det);
}
function closeEnt() {
  CD.key = null;
  const det = $('#ctxDet'); if (!det) return;
  det.hidden = true; det.innerHTML = ''; $('#ctxDef').hidden = false;
  det.closest('.chat-wrap').classList.remove('cd-on');
  $$('.ent-on').forEach(x => x.classList.remove('ent-on'));
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-cdt]');
  if (t && CD.key) return openEnt(CD.key, t.dataset.cdt);
  if (e.target.closest('[data-cd-back]')) return closeEnt();
  const d = e.target.closest('[data-cd-drill]');
  if (d) { const r = REGIONS.find(x => x.id === d.dataset.cdDrill); if (r) openRegionDrill(r); return; }
  const en = e.target.closest('[data-ent]');
  if (en && !e.target.closest('a[href],[data-go]')) openEnt(en.dataset.ent);
});
