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
  analytics: [['analytics', 'Umumiy tahlil', 'bar'], ['analytics/compare', 'Tashkilotlar taqqoslash', 'compare'], ['analytics/quality', "Ma'lumotlar sifati", 'dbcheck'], ['analytics/advice', 'Boshqaruv tavsiyalari', 'bulb']],
  audit: [['audit', 'Faol reviziyalar', 'clip'], ['audit/areas', "Yo'nalishlar bo'yicha", 'layers'], ['audit/affil', 'Affillanganlik', 'share'], ['audit/aging', 'Qarzlar yoshi', 'hourglass'], ['audit/review', 'Revizor tasdiqlashi', 'gavel']],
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
      ${ORG_TYPES.map((o, i) => { const rk = Math.min(95, Math.round(d.risk - 14 + (hr(o + d.n, 4) - .5) * 44)); return `<tr class="click" data-go="audit"><td><div class="t-main">${d.n} ${o}</div><div class="t-sub">${fmt0(18 + hr(o, 5) * 380)} xodim · STIR 20${Math.round(1e6 + hr(o + d.n, 6) * 8e6)}</div></td><td class="num">${fmt(d.ih * 1000 * w[i] / tw)}</td><td class="num">${fmt(d.xr * 1000 * w[i] / tw)}</td><td class="num">${Math.round(d.issues * w[i] / tw)}</td><td>${riskBadge(riskLvl(rk))}</td></tr>`; }).join('')}
      </tbody></table></div><div class="sub-t">Ro'yxatda xavf bo'yicha eng muhim 7 ta tashkilot. To'liq ro'yxat: ${d.org} ta.</div></div>
      <div class="dr-f"><button class="btn" id="drBack2">${ic('chevl', 15)} Tumanlarga qaytish</button><button class="btn btn-p" data-newaudit>${ic('play', 15)} Tumanda reviziya</button></div>`);
    $('#drBack').onclick = () => openRegionDrill(r); $('#drBack2').onclick = () => openRegionDrill(r);
  }
}

/* ===================== 4.3 Tashkilotlar taqqoslash ===================== */
const CMP_ORGS = [
  { n: 'Toshkent v. — 3-son QT', v: [318, 330, 12, 41.8, 131.4, 34, 18, 9.6, 3.1, 47] },
  { n: 'Samarqand v. — 3-son QT', v: [324, 335, 11, 33.9, 104.6, 22, 9, 7.2, 2.4, 12] },
  { n: "Farg'ona v. — 3-son QT", v: [309, 320, 11, 39.7, 128.5, 31, 17, 8.8, 4.0, 38] },
  { n: 'Buxoro v. — 3-son QT', v: [315, 328, 13, 32.6, 103.5, 21, 8, 6.9, 2.2, 9] },
  { n: 'Andijon v. — 3-son QT', v: [311, 322, 11, 33.0, 106.1, 23, 10, 7.4, 2.6, 15] },
];
const CMP_MED = [316, 329, 12, 33.4, 105.8, 22, 9, 7.1, 2.5, 14];
const CMP_MET = [['Xodimlar soni', 'nafar'], ['Shtat birliklari', 'birlik'], ['Vakant lavozimlar', 'birlik'], ['Ish haqi fondi', 'mlrd'], ['1 xodimga ish haqi', 'mln'], ['Ustamalar ulushi', '%'], ['Mukofotlar ulushi', '%'], ['Xaridlar hajmi', 'mlrd'], ['TMZ qoldig\'i', 'mlrd'], ['Qayta hisob-kitoblar', 'ta']];
ICONS.percent = '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>';
ICONS.award = '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>';
ICONS.briefcase = '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>';
ICONS.idbadge = '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 21v-1a5 5 0 0 1 10 0v1"/>';
ICONS.archive = '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>';
/* Har bir ko'rsatkich uchun ikonka va rang */
const CMP_UI = [['users', 'primary'], ['idbadge', 'success'], ['briefcase', 'orange'], ['wallet', 'danger'], ['coins', 'cyan'], ['percent', 'purple'], ['award', 'warning'], ['cart', 'primary'], ['archive', 'orange'], ['refresh', 'cyan']];
/* KPI kartochkalar gradientlari (tashkilotlar tartibida, oxirgisi — mediana) */
const CMP_GRAD = [['#2f6bff', '#1d4fd8'], ['#16b364', '#0e9a55'], ['#8b5cf6', '#6d3fe0'], ['#14b8a6', '#0d9488'], ['#f97316', '#ea580c']];
const CMP_MED_GRAD = ['#1e40af', '#172f80'];
const cmpShort = n => n.split(' — ')[0];
const cmpDev = (v, m) => { const d = Math.abs(v / m - 1); return d > .25 ? 'd' : d > .15 ? 'w' : ''; };
const cmpWave = (seed, w = 160, h = 34) => {
  const pts = Array.from({ length: 9 }, (_, i) => [i * w / 8, h * (.35 + .5 * hr(seed, i))]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<svg class="cmp-wave" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d} L${w} ${h} L0 ${h}Z" fill="rgba(255,255,255,.16)"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.6"/></svg>`;
};

PAGES['analytics/compare'] = {
  sections: [['c-sel', 'Guruh va tashkilotlar'], ['c-kpi', 'Asosiy raqamlar'], ['c-tbl', "Ko'rsatkichlar jadvali"], ['c-ai', "Asosiy ko'rsatkichlar"], ['c-ch', 'Diagramma']],
  on: [0, 1, 2, 3], met: 4,
  render() {
    const factors = [['Xodimlar soni va shtat', "±3% — farq yo'q", 'ok'], ['Ish haqi stavkalari', 'Bir xil (yagona tarif setkasi)', 'ok'], ['Vakant lavozimlar', "Me'yorda", 'ok'], ['Ustamalar ulushi', '+12 va +9 foiz punkt', 'bad'], ['Mukofotlar ulushi', '+9 va +8 foiz punkt', 'bad'], ['Qayta hisob-kitoblar', "3.4 va 2.7 baravar ko'p", 'bad']];
    const parts = [{ n: 'Ustamalar', v: 12, c: 'var(--purple)' }, { n: 'Mukofotlar', v: 9, c: 'var(--warning)' }, { n: 'Qayta hisob-kitoblar', v: 3, c: 'var(--cyan)' }];
    return `${pageHead('compare', 'Tashkilotlar taqqoslash', "Bir xil faoliyatdagi tashkilotlar faoliyat turi, xodimlar soni va moliyalashtirish hajmi hisobga olingan holda solishtiriladi", `<button class="btn btn-p" data-toast="Taqqoslash jadvali Excel ko'rinishida tayyorlandi (demo)">${ic('download', 16)} Eksport</button>`)}
    <section class="card cmp-sel" id="c-sel">
      <label class="fsel"><span class="fl">Faoliyat turi</span><select data-filter><option>Quyi tashkilotlar · 300–350 xodim (46 ta)</option><option>Hududiy boshqarmalar (14 ta)</option><option>O'quv markazlari (38 ta)</option><option>Tibbiyot muassasalari (52 ta)</option></select></label>
      <label class="fsel"><span class="fl">Davr</span><select data-filter><option>2026 yan–noy</option><option>2025 yil</option></select></label>
      <span class="sub-t">Tashkilotlar:</span><div class="filter-chips" id="cmpChips">${CMP_ORGS.map((o, i) => `<button class="fchip ${this.on.includes(i) ? 'on' : ''}" data-i="${i}">${o.n}</button>`).join('')}</div>
    </section>
    <div class="cmp-tiles" id="c-kpi"></div>
    <section class="card" id="c-tbl">
      <div class="card-h"><h3><span class="card-ic">${ic('scale', 18, 2.2)}</span>Tashkilotlar bo'yicha taqqoslash <small>guruh medianasiga nisbatan</small></h3>
        <div class="cmp-legend"><span><i style="background:var(--primary)"></i>Me'yorda</span><span><i style="background:var(--warning)"></i>og'ish 15–25%</span><span><i style="background:var(--danger)"></i>og'ish &gt; 25%</span></div></div>
      <div class="tbl-w" id="cmpTbl"></div>
    </section>
    <div class="grid cmp-bottom">
      ${card('c-ai', `<span class="card-ic">${ic('pie', 18, 2.2)}</span>Asosiy ko'rsatkichlar <small>SI izohi</small>`, `
        <div class="cmp-ai-top">
          ${donutSVG(parts, 150, `<text x="50%" y="50%" text-anchor="middle" style="font-size:calc(26px * var(--fs, 1));font-weight:800;fill:var(--danger)">+24%</text><text x="50%" y="63%" text-anchor="middle" class="ax" style="font-size:calc(12px * var(--fs, 1))">Og'ish</text>`, 22)}
          <div class="cmp-ai-r">
            <div class="cmp-ai-h"><b>Toshkent v.</b> va <b>Farg'ona v.</b> 3-son QT da 1 xodimga ish haqi medianadan <b style="color:var(--danger)">+24%</b> va <b style="color:var(--danger)">+21%</b> yuqori</div>
            <div class="sub-t" style="margin:10px 0 6px;font-weight:650">Tafovut tarkibi, foiz punkt</div>
            ${parts.map(p => `<div class="cmp-part"><span><i style="background:${p.c}"></i>${p.n}</span><b>+${p.v}</b></div>`).join('')}
          </div>
        </div>
        <div class="sec-t" style="margin:16px 0 4px">Tekshirilgan omillar</div>
        ${factors.map(s => `<div class="qa-step"><span class="${s[2] === 'ok' ? 'ok-c' : 'bad-c'}">${ic(s[2] === 'ok' ? 'checkc' : 'xc', 16)}</span><span>${s[0]}</span><span class="res ${s[2] === 'ok' ? 'ok-c' : 'bad-c'}">${s[1]}</span></div>`).join('')}
        <div class="note warn" style="margin-top:12px">${ic('alert', 16)}<div>Tafovut faoliyat ko'lami bilan izohlanmaydi. Asosiy omil — ustama va mukofotlar. Bu <b>shubhali holat</b>, qonunbuzilish sifatida tasdiqlanmagan.</div></div>
        <div class="acts" style="margin-top:12px"><button class="btn btn-sm btn-p" data-newaudit>${ic('play', 13)} Reviziya savoliga aylantirish</button><button class="btn btn-sm" data-go="chat">${ic('sparkles', 13)} AI'dan so'rash</button></div>`)}
      ${card('c-ch', `<span class="card-ic">${ic('bar', 18, 2.2)}</span>Diagramma`, `<div class="ch" id="ch-cmp"></div>`, `<div class="seg cmp-seg" id="cmpSeg">${[4, 5, 6, 7, 9].map(i => `<button data-m="${i}" class="${i === this.met ? 'on' : ''}">${CMP_MET[i][0]}</button>`).join('')}</div>`)}
    </div>`;
  },
  mount() {
    this.draw();
    $('#cmpChips').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; if (this.on.includes(i)) { if (this.on.length > 2) this.on = this.on.filter(x => x !== i); else return toast('Kamida 2 ta tashkilot tanlang', 'info'); } else this.on.push(i); this.on.sort(); b.classList.toggle('on', this.on.includes(i)); this.draw(); };
    $('#cmpSeg').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; this.met = +b.dataset.m; $$('#cmpSeg button').forEach(x => x.classList.toggle('on', x === b)); this.draw(); };
  },
  draw() {
    const os = this.on.map(i => CMP_ORGS[i]), k = this.met, med = CMP_MED[k], unit = CMP_MET[k][1];
    /* 1. Rangli kartochkalar: tanlangan ko'rsatkich bo'yicha */
    const tile = (name, v, grad, icon, delta, seed) => `<div class="cmp-tile" style="background:linear-gradient(135deg, ${grad[0]}, ${grad[1]})">
      <div class="cmp-tile-top"><span class="cmp-tile-ic">${ic(icon, 20, 2)}</span>${delta}</div><div class="cmp-tile-v"><b>${axFmt(v)}<small>${unit}</small></b><span title="${esc(name)}">${name}</span></div>
      ${cmpWave(seed)}</div>`;
    $('#c-kpi').innerHTML = os.map((o, j) => {
      const d = (o.v[k] / med - 1) * 100;
      return tile(cmpShort(o.n), o.v[k], CMP_GRAD[this.on[j] % CMP_GRAD.length], 'building', `<span class="cmp-delta">${ic(d >= 0 ? 'tup' : 'tdown', 12, 2.6)}${d > 0 ? '+' : ''}${fmt(d)}%</span>`, o.n + k);
    }).join('') + tile('Guruh medianasi', med, CMP_MED_GRAD, 'scale', '', 'med' + k);
    /* 2. Jadval: har katakda chiziq va qiymat */
    $('#cmpTbl').innerHTML = `<table class="tbl cmp2"><thead><tr><th>Ko'rsatkich</th>${os.map(o => `<th>${o.n}</th>`).join('')}<th>Guruh medianasi</th></tr></thead><tbody>
      ${CMP_MET.map((m, r) => {
        const vals = os.map(o => o.v[r]).concat(CMP_MED[r]), mx = Math.max(...vals), [icn, col] = CMP_UI[r];
        const cell = (v, isMed) => { const dv = isMed ? '' : cmpDev(v, CMP_MED[r]), c = dv === 'd' ? 'var(--danger)' : dv === 'w' ? 'var(--warning)' : `var(--${col})`;
          return `<td class="${dv ? 'dv-' + dv : ''}${isMed ? ' med' : ''}"><div class="cmp-cell"><span class="cmp-bar"><i style="width:${Math.max(6, v / mx * 100)}%;background:${c}"></i></span><b>${axFmt(v)}</b></div></td>`; };
        return `<tr><td class="cmp-m"><span class="cmp-m-ic" style="color:var(--${col});background:var(--${col}-soft)">${ic(icn, 15, 2)}</span><span class="t-main">${m[0]}</span> <span class="t-sub">${m[1]}</span></td>${os.map(o => cell(o.v[r])).join('')}${cell(CMP_MED[r], true)}</tr>`;
      }).join('')}</tbody></table>`;
    /* 3. Diagramma: gradientli ustunlar */
    CHARTS.length = 0;
    const grads = this.on.map(i => CMP_GRAD[i % CMP_GRAD.length]).concat([CMP_MED_GRAD]);
    chart('ch-cmp', barChart, { height: 360, bw: 58, rx: 10, grads, labels: os.map(o => cmpShort(o.n)).concat(['Mediana']), full: os.map(o => o.n).concat(['Guruh medianasi']), labels_on: true, series: [{ name: CMP_MET[k][0] + ', ' + unit, data: os.map(o => o.v[k]).concat([med]), color: 'var(--primary)', colors: grads.map(g => g[0]) }] });
  },
};

/* ===================== 2.2 Ma'lumotlar sifati ===================== */
const DQ = [
  ["Xodim ma'lumotlari turli bo'limlarda turlicha kiritilgan", 612, 4.1, 'Kadrlar ↔ Ish haqi', 'mid', 71],
  ['Tashkilot rekvizitlari modullarda farq qiladi', 148, 12.6, "Ma'lumotlar ↔ Bank-G'azna", 'high', 58],
  ['Birlamchi hujjatsiz operatsiya', 287, 38.4, 'Hujjat ↔ Buxgalteriya', 'high', 44],
  ['Hujjat raqami, sanasi yoki summasi xato kiritilgan', 931, 9.7, 'Hujjat', 'mid', 82],
  ['Bir hujjat bir necha marta kiritilgan', 214, 26.5, "Hujjat, Bank-G'azna", 'crit', 91],
  ['Bir operatsiya turli hisobvaraqlarda takrorlangan', 96, 17.2, 'Buxgalteriya', 'crit', 63],
  ['Hisobot va buxgalteriya registri o\'rtasida tafovut', 342, 21.8, 'E-Hisobotlar ↔ Memorial order', 'high', 37],
  ['Bir-biriga mos kelmaydigan hisob-kitoblar', 455, 6.3, 'Ish haqi, Pensiya', 'mid', 52],
  ['Operatsiya sanasi va hujjat sanasi nomuvofiq', 1523, 2.1, 'Hujjat', 'low', 88],
  ["O'zgarish tarixi (dastlabki holat) yo'qolgan", 4, 0.9, 'Audit jurnali', 'crit', 0],
];
/* KPI kartochkalar: v = null bo'lsa jami muammolar soni olinadi */
const DQ_KPI = [
  { l: "Ma'lumotlar sifati indeksi", v: '93.4', u: '%', c: 'primary', i: 'dbcheck', d: 1.2, du: ' p.p.', good: true, n: 'oyiga', sp: [88.1, 88.9, 89.4, 90.2, 90.0, 90.9, 91.6, 91.4, 92.2, 92.6, 93.0, 93.4] },
  { l: 'Aniqlangan muammolar', v: null, u: 'ta', c: 'orange', i: 'alert', d: 0.3, du: '%', good: false, n: 'jami yozuvlarning 0.03%', sp: [4210, 4380, 4290, 4450, 4400, 4520, 4480, 4560, 4530, 4590, 4570, 4612] },
  { l: 'Tuzatildi', v: '64.5', u: '%', c: 'success', i: 'checkc', d: 2.9, du: '%', good: true, n: '2 975 ta yozuv', sp: [41, 44, 47, 46, 50, 53, 55, 54, 58, 60, 62, 64.5] },
  { l: 'Tahlildan vaqtincha chetlangan', v: '0.8', u: '%', c: 'purple', i: 'clock', d: -0.1, du: ' p.p.', good: true, n: 'SI xulosalarida belgilanadi', sp: [1.4, 1.3, 1.3, 1.2, 1.1, 1.15, 1.0, 1.0, 0.95, 0.9, 0.9, 0.8] },
];
/* Kichik maydonli grafik: gradient to'ldirish va oxirgi nuqta */
function dqSpark(data, c, id, w = 120, h = 52) {
  const mn = Math.min(...data), mx = Math.max(...data), sx = w / (data.length - 1), yy = v => 6 + (h - 12) * (1 - (v - mn) / (mx - mn || 1));
  const pts = data.map((v, i) => [i * sx, yy(v)]);
  const d = pts.map((p, i) => i ? `C${(pts[i - 1][0] + sx / 2).toFixed(1)} ${pts[i - 1][1].toFixed(1)} ${(p[0] - sx / 2).toFixed(1)} ${p[1].toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}` : `M0 ${p[1].toFixed(1)}`).join(' ');
  const [lx, ly] = pts[pts.length - 1];
  return `<svg class="dq-spark" viewBox="-2 0 ${w + 8} ${h}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--${c});stop-opacity:.32"/><stop offset="1" style="stop-color:var(--${c});stop-opacity:0"/></linearGradient></defs>
    <path d="${d} L${w} ${h} L0 ${h}Z" fill="url(#${id})"/><path d="${d}" fill="none" style="stroke:var(--${c})" stroke-width="2.2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    <circle cx="${lx}" cy="${ly}" r="3.6" style="fill:var(--${c});stroke:var(--surface)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}
/* Modullar: [diagramma yorlig'i, to'liq nomi, to'liqlik %, ishonchlilik %] */
const DQ_MOD = [['Ish\nhaqi', 'Ish haqi', 98.2, 97.6], ["Bank-\nG'azna", "Bank-G'azna", 97.9, 97.1], ['Kadrlar', 'Kadrlar', 96.7, 95.4], ['Pensiya', 'Pensiya', 95.1, 93.8], ['Xaridlar', 'Xaridlar', 94.1, 92.7], ['Buxgal-\nteriya', 'Buxgalteriya', 92.4, 90.6], ['E-Hisob-\notlar', 'E-Hisobotlar', 89.6, 87.3], ['TMZ', 'TMZ va asosiy vositalar', 87.3, 85.1]];
PAGES['analytics/quality'] = {
  sections: [['q-kpi', "Ko'rsatkichlar"], ['q-tbl', 'Muammo turlari'], ['q-mod', "Modullar bo'yicha"], ['q-ex', 'Misollar']],
  render() {
    const tot = sum(DQ.map(d => d[1]));
    const ex = [
      ['Xodim (JShShIR ••••4417)', ['Kadrlar hisoboti', 'Rahimova Dilnoza A., lavozim: buxgalter, 0.75 stavka'], ['Ish haqi hisoboti', 'Raximova Dilnoza A., lavozim: bosh buxgalter, 1.0 stavka'], 'Stavka va lavozim farqi ish haqi hisobiga ta\'sir qiladi'],
      ['Tashkilot (STIR 20•••6731)', ["Ma'lumotlar › Tashkilotlar", 'Hisob raqami: ••••8840, bank: MFO 00•14'], ["Bank-G'azna › Bank to'lovlari", 'Hisob raqami: ••••8804, bank: MFO 00•14'], "To'lov noto'g'ri rekvizitga ketishi mumkin"],
      ['Hisobvaraq-faktura № 0081274', ['Hujjat (14.08.2026 10:12)', 'Summa: 26 500 000, sana: 12.08.2026'], ['Hujjat (14.08.2026 10:19)', 'Summa: 26 500 000, sana: 12.08.2026'], "Takroriy kiritish — ikkinchi to'lov xavfi"],
    ];
    return `${pageHead('dbcheck', "Ma'lumotlar sifati va ishonchliligi", "Noto'g'ri, takroriy, yetishmayotgan va bir-biriga zid yozuvlar · noto'g'ri ma'lumot asosidagi xulosa ham noto'g'ri bo'ladi", `<button class="btn" data-toast="Sifat tekshiruvi qayta ishga tushirildi (demo)">${ic('refresh', 15)} Qayta tekshirish</button><button class="btn btn-p" data-toast="Sifat hisoboti tayyorlandi (demo)">${ic('download', 16)} Hisobot</button>`)}
    <div class="dq-kpis" id="q-kpi">${DQ_KPI.map((s, i) => `<div class="card dq-kpi" title="${s.l}: ${s.n}">
      <span class="dq-kpi-ic" style="background:linear-gradient(135deg, color-mix(in srgb, var(--${s.c}) 82%, #fff), var(--${s.c}))">${ic(s.i, 20, 2.2)}</span>
      <div class="dq-kpi-b"><span class="dq-kpi-l">${s.l}</span><b>${s.v === null ? fmt0(tot) : s.v}<small>${s.u}</small></b>
        <span class="dq-d ${s.good ? 'good' : 'bad'}">${ic(s.d >= 0 ? 'tup' : 'tdown', 12, 2.6)} ${s.d > 0 ? '+' : ''}${s.d}${s.du}</span></div>
      ${dqSpark(s.sp, s.c, 'dqs' + i)}</div>`).join('')}</div>
    <div class="grid dq-grid">
      ${card('q-tbl', `<span class="card-ic">${ic('alert', 18, 2.2)}</span>Muammo turlari`, `<div class="tbl-w"><table class="tbl dq-tbl"><thead><tr><th>Muammo</th><th class="num">Soni</th><th class="num">Ta'sir, mlrd</th><th>Xavf</th><th style="width:130px">Tuzatildi</th></tr></thead><tbody>
        ${DQ.map((d, i) => { const pc = d[5] >= 80 ? ['#34d399', '#0e9a55'] : d[5] >= 50 ? ['#60a5fa', '#2563eb'] : d[5] >= 30 ? ['#fbbf24', '#f59e0b'] : ['#f87171', '#dc2626'];
          return `<tr class="click" data-dq="${i}"><td class="dq-name" style="--rc:var(--${RISK[d[4]].c})"><div class="t-main">${d[0]}</div><span class="dq-mod">${ic('layers', 11, 2.2)}${d[3]}</span></td><td class="num"><b>${fmt0(d[1])}</b></td><td class="num">${fmt(d[2])}</td><td>${riskBadge(d[4])}</td><td><div class="dq-pb-w"><div class="dq-pb"><i style="width:${Math.max(d[5], 2)}%;background:linear-gradient(90deg, ${pc[0]}, ${pc[1]})"></i></div><b>${d[5]}%</b></div></td></tr>`; }).join('')}
        </tbody></table></div>`, `<label class="fsel" style="height:34px"><select data-filter><option>TZ 2.2</option><option>Barcha bandlar</option></select></label>`)}
      ${card('q-mod', `<span class="card-ic green">${ic('shield', 18, 2.2)}</span>Modullar bo'yicha to'liqlik va ishonchlilik`, `<div class="dq-legend"><span><i style="background:#2f6bff"></i>To'liqlik</span><span><i style="background:#16b364"></i>Ishonchlilik</span></div><div class="ch" id="ch-dq"></div>` +
        `<div class="note info" style="margin-top:12px">${ic('info', 16)}<div>Sifati tasdiqlanmagan yozuvlar asosidagi SI xulosalari <b>"ma'lumot ishonchliligi past"</b> belgisi bilan ko'rsatiladi.</div></div>`)}
    </div>
    ${card('q-ex', "Bir-biriga zid yozuvlar: misollar", ex.map(e => `<div class="ins"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b style="font-size:calc(13px * var(--fs, 1))">${e[0]}</b><span class="badge b-mid nodot">${e[3]}</span></div>
      <div class="diff"><div class="old"><small class="sub-t">${e[1][0]}</small><br>${e[1][1]}</div><div class="new"><small class="sub-t">${e[2][0]}</small><br>${e[2][1]}</div></div>
      <div class="acts"><button class="btn btn-sm btn-p" data-toast="Tuzatish so'rovi tashkilot mas'uliga yuborildi (demo)">${ic('send', 13)} Tuzatishga yuborish</button><button class="btn btn-sm" data-toast="Yozuvlar tarixi ochildi (demo)">${ic('history', 13)} Tarix</button></div></div>`).join(''), '').replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  mount() {
    chart('ch-dq', barChart, { height: 320, pb: 40, max: 100, ticks: 5, yfmt: v => fmt0(v) + '%', allLabels: true, labels_in: true, bw: 20, rx: 6, lfmt: v => fmt(v), tfmt: v => fmt(v) + '%',
      labels: DQ_MOD.map(m => m[0]), full: DQ_MOD.map(m => m[1]),
      series: [{ name: "To'liqlik", data: DQ_MOD.map(m => m[2]), color: '#2f6bff', grad: ['#5b8cff', '#1d4fd8'] }, { name: 'Ishonchlilik', data: DQ_MOD.map(m => m[3]), color: '#16b364', grad: ['#3ddc97', '#0e9a55'] }] });
    $$('[data-dq]').forEach(tr => tr.onclick = () => {
      const d = DQ[+tr.dataset.dq];
      openDrawer(`${drHead(d[0], "Ma'lumotlar sifati · " + d[3], `<div style="margin-top:8px">${riskBadge(d[4])} <span class="tag">${fmt0(d[1])} ta yozuv</span></div>`)}<div class="dr-b">
        <div class="tbl-w"><table class="tbl"><thead><tr><th>Tashkilot</th><th class="num">Yozuvlar</th><th>Holat</th></tr></thead><tbody>
        ${REGIONS.slice().sort((a, b) => hr(b.n + d[0]) - hr(a.n + d[0])).slice(0, 8).map(r => `<tr><td><div class="t-main">${shortReg(r.n)} ${ORG_TYPES[Math.floor(hr(r.n, 9) * ORG_TYPES.length)]}</div><div class="t-sub">${r.n}</div></td><td class="num">${Math.max(1, Math.round(d[1] * hr(r.n + d[0], 2) / 4))}</td><td>${hr(r.n, 7) > .5 ? '<span class="badge b-low">Tuzatildi</span>' : '<span class="badge b-mid">Kutilmoqda</span>'}</td></tr>`).join('')}
        </tbody></table></div><div class="note warn">${ic('alert', 16)}<div>Bu yozuvlar tuzatilgunga qadar ular ishtirok etgan analitika va reviziya natijalari "ishonchliligi past" deb belgilanadi.</div></div></div>
        <div class="dr-f"><button class="btn btn-p" data-toast="Barcha tashkilotlarga tuzatish so'rovi yuborildi (demo)">${ic('send', 15)} Tuzatishga yuborish</button></div>`);
    });
  },
};

/* ===================== 12. Boshqaruv tavsiyalari ===================== */
const ADVICE = [
  ['cart', 'orange', 'Qaysi xaridlarni markazlashtirish orqali mablag\' tejash mumkin?', "Kartrij, ofis qog'ozi va kompyuter texnikasini respublika darajasida markazlashgan tanlov orqali xarid qilish", "Bir xil mahsulot narxlari tafovuti medianaga nisbatan 38–70%; 1 284 ta tashkilot, 412 ta pozitsiya", '4.8–6.1 mlrd', [['A. Markazlashgan tanlov', '6.1 mlrd', '3 oy', 'Yetkazib berish kechikishi xavfi'], ['B. Ramka shartnoma (narx shifti)', '4.8 mlrd', '1 oy', 'Tashkilotlar mustaqilligi saqlanadi'], ['C. Hozirgi holat', '0', '—', "Narx tafovuti saqlanib qoladi"]]],
  ['bank', 'primary', "Qaysi xarajat yo'nalishlarida mablag' samarasiz sarflanmoqda?", "Asosiy vositalar moddasi bo'yicha foydalanilmayotgan limitni qayta taqsimlash", "Ijro 42%; 14 ta shartnoma bo'yicha yetkazib berish 60+ kun kechikkan; qoldiq 567.4 mlrd", '120–180 mlrd qayta taqsimlash', [['A. Limitni IV chorakda qayta taqsimlash', '180 mlrd', '2 hafta', 'Qonunchilikdagi tartibga rioya qilish kerak'], ['B. Kechikkan shartnomalar bo\'yicha da\'vo', '45 mlrd jarima', '1–3 oy', 'Sud jarayoni xavfi']]],
  ['coins', 'warning', 'Qaysi hududlarda qarzdorliklar oshib bormoqda?', "Qoraqalpog'iston R. va Farg'ona viloyatida 90+ kunlik debitorlik bo'yicha maxsus monitoring", '90+ kunlik ulush 31% (respublika: 20%); 12 oyda +7.4 p.p.', '−25% 90+ kunlik qarz', [['A. Kontragentlarga da\'vo xatlari', '−15%', '1 oy', 'Past xarajat'], ['B. Avans to\'lovini cheklash', '−25%', '3 oy', 'Xaridlar tezligi pasayishi mumkin']]],
  ['trend', 'purple', 'Qaysi tashkilotlarda moliyaviy rejalashtirish sifati past?', '23 ta tashkilotga smetani qayta ko\'rib chiqish va rejalashtirish bo\'yicha metodik yordam', 'Reja-ijro tafovuti > 25%, rejalashtirilmagan xarajatlar ulushi 12%', 'Tafovut 25% → 10%', [['A. Metodik seminar + shablon', '—', '1 oy', 'Past xarajat'], ['B. Choraklik reja nazorati', '—', 'doimiy', "Qo'shimcha hisobot yuklamasi"]]],
  ['zap', 'cyan', "Qaysi jarayonlarni avtomatlashtirish inson omilini kamaytiradi?", "Kadrlar buyruqlarini ish haqi hisobiga avtomatik bog'lash", "Bo'shatilgandan keyingi to'lovlar: 21 holat; qabul sanasi nomuvofiqligi: 64 holat; o'rtacha kechikish 9 kun", '~1.4 mlrd ortiqcha to\'lov oldi olinadi', [['A. Kadrlar → Ish haqi integratsiyasi', '1.4 mlrd', '2 oy', 'Ishlab chiqish talab etiladi'], ['B. Qo\'lda kunlik solishtirish', '0.9 mlrd', 'darhol', 'Inson omili saqlanadi']]],
  ['layers', 'danger', 'Qaysi turdagi kamchiliklar tizimli tus olgan?', "Kommunal xarajatlarni noto'g'ri subschyotda aks ettirish bo'yicha yagona metodik tushuntirish", '5 ta hududda 41 ta tashkilotda bir xil xato; 3 oy davomida takrorlanmoqda', 'Takrorlanish −80%', [['A. Metodik xat + tizimda tekshiruv qoidasi', '—', '2 hafta', 'Tez natija']]],
];
PAGES['analytics/advice'] = {
  sections: [['ad-list', 'Tavsiyalar']],
  render() {
    return `${pageHead('bulb', 'Boshqaruv tavsiyalari', "SI qaror qabul qilmaydi: ma'lumot, xavflar, muqobil variantlar va kutilgan natijani taqdim etadi (TZ 12)", `<button class="btn btn-p" data-toast="Tavsiyalar to'plami rahbariyat uchun PDF ko'rinishida tayyorlandi (demo)">${ic('download', 16)} PDF</button>`)}
    <div class="note info" style="margin-bottom:4px">${ic('shield', 16)}<div>Har bir tavsiya aniq hisob-kitoblar, tarixiy ma'lumotlar va qonunchilik talablari bilan asoslanadi. Kutilgan natijalar <b>taxminiy</b>. Yakuniy qaror rahbariyatda.</div></div>
    <div class="grid g-11" id="ad-list">${ADVICE.map((a, i) => `<div class="card rep"><div style="display:flex;gap:12px;align-items:flex-start"><span class="rep-ic" style="color:var(--${a[1]});background:var(--${a[1]}-soft)">${ic(a[0], 20)}</span><div><div class="sub-t" style="font-weight:600">${a[2]}</div><h4 style="margin-top:4px">${a[3]}</h4></div></div>
      <div class="kv"><span>Asos</span><b style="font-weight:550;max-width:65%">${a[4]}</b></div>
      <div class="kv" style="border:0"><span>Kutilgan natija</span><b>${a[5]} <span class="badge b-purple nodot">taxminiy</span></b></div>
      <div class="f"><span class="sub-t">${a[6].length} ta muqobil variant</span><div class="acts"><button class="btn btn-sm" data-adv="${i}">${ic('eye', 13)} Variantlar</button><button class="btn btn-sm btn-p" data-toast="Tavsiya rahbariyat muhokamasiga yuborildi (demo)">${ic('send', 13)} Muhokamaga</button></div></div></div>`).join('')}</div>`;
  },
  mount() {
    $$('[data-adv]').forEach(b => b.onclick = () => {
      const a = ADVICE[+b.dataset.adv];
      openDrawer(`${drHead(a[3], a[2])}<div class="dr-b">
        <div class="note info">${ic('db', 16)}<div><b>Asos:</b> ${a[4]}</div></div>
        <div class="tbl-w"><table class="tbl"><thead><tr><th>Variant</th><th class="num">Natija</th><th>Muddat</th><th>Xavf / izoh</th></tr></thead><tbody>${a[6].map(v => `<tr><td class="t-main">${v[0]}</td><td class="num">${v[1]}</td><td>${v[2]}</td><td class="sub-t">${v[3]}</td></tr>`).join('')}</tbody></table></div>
        <div class="note warn">${ic('alert', 16)}<div>Natijalar prognoz asosida hisoblangan va haqiqiy ijro bilan farq qilishi mumkin. SI qaror qabul qilmaydi.</div></div></div>
        <div class="dr-f"><button class="btn btn-p" data-toast="Rahbariyat muhokamasiga yuborildi (demo)">${ic('send', 15)} Muhokamaga yuborish</button><button class="btn" data-go="chat">${ic('sparkles', 15)} Batafsil so'rash</button></div>`);
    });
  },
};

/* ===================== 6.3–6.12 Yo'nalishlar bo'yicha reviziya ===================== */
const AREAS = {
  ih: ['Ish haqi', 'users', { 'Xodimlar va shtat jadvali': ['Shtat jadvali tasdiqlanganmi?', 'Tasdiqlangan shtat va amaldagi xodimlar soni mosmi?', "Mavjud bo'lmagan lavozim bo'yicha ish haqi hisoblanmaganmi?", 'Bir lavozimga bir necha xodim asossiz biriktirilmaganmi?', "Vakant shtat birliklari uchun to'lov qilinmaganmi?", "Qabul va bo'shatish sanalari to'g'ri kiritilganmi?", 'Lavozim o\'zgarganda ish haqi qayta hisoblanganmi?', 'Bir xodim turli tashkilotlarda ishlashi qonuniymi?'], 'Ish haqi hisoblash': ['Bir davr uchun takroriy hisoblash yo\'qmi?', 'Bir vedomost bir necha marta shakllantirilmaganmi?', 'Begona hisob-kitob biriktirilmaganmi?', 'Hisob tarif stavkasiga mosmi?', 'Ishlangan kun va soatlar to\'g\'ri hisobga olinganmi?', "Ta'til va kasallik varaqasi to'g'ri hisoblanganmi?", 'Mukofot uchun buyruq mavjudmi?', 'Ustamalar hujjat bilan asoslanganmi?', "Qo'shimcha va tungi ish haqi to'g'rimi?", 'Qayta hisob-kitoblar asoslimi?', 'Avvalgi davr tuzatishlari to\'g\'ri aks etganmi?', 'Salbiy yoki noodatiy summalar bormi?'], "To'lovlar": ["Hisoblangan ish haqi amalda to'langanmi?", "Hisob va to'lov farqining sababi nima?", "Bir davr uchun takroriy to'lov yo'qmi?", "Bo'shatilgandan keyin to'lov davom etmaganmi?", "To'lov noto'g'ri shaxs hisobiga o'tmaganmi?", 'Ish haqi bo\'yicha qarzdorlik bormi?', "Soliq va ushlanmalar to'g'ri hisoblanganmi?"], 'Tashkilotlararo taqqoslash': ['Bir xil faoliyatda ish haqi nega farq qiladi?', 'Mukofot va ustamalar keskin oshganmi?', 'Ish haqi fondi xodimlar soniga nomutanosibmi?', "Qayta hisob-kitoblar juda ko'pmi?"] }],
  xr: ['Davlat xaridlari', 'cart', { 'Rejalashtirish': ['Tasdiqlangan ehtiyoj asosidami?', 'Smeta va moliyaviy imkoniyatga mosmi?', 'Xarid rejaga kiritilganmi?', 'Xarid qiymati asoslanganmi?', 'Miqdor real ehtiyojga mosmi?', "Xarid sun'iy ravishda bo'linmaganmi?", 'Takroriy xaridlar bormi?', 'Mavjud zaxiralar hisobga olinganmi?'], 'Yetkazib beruvchilar': ["Yetkazib beruvchi ma'lumotlari ishonchlimi?", 'Talablar asosida faoliyat yuritadimi?', 'Ehtimoliy affillanganlik bormi?', 'Rahbar va mas\'ullar bilan bog\'liqlik bormi?', "Bir xil ta'sischi yoki rahbar bilan bog'liq korxonalar?", 'Umumiy manzil, telefon, e-pochta belgilari?', 'Takliflar o\'rtasida kelishilganlik alomatlari?', "Doimiy bir g'olib bo'lishi sababi?"], 'Narxlar': ['Bir xil mahsulot turli narxlarda olinganmi?', 'Narx bozor narxidan sezilarli farq qiladimi?', 'Bir yetkazib beruvchi turli narxda sotganmi?', 'Xarid qiymati keskin oshganmi?', "Transport va xizmat xarajatlari asoslanganmi?", "Takroriy ortiqcha to'lovlar bormi?"], 'Shartnoma va ijro': ['Shartnoma belgilangan tartibda tuzilganmi?', 'Summa xarid natijalariga mosmi?', "O'zgartirishlar asoslanganmi?", 'Yetkazib berish muddati buzilganmi?', 'Tovar haqiqatda yetkazilganmi?', 'Qabul dalolatnomalari mavjudmi?', 'Miqdor shartnomaga mosmi?', 'Sifat va texnik talablar bajarilganmi?', "To'langan, ammo yetkazilmagan holatlar?", 'Takroriy hisobvaraq-fakturalar?', 'Jarima va penya uchun asoslar?'] }],
  bj: ["Budjet va budjetdan tashqari", 'bank', { 'Moliyalashtirish manbalari': ["Mablag' ajratish asoslari mavjudmi?", 'Smeta belgilangan tartibda tasdiqlanganmi?', 'Xarajatlar tegishli smeta moddalari bo\'yichami?', "Mablag'lar maqsadli ishlatilganmi?", 'Limitlardan ortiq xarajat bormi?', 'Bir xarajat boshqa manbadan takror moliyalashtirilmaganmi?', "Budjetdan tashqari tushumlar to'liq hisobga olinganmi?", "Tushumlar o'z vaqtida kirim qilinganmi?", "Daromad va xarajatlar to'g'ri tasniflanganmi?", "Mablag'lar o'rtasida asossiz ko'chirish yo'qmi?", "Yil yakuni qoldig'i to'g'rimi?", 'Reja-ijro tafovutlari asoslanganmi?', 'Bir operatsiya ikki hisobda takrorlanmaganmi?'] }],
  bx: ['Buxgalteriya hisobi', 'book', { 'Hisobvaraqlar va yozuvlar': ['Operatsiyalar tegishli hisobvaraqlarda aks etganmi?', 'Debet va kredit yozuvlari mosmi?', "Hisobvaraqlar o'rtasidagi bog'liqlik to'g'rimi?", 'Birlamchi hujjat va yozuv mosmi?', 'Bir operatsiya takror aks etmaganmi?', "Noto'g'ri hisobvaraq ishlatilmaganmi?", 'Hisobot va registr tafovutlari?', "Qoldiqlar davrlar kesimida to'g'ri ko'chirilganmi?", "Yopilgan davrga o'zgartirish kiritilmaganmi?", 'Tuzatish yozuvlari asoslimi?', 'Operatsiyalar tegishli sanada aks etganmi?'] }],
  bg: ["Bank va g'aznachilik", 'wallet', { 'Operatsiyalar': ['Bank ko\'chirmasi va yozuvlar mosmi?', "G'azna operatsiyalari hujjat bilan asoslanganmi?", "To'lov topshiriqnomalari to'g'rimi?", "Takroriy to'lov yo'qmi?", "Noto'g'ri rekvizitga o'tkazilmaganmi?", "Summa shartnoma va faktura bilan mosmi?", "To'lov va majburiyat sanalari tafovuti?", "To'langan, ammo majburiyat yopilmagan holatlar?", "Qaytarilgan to'lovlar to'g'ri aks etganmi?", 'Hisobvaraq qoldiqlari mosmi?', 'Valyuta kurs farqlari to\'g\'rimi?'] }],
  qz: ['Debitor va kreditor qarzlar', 'coins', { 'Qarzdorliklar': ['Qarz qaysi operatsiya asosida yuzaga kelgan?', 'Qaysi kontragent oldida qarz bor?', 'Qarz qachon shakllangan?', "Qarz muddati o'tganmi?", "Qarz bo'yicha to'lovlar qilinganmi?", "Qisman to'lovdan keyin qoldiq to'g'rimi?", 'Yopilgan qarz hisobotda qolmaganmi?', 'Bir qarz bir necha hisobvaraqda takrorlanmaganmi?', "Kreditorlik to'lov muddati kelganmi?", 'Undirilmay qolish xavfi bor qarzlar?', 'Qarzlar tizimli oshayotgan tashkilotlar?'] }],
  pn: ['Pensiya va nafaqa', 'shield', { "Ijtimoiy to'lovlar": ['To\'lov oluvchining huquqiy maqomi tasdiqlanganmi?', 'To\'lov tayinlash uchun asos bormi?', "To'lov miqdori to'g'ri hisoblanganmi?", "To'lov davri va muddatlari to'g'rimi?", "To'lovlar takrorlanmaganmi?", "Oluvchi ma'lumotlari to'g'rimi?", "To'xtatish yoki qayta hisoblash asoslari bormi?", "Noto'g'ri yoki ortiqcha to'lovlar bormi?", "To'lovlar bo'yicha qarzdorlik bormi?", "Hisoblangan va to'langan summa tafovuti?"] }],
  ss: ['Ssudalar', 'coins', { 'Ssuda operatsiyalari': ['Ssuda ajratish uchun asos bormi?', 'Summa tasdiqlangan miqdorga mosmi?', "Shartlar to'g'ri rasmiylashtirilganmi?", "Mablag' tegishli shaxsga o'tkazilganmi?", 'Qaytarish jadvali mavjudmi?', "To'lovlar o'z vaqtida qilinganmi?", "Qaytarilgan summa to'g'ri aks etganmi?", 'Takroriy hisob-kitoblar bormi?', "Qaytarish muddati o'tganlari bormi?", 'Qoldiq buxgalteriya va shartnomaga mosmi?'] }],
  tm: ['TMZ va asosiy vositalar', 'building', { 'Tovar-moddiy zaxiralar': ['Xarid qilingan tovar omborga kirim qilinganmi?', 'Kirim miqdori hujjatlarga mosmi?', 'Chiqim operatsiyalari asoslanganmi?', 'Takroriy kirim yo\'qmi?', 'Ombor qoldig\'i manfiy emasmi?', "Me'yordan ortiq zaxiralar bormi?", 'Uzoq ishlatilmagan zaxiralar bormi?', 'Inventarizatsiya hisobga mosmi?', 'Kamomad va ortiqchalik rasmiylashtirilganmi?'], 'Asosiy vositalar': ['Aktivlar tartibda hisobga olinganmi?', 'Inventar raqamlari takrorlanmaganmi?', "Amortizatsiya to'g'ri hisoblanganmi?", 'Harakat hujjatlar bilan tasdiqlanganmi?', "Tashkilotlararo o'tkazish to'g'rimi?", 'Hisobdan chiqarish asoslimi?', "Amalda yo'q aktivlar hisobda qolmaganmi?", 'Uzoq foydalanilmayotgan aktivlar?'] }],
};
const OTHER_AREAS = ['Kassa operatsiyalari', 'Xizmat safari xarajatlari', "Kommunal to'lovlar", 'Aloqa va transport xarajatlari', "Ta'lim va malaka oshirish", 'Aliment va boshqa ushlanmalar', "Soliq va majburiy to'lovlar", 'Moddiy yordam', "Kompensatsiya to'lovlari", 'Inventarizatsiya', 'Moliyaviy natijalar', "Balans ko'rsatkichlari", 'Moliyaviy hisobotlar', "Elektron hujjat aylanishi", 'Shartnomaviy majburiyatlar'];
const qCount = q => { const x = hr(q, 11); return x < .42 ? 0 : Math.round(2 + hr(q, 12) * (x > .85 ? 70 : 28)); };
PAGES['audit/areas'] = {
  sections: [['ar-tabs', "Yo'nalishlar"], ['ar-list', 'Tekshiruv savollari'], ['ar-sum', 'Xulosa'], ['ar-other', "Boshqa yo'nalishlar (6.12)"]],
  tab: 'ih',
  render() {
    return `${pageHead('layers', "Yo'nalishlar bo'yicha reviziya", "TZ 6.3–6.12: har bir yo'nalish uchun SI tekshiradigan savollar va natijalar", `<button class="btn btn-p" data-newaudit>${ic('play', 16)} Yo'nalish bo'yicha reviziya</button>`)}
    <div class="card" id="ar-tabs" style="padding:10px"><div class="filter-chips">${Object.entries(AREAS).map(([k, a]) => `<button class="fchip ${k === this.tab ? 'on' : ''}" data-ar="${k}">${a[0]}</button>`).join('')}<button class="fchip" data-sec="ar-other">Boshqalar (15)</button></div></div>
    <div class="grid g-21"><div id="ar-list"></div><div id="ar-sum"></div></div>
    ${card('ar-other', "Boshqa moliyaviy yo'nalishlar <small>TZ 6.12 · har biri uchun alohida qonunchilik, hujjat, muddat va nazorat mezonlari</small>", `<div class="tbl-w"><table class="tbl"><thead><tr><th>Yo'nalish</th><th class="num">Nazorat qoidalari</th><th class="num">Tekshirilgan yozuvlar</th><th class="num">Holatlar</th><th>Normativ baza</th><th>Holat</th></tr></thead><tbody>
      ${OTHER_AREAS.map(n => { const c = Math.round(hr(n, 3) * 40); const st = hr(n, 4); return `<tr><td class="t-main">${n}</td><td class="num">${8 + Math.round(hr(n, 1) * 30)}</td><td class="num">${fmt0(4000 + hr(n, 2) * 180000)}</td><td class="num">${c}</td><td><span class="tag">${2 + Math.round(hr(n, 5) * 6)} ta hujjat</span></td><td>${st > .25 ? '<span class="badge b-low">Faol</span>' : '<span class="badge b-mid">Qoidalar sozlanmoqda</span>'}</td></tr>`; }).join('')}
      </tbody></table></div>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  mount() {
    this.draw();
    $$('[data-ar]').forEach(b => b.onclick = () => { this.tab = b.dataset.ar; $$('[data-ar]').forEach(x => x.classList.toggle('on', x === b)); this.draw(); });
  },
  draw() {
    const a = AREAS[this.tab], qs = Object.values(a[2]).flat();
    const found = qs.filter(q => qCount(q) > 0), cases = sum(qs.map(qCount));
    $('#ar-list').innerHTML = card('', `${ic(a[1], 16)} ${a[0]}: tekshiruv savollari <small>${qs.length} ta</small>`, `<div class="qlist">${Object.entries(a[2]).map(([g, list]) => `<div class="qgroup">${g}</div>${list.map(q => { const c = qCount(q); return `<div class="q" data-q="${esc(q)}"><span class="${c ? (c >= 30 ? 'bad-c' : 'warn-c') : 'ok-c'}">${ic(c ? 'alert' : 'checkc', 16)}</span><span>${q}</span><span class="res ${c ? (c >= 30 ? 'bad-c' : 'warn-c') : 'ok-c'}" style="font-size:calc(12px * var(--fs, 1));font-weight:650;white-space:nowrap">${c ? c + ' ta holat' : "Holat yo'q"}</span></div>`; }).join('')}`).join('')}</div>`);
    $('#ar-sum').innerHTML = card('', 'Xulosa', `<div class="stats" style="grid-template-columns:1fr 1fr"><div class="stat"><span>Tekshiruv savollari</span><b>${qs.length}</b></div><div class="stat"><span>Holat topilgan</span><b style="color:var(--warning)">${found.length}</b></div><div class="stat"><span>Jami holatlar</span><b>${fmt0(cases)}</b></div><div class="stat"><span>Tekshirilgan yozuvlar</span><b>${fmt0(40000 + hr(a[0]) * 900000)}</b></div></div>
      <div class="sec-t" style="margin:14px 0 6px">Eng ko'p holat topilgan savollar</div>
      ${hbars(qs.map(q => ({ l: q, v: qCount(q) })).sort((x, y) => y.v - x.v).slice(0, 5).map(x => ({ ...x, c: x.v >= 30 ? 'var(--danger)' : 'var(--orange)' })), { fmt: fmt0, lw: 170 })}
      <div class="note info" style="margin-top:12px">${ic('info', 16)}<div>Qonuniy asosga ega farqlar xato deb baholanmaydi: har bir holat hujjatlar bilan qayta tekshiriladi.</div></div>`);
    $$('#ar-list [data-q]').forEach(el => el.onclick = () => {
      const q = el.dataset.q, c = qCount(q);
      if (!c) return toast("Bu savol bo'yicha holat aniqlanmadi", 'checkc');
      openDrawer(`${drHead(q, a[0] + ' · ' + c + ' ta holat')}<div class="dr-b"><div class="tbl-w"><table class="tbl"><thead><tr><th>Tashkilot</th><th>Sana</th><th class="num">Summa, mln</th><th>Xavf</th></tr></thead><tbody>
        ${Array.from({ length: Math.min(8, c) }, (_, i) => { const r = REGIONS[Math.floor(hr(q, i + 20) * 14)]; const rk = hr(q, i + 40); return `<tr class="click" data-go="audit"><td><div class="t-main">${shortReg(r.n)} ${ORG_TYPES[Math.floor(hr(q, i + 30) * ORG_TYPES.length)]}</div><div class="t-sub">${r.n}</div></td><td class="mono">${String(1 + Math.floor(hr(q, i + 50) * 28)).padStart(2, '0')}.${String(1 + Math.floor(hr(q, i + 60) * 10)).padStart(2, '0')}.2026</td><td class="num">${fmt(1 + hr(q, i + 70) * 240)}</td><td>${riskBadge(rk > .8 ? 'crit' : rk > .55 ? 'high' : rk > .25 ? 'mid' : 'low')}</td></tr>`; }).join('')}
        </tbody></table></div>${c > 8 ? `<div class="sub-t">Yana ${c - 8} ta holat…</div>` : ''}</div><div class="dr-f"><button class="btn btn-p" data-go="audit">${ic('clip', 15)} Kamchiliklar ro'yxatiga</button></div>`);
    });
  },
};

/* ===================== 6.4 Affillanganlik grafi ===================== */
PAGES['audit/affil'] = {
  sections: [['af-g', "Bog'liqliklar grafi"], ['af-sig', 'Belgilar va manbalar'], ['af-t', 'Tanlovlar']],
  render() {
    const N = {
      buyer: [380, 62, '1-son quyi tashkilot', 'Buyurtmachi · Toshkent v.', 'org'], kom: [130, 62, 'Komissiya a\'zosi K.', "Xarid komissiyasi", 'person'],
      s1: [140, 222, '«Yetkazib beruvchi A»', 'MChJ · 4 g\'oliblik', 'sup'], s2: [380, 222, '«Yetkazib beruvchi B»', 'MChJ · 2 g\'oliblik', 'sup'], s3: [620, 222, '«Yetkazib beruvchi C»', 'MChJ · 1 g\'oliblik', 'sup'],
      tel: [170, 372, '+998 •• ••• •• 41', 'Umumiy telefon', 'attr'], adr: [400, 372, 'Bir xil yuridik manzil', 'Toshkent v., ••• ko\'chasi', 'attr'], fnd: [630, 372, "Ta'sischi X.", 'Ulush: 51% / 49%', 'person'],
    };
    const E = [['buyer', 's1', 'ok', '4 · 1.21 mlrd'], ['buyer', 's2', 'ok', '2 · 0.74 mlrd'], ['buyer', 's3', 'ok', '1 · 0.40 mlrd'], ['buyer', 'kom', 'ok', ''],
      ['s1', 'tel', 'bad', ''], ['s2', 'tel', 'bad', ''], ['s1', 'adr', 'bad', ''], ['s2', 'adr', 'bad', ''], ['s3', 'adr', 'bad', ''], ['s2', 'fnd', 'wait', ''], ['s3', 'fnd', 'wait', ''], ['kom', 's1', 'unk', 'ehtimoliy, tasdiqlanmagan']];
    const col = { ok: 'var(--border-strong)', bad: 'var(--danger)', wait: 'var(--warning)', unk: 'var(--purple)' };
    const nodeCol = { org: 'var(--primary)', sup: 'var(--orange)', attr: 'var(--danger)', person: 'var(--purple)' };
    const svg = `<svg viewBox="0 0 760 420" width="100%" style="max-height:440px">
      ${E.map(([a, b, t, l]) => { const p = N[a], q = N[b]; const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" style="stroke:${col[t]};stroke-width:${t === 'ok' ? 1.6 : 2.2}" ${t === 'unk' || t === 'wait' ? 'stroke-dasharray="6 5"' : ''}/>${l ? `<rect x="${mx - l.length * 3.1}" y="${my - 10}" width="${l.length * 6.2}" height="18" rx="9" style="fill:var(--surface)"/><text x="${mx}" y="${my + 3}" text-anchor="middle" class="ax" style="font-size:calc(10.5px * var(--fs, 1));fill:${t === 'unk' ? 'var(--purple)' : 'var(--text-2)'}">${l}</text>` : ''}`; }).join('')}
      ${Object.values(N).map(n => `<g><rect x="${n[0] - 96}" y="${n[1] - 24}" width="192" height="48" rx="12" style="fill:var(--surface);stroke:${nodeCol[n[4]]};stroke-width:1.8"/><circle cx="${n[0] - 78}" cy="${n[1]}" r="9" style="fill:${nodeCol[n[4]]};opacity:.9"/><text x="${n[0] - 62}" y="${n[1] - 3}" style="font-size:calc(12px * var(--fs, 1));font-weight:650;fill:var(--text)">${n[2]}</text><text x="${n[0] - 62}" y="${n[1] + 13}" style="font-size:calc(10.5px * var(--fs, 1));fill:var(--muted)">${n[3]}</text></g>`).join('')}
    </svg>`;
    const sig = [['Umumiy telefon raqami (A, B)', 'UZEX tashkilotlar', 'ok', 'Tasdiqlangan'], ['Umumiy yuridik manzil (A, B, C)', 'UZEX tashkilotlar', 'ok', 'Tasdiqlangan'], ["Umumiy ta'sischi (B, C)", "Davlat reyestri", 'wait', "So'rov yuborilgan"], ["Komissiya a'zosi va A rahbari aloqasi", 'Ichki ma\'lumot', 'unk', 'Tasdiqlanmagan'], ['Takliflar narxi farqi 1.2–2.0%', 'Xarid hisobotlari', 'ok', 'Kelishilganlik alomati']];
    const tn = [['UZEX-26-118842', '11.04.2026', 'A, B, C', 'A', 412.0, 1.4], ['UZEX-26-120517', '29.04.2026', 'A, B', 'B', 386.5, 1.9], ['UZEX-26-124906', '17.05.2026', 'A, C, D', 'A', 298.0, 6.8], ['UZEX-26-131140', '02.07.2026', 'A, B, C', 'A', 451.2, 1.2], ['UZEX-26-138821', '20.08.2026', 'B, C', 'C', 402.3, 2.0]];
    return `${pageHead('share', 'Affillanganlik tahlili', "Yetkazib beruvchilar, ta'sischilar, rahbarlar va mas'ul xodimlar o'rtasidagi bog'liqlik belgilari (TZ 6.4)", `<button class="btn" data-toast="Davlat reyestriga qayta so'rov yuborildi (demo)">${ic('refresh', 15)} Reyestrni tekshirish</button><button class="btn btn-p" data-toast="Yurist ko'rib chiqishiga yuborildi (demo)">${ic('scale', 16)} Yuristga yuborish</button>`)}
    <div class="note warn">${ic('alert', 16)}<div>Affillanganlik faqat bir xil telefon yoki manzilga qarab <b>qat'iy xulosa qilinmaydi</b>. Yakuniy baho davlat reyestrlari va qonunchilikdagi aloqadorlik mezonlari asosida beriladi.</div></div>
    <div class="grid g-21">
      ${card('af-g', "Bog'liqliklar grafi <small>RV-2026-0359</small>", svg + legend([{ n: 'Shartnoma aloqasi', c: 'var(--border-strong)', t: 'ln' }, { n: 'Tasdiqlangan umumiy belgi', c: 'var(--danger)', t: 'ln' }, { n: 'Reyestr javobi kutilmoqda', c: 'var(--warning)', t: 'dash' }, { n: 'Tasdiqlanmagan', c: 'var(--purple)', t: 'dash' }]))}
      ${card('af-sig', 'Belgilar va manbalar', sig.map(s => `<div class="qa-step"><span class="${{ ok: 'bad-c', wait: 'warn-c', unk: 'info-c' }[s[2]]}">${ic(s[2] === 'ok' ? 'alert' : s[2] === 'wait' ? 'clock' : 'help', 16)}</span><span><b style="font-weight:600">${s[0]}</b><br><span class="sub-t">Manba: ${s[1]}</span></span><span class="res">${s[3]}</span></div>`).join('') +
        `<div class="stats" style="grid-template-columns:1fr 1fr;margin-top:12px"><div class="stat"><span>Tanlovlar</span><b>9</b></div><div class="stat"><span>A/B/C g'olib</span><b style="color:var(--danger)">7 (78%)</b></div><div class="stat"><span>Jami summa</span><b>2 356.0<small>mln</small></b></div><div class="stat"><span>Ehtimoliy ortiqcha</span><b>~412<small>mln</small></b></div></div>`)}
    </div>
    ${card('af-t', 'Tanlovlar tarixi', `<div class="tbl-w"><table class="tbl"><thead><tr><th>Tanlov</th><th>Sana</th><th>Ishtirokchilar</th><th>G'olib</th><th class="num">Summa, mln</th><th class="num">Takliflar farqi</th></tr></thead><tbody>
      ${tn.map(t => `<tr><td class="mono">${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td><td><b>${t[3]}</b></td><td class="num">${fmt(t[4])}</td><td class="num"><b class="${t[5] < 2.5 ? 'down' : ''}">${fmt(t[5])}%</b></td></tr>`).join('')}
      </tbody></table></div><div class="sub-t" style="margin-top:8px">Takliflar orasidagi farq 2.5% dan kam bo'lsa, kelishilganlik alomati sifatida belgilanadi.</div>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
};

/* ===================== 6.8 Qarzlar yoshi ===================== */
const AGE = { deb: [141.2, 68.4, 39.1, 63.7], kre: [254.8, 109.6, 52.3, 71.2] };
const AGE_L = [['0–30 kun', 'var(--success)'], ['31–60 kun', 'var(--warning)'], ['61–90 kun', 'var(--orange)'], ['90+ kun', 'var(--danger)']];
/* KPI: ikonka, rang va o'tgan oyga nisbatan o'zgarish (%) */
const AGE_UI = [['checkc', 'success'], ['clock', 'warning'], ['hourglass', 'orange'], ['alert', 'danger']];
const AGE_D = { deb: [2.1, -1.4, 0.6, 3.2], kre: [1.2, 0.4, -0.8, 1.9] };
/* Barqaror trend: oxirgi qiymati `end` ga teng */
const ageTrend = (seed, end, n = 12) => Array.from({ length: n }, (_, i) => i === n - 1 ? +end.toFixed(1) : +(end * (.74 + .26 * Math.pow(i / (n - 1), 1.2)) + (hr(seed, i) - .5) * 1.4).toFixed(1));
PAGES['audit/aging'] = {
  sections: [['ag-kpi', 'Muddatlar'], ['ag-reg', 'Hududlar kesimida'], ['ag-tr', '90+ kun dinamikasi'], ['ag-top', "Muddati o'tgan qarzlar"]],
  t: 'deb', b: 3, reg: null, per: 12,
  render() {
    return `${pageHead('hourglass', 'Qarzlar yoshi tahlili', "Debitorlik va kreditorlik qarzlari kelib chiqish manbasi va davomiyligi bo'yicha (TZ 6.8)", `<div class="seg" id="agSeg"><button data-t="deb" class="${this.t === 'deb' ? 'on' : ''}">Debitorlik</button><button data-t="kre" class="${this.t === 'kre' ? 'on' : ''}">Kreditorlik</button></div><button class="btn btn-p" data-toast="Qarzlar yoshi hisoboti tayyorlandi (demo)">${ic('download', 16)} Hisobot</button>`)}
    <div class="dq-kpis" id="ag-kpi"></div>
    <div class="grid ag-grid">
      <section class="card" id="ag-reg">
        <div class="card-h"><h3><span class="card-ic">${ic('pin', 18, 2.2)}</span>Hududlar kesimida <small>bosing — dinamikada ko'rinadi</small></h3><div class="ag-legend" id="agLeg"></div></div>
        <div id="agReg"></div>
      </section>
      <section class="card" id="ag-tr">
        <div class="card-h"><h3><span class="card-ic">${ic('trend', 18, 2.2)}</span>90+ kunlik qarzlar ulushi</h3><div class="seg" id="agPer">${[[3, '3 oy'], [6, '6 oy'], [12, '12 oy']].map(([k, t]) => `<button data-p="${k}" class="${this.per === k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
        <div class="ag-tr-leg" id="agTrLeg"></div>
        <div class="ch" id="ch-age"></div>
        <div class="ag-info" id="agInfo"></div>
      </section>
    </div>
    ${card('ag-top', "Muddati o'tgan yirik qarzlar", `<div class="tbl-w" id="agTop"></div>`).replace('class="card "', 'class="card" style="margin-top:14px"')}`;
  },
  mount() {
    this.draw();
    $('#agSeg').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; this.t = b.dataset.t; $$('#agSeg button').forEach(x => x.classList.toggle('on', x === b)); this.draw(); };
    $('#agPer').onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; this.per = +b.dataset.p; $$('#agPer button').forEach(x => x.classList.toggle('on', x === b)); this.drawTrend(); };
    const pickB = e => { const b = e.target.closest('[data-b]'); if (!b) return; this.b = +b.dataset.b; this.drawKpi(); this.drawReg(); };
    $('#ag-kpi').onclick = pickB; $('#agLeg').onclick = pickB;
    $('#agReg').onclick = e => { const r = e.target.closest('[data-reg]'); if (!r) return; this.reg = this.reg === r.dataset.reg ? null : r.dataset.reg; this.drawReg(); this.drawTrend(); };
  },
  draw() {
    const kre = this.t === 'kre';
    this.rs = REGIONS.map(r => { const t = r.debt * (kre ? 1.56 : 1); const late = .12 + (r.risk - 35) / 160 + hr(r.n, kre ? 2 : 1) * .08; const sh = [1 - late * 2.1, late * .62, late * .48, late]; const s = sum(sh); return { r, t, sh: sh.map(x => x / s) }; });
    this.drawKpi(); this.drawReg(); this.drawTrend();
    const top = [['«Qurilish servis» MChJ', 'Tibbiyot muassasasi', "Qoraqalpog'iston R.", 'DK-2026/77', 523.1, '01.07.2026', 149, 'high'], ['«Energo ta\'minot» AJ', "Xo'jalik boshqarmasi", "Farg'ona v.", 'SH-2025/912', 318.4, '14.03.2026', 258, 'crit'], ['«Oziq-ovqat savdo» MChJ', "O'quv markazi", 'Qashqadaryo v.', 'SH-2026/118', 211.7, '20.06.2026', 160, 'mid'], ['«Texnika plyus» MChJ', '1-son quyi tashkilot', 'Surxondaryo v.', 'SH-2026/233', 164.0, '05.08.2026', 114, 'mid'], ['«Avto servis» XK', 'Hududiy boshqarma', 'Jizzax v.', 'SH-2025/604', 97.3, '30.11.2025', 362, 'crit']];
    $('#agTop').innerHTML = `<table class="tbl"><thead><tr><th>Kontragent</th><th>Tashkilot</th><th>Asos</th><th class="num">Summa, mln</th><th>Shakllangan</th><th class="num">Kun</th><th>Undirilmaslik xavfi</th></tr></thead><tbody>${top.map(t => `<tr><td class="t-main">${t[0]}</td><td><div>${t[1]}</div><div class="t-sub">${t[2]}</div></td><td class="mono">${t[3]}</td><td class="num">${fmt(t[4])}</td><td>${t[5]}</td><td class="num"><b class="down">${t[6]}</b></td><td>${riskBadge(t[7])}</td></tr>`).join('')}</tbody></table>`;
  },
  /* 1. Muddat kartochkalari — bosilsa hududlar shu muddat bo'yicha saralanadi */
  drawKpi() {
    const v = AGE[this.t], tot = sum(v), d = AGE_D[this.t];
    $('#ag-kpi').innerHTML = AGE_L.map((a, i) => { const [icn, c] = AGE_UI[i], good = i === 0 ? d[i] >= 0 : d[i] <= 0;
      return `<button class="card dq-kpi ag-kpi ${i === this.b ? 'sel' : ''}" data-b="${i}" style="--c:var(--${c})" title="Hududlarni ${a[0]} ulushi bo'yicha saralash">
        <span class="dq-kpi-ic" style="background:linear-gradient(135deg, color-mix(in srgb, var(--${c}) 80%, #fff), var(--${c}))">${ic(icn, 20, 2.2)}</span>
        <span class="dq-kpi-b"><span class="dq-kpi-l">${a[0]}</span><b>${fmt(v[i])}<small>mlrd</small></b>
          <span class="dq-d ${good ? 'good' : 'bad'}">${ic(d[i] >= 0 ? 'tup' : 'tdown', 12, 2.6)} ${d[i] > 0 ? '+' : ''}${fmt(d[i])}%</span><span class="ag-share">${fmt(v[i] / tot * 100)}% ulush</span></span>
        ${dqSpark(ageTrend(this.t + i, v[i]), c, 'ags' + i)}</button>`; }).join('');
  },
  /* 2. Hududlar: taqsimot chizig'i + har bir muddat foizi */
  drawReg() {
    const b = this.b, rs = this.rs.slice().sort((x, y) => y.sh[b] - x.sh[b]);
    $('#agLeg').innerHTML = AGE_L.map((a, i) => `<button data-b="${i}" class="${i === b ? 'on' : ''}" style="--c:${a[1]}"><i></i>${a[0]}</button>`).join('');
    $('#agReg').innerHTML = `<div class="ag-row ag-head"><span>Hudud</span><span>Muddatlar taqsimoti</span>${AGE_L.map((a, i) => `<span class="ag-p ${i === b ? 'on' : ''}" style="--c:${a[1]}">${a[0].replace(' kun', '')}</span>`).join('')}<span class="ag-t">Jami</span></div>` +
      rs.map(x => `<div class="ag-row ${this.reg === x.r.id ? 'sel' : ''}" data-reg="${x.r.id}" title="${x.r.n}: dinamikani ko'rish">
        <span class="ag-n">${x.r.n}</span>
        <div class="ag-stack">${x.sh.map((s, i) => `<i class="${i === b ? 'on' : ''}" style="width:${s * 100}%;background:${AGE_L[i][1]}" title="${AGE_L[i][0]}: ${fmt(x.t * s)} mlrd (${fmt(s * 100)}%)"></i>`).join('')}</div>
        ${x.sh.map((s, i) => `<span class="ag-p ${i === b ? 'on' : ''}" style="--c:${AGE_L[i][1]}">${fmt(s * 100)}%</span>`).join('')}
        <span class="ag-t">${fmt(x.t)}<small> mlrd</small></span></div>`).join('');
  },
  /* 3. 90+ dinamikasi: Respublika + tanlangan hudud (yoki eng yuqori 2 ta hudud) */
  drawTrend() {
    const v = AGE[this.t], resp = v[3] / sum(v) * 100, n = this.per;
    const sel = this.reg ? [this.rs.find(x => x.r.id === this.reg)] : this.rs.slice().sort((x, y) => y.sh[3] - x.sh[3]).slice(0, 2);
    const cols = ['var(--danger)', 'var(--orange)'];
    const series = sel.map((x, k) => ({ name: x.r.n, data: ageTrend(this.t + x.r.id, x.sh[3] * 100).slice(-n), color: cols[k], area: true })).concat([{ name: 'Respublika', data: ageTrend(this.t + 'resp', resp).slice(-n), color: 'var(--primary)', area: true }]);
    $('#agTrLeg').innerHTML = series.map(s => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join('') + (this.reg ? `<button class="ag-clear" data-clear>${ic('x', 12, 2.4)} Hududni olib tashlash</button>` : '');
    const cl = $('#agTrLeg [data-clear]'); if (cl) cl.onclick = () => { this.reg = null; this.drawReg(); this.drawTrend(); };
    CHARTS.length = 0;
    chart('ch-age', lineChart, { height: 250, labels: MONTHS.slice(-n), min: 0, max: 50, ticks: 5, yfmt: v => fmt0(v) + '%', lfmt: v => fmt(v), tfmt: v => fmt(v) + '%', endBadge: true, series });
    const first = series.at(-1).data[0], d = resp - first;
    $('#agInfo').innerHTML = `<span class="ag-info-ic">${ic('info', 20, 2.2)}</span><div><span class="sub-t">Respublika · 90+ kunlik ${this.t === 'deb' ? 'debitorlik' : 'kreditorlik'} ulushi</span><b>${fmt(resp)}<small>%</small></b></div>
      <span class="dq-d ${d > 0 ? 'bad' : 'good'}">${ic(d >= 0 ? 'tup' : 'tdown', 12, 2.6)} ${d > 0 ? '+' : ''}${fmt(d)} p.p. · ${n} oyda</span>
      <svg class="ag-info-bars" viewBox="0 0 90 40" aria-hidden="true">${[10, 14, 12, 18, 22, 20, 27, 32].map((h, i) => `<rect x="${i * 11.5}" y="${40 - h}" width="8" height="${h}" rx="2"/>`).join('')}</svg>`;
  },
};

/* ===================== 6.13 Revizor tasdiqlash navbati ===================== */
const REVIEW = { pending: FINDINGS.filter(f => ['Tekshiruvda', 'Javob kutilmoqda'].includes(f.st)).map(f => f.id), done: [], ok: 128, rej: 19 };
PAGES['audit/review'] = {
  sections: [['rv-stats', "Ko'rsatkichlar"], ['rv-q', 'Kutilayotganlar'], ['rv-done', 'Qaror qabul qilinganlar']],
  render() {
    return `${pageHead('gavel', 'Revizor tasdiqlashi', "SI topgan shubhali holat faqat revizor qaroridan keyin rasmiy kamchilikka aylanadi (TZ 6.13, 15)", '')}
    <div class="grid g-4" id="rv-stats"></div>
    <div class="grid g-21"><div id="rv-q"></div>${card('rv-done', 'Qaror qabul qilinganlar <small>bugun</small>', `<div id="rvDone"></div>`)}</div>`;
  },
  mount() { this.draw(); },
  draw() {
    const acc = REVIEW.ok / (REVIEW.ok + REVIEW.rej) * 100;
    $('#rv-stats').innerHTML = [['Kutilmoqda', REVIEW.pending.length, 'warning'], ['Bugun ko\'rib chiqildi', REVIEW.done.length, 'primary'], ['SI aniqligi (tasdiqlangan ulush)', fmt(acc) + '%', 'success'], ["O'rtacha ko'rib chiqish", '18 daq', 'purple']].map(s => `<div class="card" style="padding:14px 16px;border-left:3px solid var(--${s[2]})"><div class="sub-t" style="font-weight:600">${s[0]}</div><div class="kpi-v" style="margin-top:4px">${s[1]}</div></div>`).join('');
    $('#rv-q').innerHTML = card('', `Kutilayotgan holatlar <small>${REVIEW.pending.length} ta</small>`, REVIEW.pending.length ? REVIEW.pending.map(id => { const f = FINDINGS.find(x => x.id === id); const conf = Math.round(62 + hr(id) * 33); return `<div class="ins" data-rid="${id}">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span class="mono sub-t">${id}</span><span style="display:flex;gap:6px">${riskBadge(f.risk)}<span class="tag">${f.cat}</span></span></div>
      <b style="font-size:calc(14px * var(--fs, 1))">${f.title}</b><span class="sub-t">${f.org}, ${f.reg} · ${f.date} · ${f.sum ? fmt(f.sum) + ' mln so\'m' : '—'}</span>
      <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:calc(12px * var(--fs, 1));color:var(--text-2)"><span>${ic('sparkles', 13)} SI ishonchi: <b style="color:var(--text)">${conf}%</b></span><span>${ic('db', 13)} Dalillar: <b style="color:var(--text)">${3 + Math.round(hr(id, 2) * 6)}</b></span><span>${ic('help', 13)} Muqobil izohlar: <b style="color:var(--text)">3 ta tekshirildi</b></span></div>
      <textarea class="rv-note" placeholder="Revizor izohi (majburiy emas)"></textarea>
      <div class="acts"><button class="btn btn-sm btn-p" data-dec="ok">${ic('check', 13)} Kamchilik deb tasdiqlash</button><button class="btn btn-sm" data-dec="rej">${ic('x', 13)} Rad etish (asosli holat)</button><button class="btn btn-sm" data-dec="more">${ic('search', 13)} Qo'shimcha dalil</button><button class="btn btn-sm btn-ghost" data-fid="${id}">${ic('eye', 13)} Tafsilot</button></div></div>`; }).join('') : `<div class="note ok">${ic('checkc', 16)}<div>Barcha holatlar ko'rib chiqildi.</div></div>`);
    $('#rvDone').innerHTML = REVIEW.done.length ? REVIEW.done.map(d => `<div class="qa-step"><span class="${d.dec === 'ok' ? 'bad-c' : d.dec === 'rej' ? 'ok-c' : 'warn-c'}">${ic(d.dec === 'ok' ? 'alert' : d.dec === 'rej' ? 'checkc' : 'clock', 16)}</span><span><b style="font-weight:600">${d.id}</b><br><span class="sub-t">${d.note || 'Izohsiz'}</span></span><span class="res">${{ ok: 'Kamchilik tasdiqlandi', rej: 'Rad etildi', more: "Dalil so'raldi" }[d.dec]}<br><span class="sub-t">${d.t}</span></span></div>`).join('') : `<div class="sub-t">Hali qaror qabul qilinmagan. Chapdagi holatlardan birini tasdiqlang yoki rad eting.</div>`;
    $$('#rv-q [data-dec]').forEach(b => b.onclick = () => {
      const box = b.closest('[data-rid]'), id = box.dataset.rid, dec = b.dataset.dec, note = $('.rv-note', box).value.trim();
      const now = new Date(); REVIEW.done.unshift({ id, dec, note, t: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') });
      if (dec !== 'more') { REVIEW.pending = REVIEW.pending.filter(x => x !== id); if (dec === 'ok') REVIEW.ok++; else REVIEW.rej++; }
      toast({ ok: 'Kamchilik tasdiqlandi — nazorat kartochkasi yaratildi', rej: 'Holat asosli deb rad etildi — SI modeli uchun fikr saqlandi', more: "Tashkilotdan qo'shimcha dalil so'raldi" }[dec]);
      this.draw();
    });
    $$('#rv-q [data-fid]').forEach(b => b.onclick = () => openFinding(FINDINGS.find(f => f.id === b.dataset.fid)));
  },
};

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
PAGES.legal.sections.push(['l-check', 'Operatsiyani tekshirish']);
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
