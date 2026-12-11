'use strict';
/* =====================================================================
   Qo'shimcha ekranlar (TZ bo'yicha yetishmagan qismlar):
   2.2 Ma'lumotlar sifati · 4.2 Tuman drill-down · 4.3 Tashkilotlar taqqoslash
   5.2 Operatsiyani qonunga tekshirish · 6.3–6.12 Yo'nalishlar bo'yicha reviziya
   6.4 Affillanganlik grafi · 6.8 Qarzlar yoshi · 6.13 Revizor tasdiqlash navbati
   8 Audit jurnali · 9 E-Moliya menyulari qamrovi matritsasi · 12 Boshqaruv tavsiyalari
   ===================================================================== */
ICONS.thumbup = '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>';
ICONS.thumbdown = '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>';
ICONS.compare = '<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.17-2.83L3 3"/><path d="m15 9 6-6"/>';
ICONS.dbcheck = '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 12.7 2.7"/><path d="M3 12a9 3 0 0 0 18 0V5"/><path d="m16 19 2 2 4-4"/>';
ICONS.bulb = '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>';
ICONS.layers = '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>';
ICONS.hourglass = '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>';
ICONS.gavel = '<path d="m14.5 12.5-8 8a2.12 2.12 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>';
ICONS.history = '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>';
ICONS.grid = '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>';

/* Barqaror (deterministik) psevdo-tasodif — matndan son */
const hr = (s, k = 0) => { let h = 2166136261 ^ k; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; };

/* Ichki sahifalar (menyu → sahifalar) */
const SUBPAGES = {
  tasks: [['tasks', "Ko'rsatkichlar", 'pie'], ['tasks/list', 'Nazorat kartochkalari', 'listcheck']],
  staff: [['staff', 'Faoliyat tahlili', 'users'], ['staff/log', 'Audit jurnali', 'history']],
  settings: [['settings/system', 'Tizim holati', 'sliders'], ['settings/coverage', 'E-Moliya menyulari qamrovi (TZ 9)', 'grid']],
};
NAV.forEach(n => { if (SUBPAGES[n.id]) n.pages = SUBPAGES[n.id]; });

/* ===================== 4.2 Hudud → tuman → tashkilot ===================== */
const DISTRICTS = {
  qqr: "Nukus sh.,Amudaryo,Beruniy,Chimboy,Ellikqal'a,Kegeyli,Qo'ng'irot,Mo'ynoq,To'rtko'l,Xo'jayli",
  xor: "Urganch sh.,Bog'ot,Gurlan,Xonqa,Hazorasp,Xiva,Qo'shko'pir,Shovot,Yangiariq,Yangibozor",
  nav: "Navoiy sh.,Zarafshon sh.,Karmana,Konimex,Qiziltepa,Navbahor,Nurota,Tomdi,Uchquduq,Xatirchi",
  bux: "Buxoro sh.,Kogon,G'ijduvon,Jondor,Olot,Peshku,Qorako'l,Romitan,Shofirkon,Vobkent",
  sam: "Samarqand sh.,Bulung'ur,Ishtixon,Jomboy,Kattaqo'rg'on,Narpay,Oqdaryo,Pastdarg'om,Payariq,Urgut",
  jiz: "Jizzax sh.,Arnasoy,Baxmal,Do'stlik,G'allaorol,Zomin,Zarbdor,Forish,Paxtakor,Mirzacho'l",
  qas: "Qarshi sh.,Shahrisabz,Kitob,G'uzor,Dehqonobod,Kasbi,Koson,Muborak,Nishon,Yakkabog'",
  sur: "Termiz sh.,Denov,Sherobod,Sho'rchi,Jarqo'rg'on,Qumqo'rg'on,Boysun,Sariosiyo,Uzun,Angor",
  sir: "Guliston sh.,Boyovut,Mirzaobod,Oqoltin,Sardoba,Sayxunobod,Sirdaryo,Xovos,Yangiyer sh.,Shirin sh.",
  tsh: "Bektemir,Chilonzor,Mirobod,Mirzo Ulug'bek,Olmazor,Sergeli,Shayxontohur,Uchtepa,Yakkasaroy,Yashnobod,Yunusobod,Yangihayot",
  tsv: "Bekobod,Bo'stonliq,Chinoz,Qibray,Ohangaron,Oqqo'rg'on,Parkent,Piskent,Quyichirchiq,Yangiyo'l,Zangiota,O'rtachirchiq",
  nam: "Namangan sh.,Chortoq,Chust,Kosonsoy,Mingbuloq,Norin,Pop,To'raqo'rg'on,Uchqo'rg'on,Yangiqo'rg'on",
  far: "Farg'ona sh.,Qo'qon sh.,Marg'ilon sh.,Beshariq,Bog'dod,Buvayda,Dang'ara,Oltiariq,Quva,Rishton",
  and: "Andijon sh.,Asaka,Baliqchi,Bo'z,Buloqboshi,Izboskan,Jalaquduq,Marhamat,Paxtaobod,Xo'jaobod",
};
function districtsOf(r) {
  const names = DISTRICTS[r.id].split(','); const w = names.map(n => .45 + hr(n, 1) * (n.includes('sh.') ? 1.6 : 1)); const tw = sum(w);
  return names.map((n, i) => ({ n, org: Math.max(8, Math.round(r.org * w[i] / tw)), ih: r.ih * w[i] / tw, xr: r.xr * w[i] / tw, issues: Math.round(r.issues * w[i] / tw * (.7 + hr(n, 2) * .7)), risk: Math.min(96, Math.round(r.risk + (hr(n, 3) - .45) * 34)) }));
}
function openRegionDrill(r, d) {
  const crumbs = `<div class="crumbs"><a data-close>Respublika</a>${ic('chevr', 12)}${d ? `<a id="drBack">${r.n}</a>${ic('chevr', 12)}<b>${d.n}</b>` : `<b>${r.n}</b>`}</div>`;
  if (!d) {
    const ds = districtsOf(r).sort((a, b) => b.risk - a.risk);
    openDrawer(`${drHead(r.n + ' — tumanlar kesimi', 'Hudud → tuman → tashkilot', `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${riskBadge(riskLvl(r.risk))}<span class="tag">${ds.length} ta tuman/shahar</span><span class="tag">${fmt0(r.org)} ta tashkilot</span></div>`)}
      <div class="dr-b">${crumbs}
      <div class="tbl-w"><table class="tbl"><thead><tr><th>Tuman / shahar</th><th class="num">Tashkilot</th><th class="num">Ish haqi, mlrd</th><th class="num">Xarid, mlrd</th><th class="num">Kamchilik</th><th>Xavf</th></tr></thead><tbody>
      ${ds.map((x, i) => `<tr class="click" data-dist="${i}"><td class="t-main">${x.n}</td><td class="num">${x.org}</td><td class="num">${fmt(x.ih)}</td><td class="num">${fmt(x.xr)}</td><td class="num">${x.issues}</td><td>${riskBadge(riskLvl(x.risk))}</td></tr>`).join('')}
      </tbody></table></div><div class="note info">${ic('info', 16)}<div>Tuman qatorini bosing — shu tumandagi tashkilotlar ochiladi.</div></div></div>`);
    $$('#drawer [data-dist]').forEach(tr => tr.onclick = () => openRegionDrill(r, ds[+tr.dataset.dist]));
  } else {
    const w = ORG_TYPES.map(o => .4 + hr(d.n + o)); const tw = sum(w);
    openDrawer(`${drHead(d.n + ' — tashkilotlar', r.n, `<div style="margin-top:8px;display:flex;gap:6px">${riskBadge(riskLvl(d.risk))}<span class="tag">${d.org} ta tashkilot</span></div>`)}
      <div class="dr-b">${crumbs}
      <div class="tbl-w"><table class="tbl"><thead><tr><th>Tashkilot</th><th class="num">Ish haqi, mln</th><th class="num">Xarid, mln</th><th class="num">Kamchilik</th><th>Xavf</th></tr></thead><tbody>
      ${ORG_TYPES.map((o, i) => { const rk = Math.min(95, Math.round(d.risk - 14 + (hr(o + d.n, 4) - .5) * 44)); return `<tr><td><div class="t-main">${d.n} ${o}</div><div class="t-sub">${fmt0(18 + hr(o, 5) * 380)} xodim · STIR 20${Math.round(1e6 + hr(o + d.n, 6) * 8e6)}</div></td><td class="num">${fmt(d.ih * 1000 * w[i] / tw)}</td><td class="num">${fmt(d.xr * 1000 * w[i] / tw)}</td><td class="num">${Math.round(d.issues * w[i] / tw)}</td><td>${riskBadge(riskLvl(rk))}</td></tr>`; }).join('')}
      </tbody></table></div><div class="sub-t">Ro'yxatda xavf bo'yicha eng muhim 7 ta tashkilot. To'liq ro'yxat: ${d.org} ta.</div></div>
      <div class="dr-f"><button class="btn" id="drBack2">${ic('chevl', 15)} Tumanlarga qaytish</button><button class="btn btn-p" data-newaudit>${ic('play', 15)} Tumanda reviziya</button></div>`);
    $('#drBack').onclick = () => openRegionDrill(r); $('#drBack2').onclick = () => openRegionDrill(r);
  }
}

/* ===================== 8. Audit jurnali ===================== */
const LOG_U = [['Rahimova D.', 'Buxgalter'], ['Yusupov B.', 'Xarid mutaxassisi'], ['Ergasheva N.', 'Moliya bo\'limi'], ['Tursunov S.', 'Kadrlar'], ['Qodirova M.', 'Bosh buxgalter'], ['Nazarov O.', 'Buxgalter'], ['Aliyev J.', 'Xarid mutaxassisi'], ['E-moliyaviy monitoring', 'SI xizmati']];
const LOG_A = [['Yaratdi', 'b-info'], ["O'zgartirdi", 'b-mid'], ['Tasdiqladi', 'b-low'], ['Bekor qildi', 'b-high'], ['Kirish', 'b-muted'], ["O'chirishga urinish", 'b-crit'], ['Eksport', 'b-purple'], ["SI so'rovi", 'b-cyan']];
const LOG = (() => {
  const out = []; let t = new Date(2026, 10, 27, 17, 2).getTime();
  for (let i = 0; i < 46; i++) {
    t -= (3 + Math.floor(hr('t' + i) * 40)) * 60000 * (i === 17 || i === 31 ? 18 : 1);
    const ai = i % 11 === 4 ? 5 : Math.floor(hr('a' + i) * 8) % 8; let ui = Math.floor(hr('u' + i) * 7); if (ai === 7) ui = 7;
    const d = new Date(t), doc = ['IH-11/2026-', 'XR-2026/', 'SH-2026/', 'MO-', 'TP-2026-', 'HF-00'][i % 6] + (100 + Math.floor(hr('d' + i) * 900));
    const flags = []; if (ai === 2 && i % 4 === 0) flags.push('SoD'); if (d.getHours() >= 22 || d.getHours() < 6) flags.push('Tunda'); if (ai === 1 && i % 3 === 0) flags.push('Tasdiqdan keyin'); if (ai === 5) flags.push('Vakolatdan tashqari');
    out.push({ i, d, u: LOG_U[ui], a: LOG_A[ai], doc: ai === 4 ? '—' : doc, ip: '10.12.' + (10 + (i % 40)) + '.' + (20 + Math.floor(hr('ip' + i) * 200)), flags, from: ai === 1 ? fmt0(8e6 + hr('f' + i) * 2e7) : '', to: ai === 1 ? fmt0(1e7 + hr('g' + i) * 2.4e7) : '', hash: (hr('h' + i).toString(16).slice(2, 8) + hr('k' + i).toString(16).slice(2, 8)).padEnd(12, 'a') });
  }
  return out;
})();
PAGES['staff/log'] = {
  sections: [['lg-kpi', "Ko'rsatkichlar"], ['lg-tbl', 'Jurnal yozuvlari']],
  f: 'all', q: '',
  render() {
    return `${pageHead('history', 'Audit jurnali', "Kim, qachon, qaysi hujjatni yaratgan, o'zgartirgan, tasdiqlagan yoki bekor qilgan · jurnal o'zgartirib bo'lmaydi (TZ 8, 13.4)", `<button class="btn" data-toast="Xesh zanjiri qayta tekshirildi: 18 214 532 yozuv, buzilish yo'q">${ic('shield', 15)} Yaxlitlikni tekshirish</button><button class="btn btn-p" data-toast="Jurnal ko'chirmasi tayyorlandi (demo)">${ic('download', 16)} Eksport</button>`)}
    <div class="grid g-4" id="lg-kpi">${[['Bugungi yozuvlar', '48 216', 'primary'], ['Xavfli belgilar', '63', 'danger'], ['Zanjir yaxlitligi', '100%', 'success'], ["SI so'rovlari (qayd etilgan)", '1 942', 'cyan']].map(s => `<div class="card" style="padding:14px 16px;border-left:3px solid var(--${s[2]})"><div class="sub-t" style="font-weight:600">${s[0]}</div><div class="kpi-v" style="margin-top:4px">${s[1]}</div></div>`).join('')}</div>
    ${card('lg-tbl', 'Jurnal yozuvlari', `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px"><div class="search-in" style="flex:1;min-width:220px">${ic('search', 15)}<input id="logQ" placeholder="Foydalanuvchi, hujjat raqami yoki IP bo'yicha qidirish" value="${esc(this.q)}"></div>
      <div class="filter-chips" id="logF">${[['all', 'Barchasi'], ['chg', "O'zgartirishlar"], ['apr', 'Tasdiqlashlar'], ['can', 'Bekor qilish'], ['flag', 'Xavfli belgilar'], ['ai', "SI so'rovlari"]].map(([k, t]) => `<button class="fchip ${k === this.f ? 'on' : ''}" data-f="${k}">${t}</button>`).join('')}</div></div>
      <div class="tbl-w" id="logTbl"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;flex-wrap:wrap;gap:8px"><span class="sub-t" id="logCnt"></span><div class="acts"><button class="btn btn-sm" data-toast="Oldingi sahifa">${ic('chevl', 13)}</button><button class="btn btn-sm btn-p">1</button><button class="btn btn-sm" data-toast="2-sahifa (demo)">2</button><button class="btn btn-sm" data-toast="3-sahifa (demo)">3</button><span class="sub-t">… 379 543</span><button class="btn btn-sm" data-toast="Keyingi sahifa (demo)">${ic('chevr', 13)}</button></div></div>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  mount() {
    this.draw();
    $('#logF').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; this.f = b.dataset.f; $$('#logF .fchip').forEach(x => x.classList.toggle('on', x === b)); this.draw(); };
    $('#logQ').oninput = e => { this.q = e.target.value; this.draw(); };
  },
  draw() {
    const fm = { all: () => true, chg: l => l.a[0] === "O'zgartirdi", apr: l => l.a[0] === 'Tasdiqladi', can: l => l.a[0] === 'Bekor qildi', flag: l => l.flags.length, ai: l => l.a[0] === "SI so'rovi" }[this.f];
    const q = this.q.toLowerCase();
    const rows = LOG.filter(l => fm(l) && (!q || (l.u[0] + l.doc + l.ip + l.a[0]).toLowerCase().includes(q)));
    const ts = d => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    $('#logTbl').innerHTML = `<table class="tbl"><thead><tr><th>Vaqt</th><th>Foydalanuvchi</th><th>Harakat</th><th>Obyekt</th><th>O'zgarish</th><th>IP</th><th>Belgilar</th></tr></thead><tbody>${rows.map(l => `<tr class="click ${l.flags.length ? 'flag-row' : ''}" data-log="${l.i}"><td class="mono">${ts(l.d)}</td><td><div class="t-main">${l.u[0]}</div><div class="t-sub">${l.u[1]}</div></td><td><span class="badge ${l.a[1]} nodot">${l.a[0]}</span></td><td class="mono">${l.doc}</td><td class="sub-t" style="white-space:nowrap">${l.from ? `${l.from} → <b style="color:var(--text)">${l.to}</b>` : '—'}</td><td class="mono sub-t">${l.ip}</td><td>${l.flags.map(f => `<span class="badge b-crit nodot">${f}</span>`).join(' ') || '<span class="sub-t">—</span>'}</td></tr>`).join('') || `<tr><td colspan="7" class="sub-t" style="text-align:center;padding:24px">Mos yozuv topilmadi</td></tr>`}</tbody></table>`;
    $('#logCnt').textContent = `Ko'rsatilgan: ${rows.length} · jami 18 214 532 yozuv`;
    $$('#logTbl [data-log]').forEach(tr => tr.onclick = () => {
      const l = LOG[+tr.dataset.log];
      openDrawer(`${drHead(l.a[0] + ': ' + l.doc, 'Audit jurnali · ' + ts(l.d), `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="badge ${l.a[1]} nodot">${l.a[0]}</span>${l.flags.map(f => `<span class="badge b-crit nodot">${f}</span>`).join('')}</div>`)}<div class="dr-b">
        ${[['Foydalanuvchi', `${l.u[0]} · ${l.u[1]}`], ['Obyekt', `<span class="mono">${l.doc}</span>`], ['Vaqt', ts(l.d) + '.2026'], ['IP / qurilma', `<span class="mono">${l.ip}</span> · Windows, Chrome`], ['Sessiya', '<span class="mono">s-' + l.hash.slice(0, 8) + '</span>']].map(x => `<div class="fld"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}
        ${l.from ? `<div><div class="sec-t" style="margin-bottom:6px">O'zgarish (summa, so'm)</div><div class="diff"><div class="old"><small class="sub-t">Oldingi qiymat</small><br><b>${l.from}</b></div><div class="new"><small class="sub-t">Yangi qiymat</small><br><b>${l.to}</b></div></div></div>` : ''}
        ${l.flags.includes('SoD') ? `<div class="note danger">${ic('alert', 16)}<div>Hujjatni yaratgan va tasdiqlagan foydalanuvchi bir xil — vazifalar taqsimoti buzilgan.</div></div>` : ''}
        ${l.flags.includes('Vakolatdan tashqari') ? `<div class="note danger">${ic('lock', 16)}<div>Yozuvni o'chirishga urinish rad etildi: foydalanuvchida bu huquq yo'q.</div></div>` : ''}
        <div><div class="sec-t" style="margin-bottom:6px">${ic('shield', 14)} Yozuv yaxlitligi</div><div class="fld"><span>Yozuv xeshi</span><b class="mono">sha256:${l.hash}…${l.hash.slice(2, 6)}</b></div><div class="fld"><span>Oldingi yozuv xeshi</span><b class="mono">sha256:${(LOG[l.i + 1] || l).hash}…</b></div><div class="note ok">${ic('checkc', 16)}<div>Zanjir buzilmagan: yozuv keyin o'zgartirilmagan.</div></div></div></div>
        <div class="dr-f"><button class="btn" data-toast="Shu foydalanuvchi bo'yicha filtr qo'llandi (demo)">${ic('filter', 15)} Foydalanuvchi harakatlari</button><button class="btn btn-p" data-toast="Holat reviziyaga yuborildi (demo)">${ic('clip', 15)} Reviziyaga</button></div>`);
    });
  },
};

/* ===================== 9. E-Moliya menyulari qamrovi matritsasi ===================== */
const MENU = {
  "Ma'lumotlar": ['Tashkilotlar', 'Xodimlar', 'Rekvizitlar'],
  'Hujjat': ["To'lov hujjatlari", 'Tarif stavkalari hisoboti', 'Kassa hisoboti', 'Asosiy vositalar hisoboti', 'TMZ hisoboti', 'Bajarilgan ishlar dalolatnomalari', 'Davr boshi qoldiqlari', 'Ish haqi hisoboti', 'Kadrlar hisoboti', 'Pensiya', "Boshqa to'lovlar", "Jamg'arma va boshqa hisob-kitoblar"],
  'Hisobotlar': ['Hisobotlar', 'Asosiy vositalar hisobi', 'TMZ hisobi', 'Memorial orderlar', 'Xarajat moddalari aylanma qaydnomalari', 'Debitor va kreditorlar', 'Xaridlar hisobi', "Ta'lim va boshqa sohalar", 'Ish haqi hisobi', 'Shartnomalar hisobi', 'Reestrlar va jurnallar', 'Kitoblar', 'Pensiya hisobi', 'Tartibga solingan hisobotlar'],
  'E-Hisobotlar': ['Smeta ijrosi hisobotlari', "Budjetdan tashqari mablag'lar", 'Debitorlik va kreditorlik', 'Moliyaviy natijalar', 'Moliyaviy aktivlar harakati', 'Balans', 'Tarmoq, shtat va kontingent', "Budjet so'rovi", 'JShDS va ijtimoiy soliq'],
  'Boshqaruv': ['Tahlil va hisobotlar', 'Tashkilotlar', 'Shtat va lavozimlar', 'Hisoblar turlari', 'Ish haqi hisob-kitoblari', 'Hisob raqamlar va bank', 'Foydalanuvchilar va rollar', 'Tizim sozlamalari', 'Jurnallar va nazorat', 'Markaziy bank nazorati', 'Integratsiyalar'],
  "Bank – G'azna mijoz": ["G'azna smetalari", 'Chek', 'Hisob raqamlar ko\'chirmasi', "Bank to'lovlari", 'Depozit', 'Markaziy bank kunlari', 'Hisobvaraq bo\'yicha guruhlash', 'Shaxsiy hisobvaraqlar qoldig\'i', "Shartnomalar va ro'yxatga olish", 'Smeta ijrosi (g\'azna)'],
  'Xarid hisobotlari': ['Davlat xaridlari hisobotlari', 'UZEX hujjatlari', 'UZEX tashkilotlar', 'Buyurtmachilar kesimi', 'Yetkazib beruvchilar kesimi', 'TOP-20 logistiklar', "TOP-20 iste'molchilar", 'TOP-20 yetkazib beruvchilar', 'Xaridlar tendensiyalari'],
};
const REQS = ['Izlash', 'Solishtirish', 'Qonun', 'Reviziya savollari', 'Kamchilik', 'Hisobot', 'Kuzatuv'];
const covSt = (m, j) => { const x = hr(m, j + 100); return x < .07 ? 'no' : x < .22 ? 'part' : 'ok'; };
PAGES['settings/coverage'] = {
  sections: [['cv-kpi', 'Umumiy qamrov'], ['cv-m', 'Matritsa']],
  gaps: false,
  render() {
    const all = Object.values(MENU).flat(), cells = all.flatMap(m => REQS.map((_, j) => covSt(m, j)));
    const pct = s => fmt(cells.filter(c => c === s).length / cells.length * 100);
    return `${pageHead('grid', 'E-Moliya menyulari qamrovi matritsasi', "TZ 9: E-Moliya'dagi har bir menyu uchun 7 ta talab — birorta menyu SI nazoratidan chetda qolmasligi kerak", `<div class="seg" id="cvSeg"><button data-g="0" class="${this.gaps ? '' : 'on'}">Barchasi</button><button data-g="1" class="${this.gaps ? 'on' : ''}">Faqat bo'shliqlar</button></div><button class="btn btn-p" data-toast="Qamrov matritsasi Excel ko'rinishida tayyorlandi (demo)">${ic('download', 16)} Eksport</button>`)}
    <div class="grid g-4" id="cv-kpi">${[['Menyular', all.length + ' ta', 'primary', Object.keys(MENU).length + ' ta bo\'lim'], ['Tayyor', pct('ok') + '%', 'success', 'talab to\'liq bajarilgan'], ['Qisman', pct('part') + '%', 'warning', 'ishlab chiqilmoqda'], ['Rejalashtirilgan', pct('no') + '%', 'danger', "hali qamrab olinmagan"]].map(s => `<div class="card" style="padding:14px 16px;border-left:3px solid var(--${s[2]})"><div class="sub-t" style="font-weight:600">${s[0]}</div><div class="kpi-v" style="margin-top:4px">${s[1]}</div><div class="sub-t">${s[3]}</div></div>`).join('')}</div>
    ${card('cv-m', 'Matritsa <small>menyu × talab</small>', `<div class="tbl-w" id="cvTbl"></div><div class="legend" style="margin-top:12px"><span><span class="cv ok">${ic('check', 13, 2.6)}</span>Tayyor</span><span><span class="cv part">${ic('clock', 13, 2.4)}</span>Qisman</span><span><span class="cv no">${ic('x', 13, 2.6)}</span>Rejalashtirilgan</span></div>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  mount() {
    this.draw();
    $('#cvSeg').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; this.gaps = b.dataset.g === '1'; $$('#cvSeg button').forEach(x => x.classList.toggle('on', x === b)); this.draw(); };
  },
  draw() {
    const icn = { ok: ['check', 2.6], part: ['clock', 2.4], no: ['x', 2.6] }, tl = { ok: 'Tayyor', part: 'Qisman', no: 'Rejalashtirilgan' };
    let h = `<table class="tbl cov"><thead><tr><th>Menyu</th>${REQS.map(r => `<th style="text-align:center">${r}</th>`).join('')}<th class="num">Qamrov</th></tr></thead><tbody>`;
    Object.entries(MENU).forEach(([g, items]) => {
      const rows = items.filter(m => !this.gaps || REQS.some((_, j) => covSt(m, j) !== 'ok'));
      if (!rows.length) return;
      const gc = items.flatMap(m => REQS.map((_, j) => covSt(m, j))); const gp = gc.filter(c => c === 'ok').length / gc.length * 100;
      h += `<tr class="grp"><td colspan="${REQS.length + 1}">${g} <span class="sub-t" style="font-weight:500">· ${items.length} ta menyu</span></td><td class="num">${fmt(gp, 0)}%</td></tr>`;
      rows.forEach(m => { const st = REQS.map((_, j) => covSt(m, j)); const p = st.filter(s => s === 'ok').length / REQS.length * 100; h += `<tr><td class="t-main" style="padding-left:20px">${m}</td>${st.map((s, j) => `<td style="text-align:center"><span class="cv ${s}" title="${m} · ${REQS[j]}: ${tl[s]}">${ic(icn[s][0], 13, icn[s][1])}</span></td>`).join('')}<td class="num"><b class="${p === 100 ? 'up' : p < 70 ? 'down' : ''}">${fmt(p, 0)}%</b></td></tr>`; });
    });
    $('#cvTbl').innerHTML = h + '</tbody></table>';
  },
};

/* ===================== 5.2 Operatsiyani qonunga tekshirish (Qonunchilik sahifasiga) ===================== */
const LEGAL_CHECK = {
  ih: ["Ish haqi hisoblash · IH-06/2026-118 · 3-son QT, Toshkent v.", [["Xodim tegishli lavozimda ishlayaptimi?", 'ok', 'Kadrlar buyrug\'i № 14-k'], ['Shtat jadvali mavjud va tasdiqlanganmi?', 'ok', '05.01.2026'], ['Ish haqi stavkasi to\'g\'rimi?', 'ok', 'Tarif setkasi, 12-razryad'], ['Ustama va qo\'shimcha to\'lovlar uchun asos bormi?', 'bad', "2 ta ustama bo'yicha buyruq yo'q"], ['Mukofotlash tartibiga rioya qilinganmi?', 'bad', 'Mukofot buyrug\'i topilmadi'], ['Ishlangan vaqt va hisob mosmi?', 'warn', '3 kunlik tafovut (tabel)'], ["Soliq va ushlanmalar to'g'rimi?", 'ok', 'JShDS 12%'], ['Summalar tegishli hisobvaraqlarda aks etganmi?', 'ok', 'Memorial order 5'], ["To'lov tegishli tartibda amalga oshirilganmi?", 'bad', "Takroriy to'lov topshiriqnomasi"]]],
  xr: ['Davlat xaridi · UZEX-26-118842 · 1-son QT, Toshkent v.', [['Xarid usuli', 'ok', 'Tanlov — summa chegarasiga mos'], ['Rejalashtirish', 'ok', 'Xarid rejasida bor'], ["E'lon qilish", 'ok', '10 kun muddat bilan'], ["Takliflarni ko'rib chiqish", 'warn', 'Takliflar farqi 1.4% — kelishilganlik alomati'], ["G'olibni aniqlash", 'warn', 'Affillanganlik tekshirilmoqda'], ['Shartnoma tuzish', 'ok', '5 ish kuni ichida'], ['Tovarni qabul qilish', 'ok', 'Dalolatnoma bor'], ["To'lovni amalga oshirish", 'ok', "G'azna orqali, to'g'ri modda"]]],
};
const _legalRender = PAGES.legal.render, _legalMount = PAGES.legal.mount;
PAGES.legal.lc = 'ih';
PAGES.legal.render = function () {
  return _legalRender.call(this) + card('l-check', "Operatsiyani qonunchilikka tekshirish <small>TZ 5.2 · operatsiya sanasidagi tahrir bo'yicha</small>", `<div id="lcBody"></div>`, `<div class="seg" id="lcSeg"><button data-k="ih" class="on">Ish haqi</button><button data-k="xr">Davlat xaridi</button></div>`).replace('class="card "', 'class="card" style="margin-top:14px"');
};
PAGES.legal.mount = function () {
  _legalMount.call(this);
  const draw = () => {
    const c = LEGAL_CHECK[this.lc], m = { ok: ['checkc', 'ok-c', 'Muvofiq'], bad: ['xc', 'bad-c', 'Nomuvofiq'], warn: ['alert', 'warn-c', 'Tekshirilmoqda'] };
    const bad = c[1].filter(x => x[1] === 'bad').length;
    $('#lcBody').innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px"><b>${c[0]}</b><span style="display:flex;gap:6px"><span class="badge b-low">${c[1].filter(x => x[1] === 'ok').length} muvofiq</span><span class="badge b-crit">${bad} nomuvofiq</span><span class="badge b-mid">${c[1].filter(x => x[1] === 'warn').length} tekshirilmoqda</span></span></div>
      <div class="grid g-11" style="margin-top:0">${[c[1].slice(0, Math.ceil(c[1].length / 2)), c[1].slice(Math.ceil(c[1].length / 2))].map(col => `<div>${col.map(x => `<div class="qa-step"><span class="${m[x[1]][1]}">${ic(m[x[1]][0], 16)}</span><span><b style="font-weight:600">${x[0]}</b><br><span class="sub-t">${x[2]}</span></span><span class="res ${m[x[1]][1]}">${m[x[1]][2]}</span></div>`).join('')}</div>`).join('')}</div>
      ${bad ? `<div class="note warn" style="margin-top:10px">${ic('scale', 16)}<div>Nomuvofiqliklar ${this.lc === 'ih' ? "Mehnatga haq to'lash tartibi" : "Davlat xaridlari to'g'risidagi Qonun"} (01.03.2026 tahriri) bo'yicha baholandi. Yakuniy huquqiy xulosani yurist beradi.</div></div>` : ''}`;
  };
  draw();
  $('#lcSeg').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; this.lc = b.dataset.k; $$('#lcSeg button').forEach(x => x.classList.toggle('on', x === b)); draw(); };
};

/* ===================== AI Chat: budjet, qarzdorlik, pensiya savollari (3.1) ===================== */
const _answerBase = answer;
answer = function (q) {
  const s = q.toLowerCase().replace(/[‘’ʻʼ`']/g, '');
  const mk = (steps, blocks, ctx) => { const A = { lang: detectLang(q), intent: 'x', steps, blocks }; if (ctx) CHAT.ctx = ctx; CHAT.last = 'x'; return A; };
  if (/budjet|smeta|limit|ozlashtir|бюджет|смет/.test(s)) {
    return mk(["Savol mazmuni: smeta ijrosi va limitlar", 'Parametrlar: Respublika · 2026 yan–noy · budjet va budjetdan tashqari', "Smeta ijrosi moduliga so'rov (E-Hisobotlar › Xarajatlar smetasining ijrosi)", 'Limit qoldiqlari va o\'zlashtirish sur\'ati hisoblandi'], [
      { t: 'text', h: "Respublika bo'yicha yillik smeta <b>9 670.0 mlrd so'm</b>. 27.11.2026 holatiga <b>7 905.1 mlrd</b> (81.7%) o'zlashtirilgan, <b>1 764.9 mlrd</b> qolgan." },
      { t: 'kpis', items: [['Budjet ijrosi', '81.6', '%'], ['Budjetdan tashqari', '82.4', '%'], ['Qoldiq', '1 764.9', 'mlrd'], ['Limit tugash arafasida', '37', 'tashkilot']] },
      { t: 'table', head: ['Xarajat moddasi', 'Reja', 'Ijro', 'Ijro %'], num: [1, 2, 3], rows: [['Tovar-moddiy zaxiralar', '1 120.0', '1 164.8', '<b class="down">104.0%</b>'], ['Kommunal xizmatlar', '412.0', '371.2', '<b>90.1%</b>'], ['Asosiy vositalar', '980.0', '412.6', '<b style="color:var(--warning)">42.1%</b>'], ["Joriy ta'mirlash", '640.0', '301.7', '<b style="color:var(--warning)">47.1%</b>']] },
      src('01.01.2026 – 27.11.2026', 'E-Hisobotlar › Smeta ijrosi', "kassa xarajati; budjet va budjetdan tashqari alohida"), { t: 'acts' }],
      { "Ko'rsatkich": 'Smeta ijrosi', 'Hudud': 'Respublika', 'Davr': '2026 yan–noy', 'Manba': 'Budjet + budjetdan tashqari', 'Modul': 'E-Hisobotlar' });
  }
  if (/qarz|debitor|kreditor|долг|задолж|debt/.test(s)) {
    return mk(['Savol mazmuni: debitorlik va kreditorlik qarzlari', 'Parametrlar: Respublika · 27.11.2026 holatiga', "Debitor va kreditorlar hisob-kitoblari moduliga so'rov", 'Qarzlar yoshi bo\'yicha guruhlandi (30/60/90+ kun)'], [
      { t: 'text', h: "27.11.2026 holatiga debitorlik qarzi <b>312.4 mlrd</b>, kreditorlik qarzi <b>487.9 mlrd so'm</b>. Muddati 90 kundan oshgan debitorlik — <b>63.7 mlrd</b> (20.4%)." },
      { t: 'chart', kind: 'bar', h: 200, legend: AGE_L.map(a => ({ n: a[0], c: a[1] })), cfg: { labels: ['Debitorlik', 'Kreditorlik'], series: AGE_L.map((a, i) => ({ name: a[0], data: [AGE.deb[i], AGE.kre[i]], color: a[1] })) } },
      { t: 'note', tone: 'warn', icon: 'alert', h: "Qoraqalpog'iston R. va Farg'ona viloyatida 90+ kunlik qarz ulushi respublika o'rtachasidan 1.5 baravar yuqori." },
      src('27.11.2026 holatiga', 'Hisobotlar › Debitor va kreditorlar', 'shartnoma bo\'yicha muddat; qisman to\'lovlar hisobga olingan'), { t: 'acts', goAudit: false }],
      { "Ko'rsatkich": 'Debitorlik / kreditorlik', 'Hudud': 'Respublika', 'Davr': '27.11.2026 holatiga', 'Manba': 'Barcha manbalar', 'Modul': 'Debitor va kreditorlar' });
  }
  if (/pensiya|nafaqa|пенси|пособ|pension/.test(s)) {
    return mk(['Savol mazmuni: pensiya va nafaqa to\'lovlari', 'Parametrlar: Respublika · 2026 yan–noy', "Pensiya moduliga so'rov (shaxsiy ma'lumotlar vakolat doirasida)", "Hisoblangan va to'langan summalar solishtirildi"], [
      { t: 'text', h: "2026-yil yanvar–noyabr oylarida pensiya va nafaqalar bo'yicha <b>1 126.4 mlrd so'm</b> hisoblangan, <b>1 119.8 mlrd</b> to'langan. Tafovut <b>6.6 mlrd</b> (0.6%)." },
      { t: 'kpis', items: [['Oluvchilar', '41 286', 'nafar'], ["Hisoblangan", '1 126.4', 'mlrd'], ["To'langan", '1 119.8', 'mlrd'], ['Ehtimoliy ortiqcha to\'lov', '38', 'holat']] },
      { t: 'note', tone: 'info', icon: 'lock', h: "Shaxsiy ma'lumotlar faqat sizning vakolatingiz doirasida ko'rsatiladi. Ismlar umumlashtirilgan." },
      src('2026 yan–noy', 'Hujjat › Pensiya · Hisobotlar › Pensiya', "hisoblangan summa; to'xtatilgan to'lovlar chiqarilgan"), { t: 'acts' }],
      { "Ko'rsatkich": 'Pensiya va nafaqalar', 'Hudud': 'Respublika', 'Davr': '2026 yan–noy', 'Manba': 'Barcha manbalar', 'Modul': 'Pensiya' });
  }
  return _answerBase(q);
};

/* ===================== Ishga tushirish ===================== */
/* Ishga tushirish — auth.js oxirida */
