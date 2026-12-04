'use strict';
/* =====================================================================
   Boshqaruv markazi:
   · Boshqaruv sahifasi — menyudan olingan bo'limlar (Analitika, Reviziya, Xavflar,
     Ijrochilar, Hisobotlar, Integratsiya) va tizim sahifalari kartochkalar ko'rinishida.
     Kartochka bosilganda bo'limning o'z sahifasi ochiladi (manzil o'zgarmaydi).
   · Foydalanuvchi uchun qo'llanma — video darslar: markazda pleyer, yonida darslar ketma-ketligi.
     Administrator dars videosini yuklaydi; video shu brauzerda (IndexedDB) saqlanadi.
   ===================================================================== */
ICONS.video = '<path d="m16 13 5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>';
ICONS.upload = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>';
ICONS.skipf = '<path d="m5 4 10 8-10 8z"/><path d="M19 5v14"/>';
ICONS.skipb = '<path d="m19 20-10-8 10-8z"/><path d="M5 19V5"/>';
ICONS.grad = '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>';

/* Boshqaruv ichki sahifalari tartibi: ... Ko'rinish › Video qo'llanma › Menyu qamrovi */
(() => {
  const sp = NAV.find(n => n.id === 'settings').pages, cov = sp.findIndex(p => p[0] === 'settings/coverage');
  const c = cov >= 0 ? sp.splice(cov, 1)[0] : null;
  sp.push(['settings/guide', "Video qo'llanma", 'video']);
  if (c) sp.push(c);
})();

/* ===================== Boshqaruv sahifasi ===================== */
/* go — ochiladigan sahifa; c — rang; d — qisqa tavsif */
const HUB = [
  { id: 'hb-an', t: 'Tahlil va nazorat', s: "Avval menyuda turgan tahliliy bo'limlar", items: [
    { go: 'analytics', t: 'Analitika', icon: 'bar', c: 'primary', d: "Moliyaviy ko'rsatkichlar, tashkilotlar taqqoslash, ma'lumotlar sifati va boshqaruv tavsiyalari" },
    { go: 'audit', t: 'Reviziya', icon: 'clip', c: 'danger', d: "Faol reviziyalar, yo'nalishlar, affillanganlik, qarzlar yoshi va revizor tasdiqlashi" },
    { go: 'risks', t: 'Xavflar', icon: 'alert', c: 'orange', d: "Xavflar reyestri, issiqlik xaritasi, toifalar dinamikasi va baholash mezonlari" },
    { go: 'staff', t: 'Ijrochilar', icon: 'users', c: 'purple', d: 'Ijrochilar faoliyati, xavf signallari, qayta ishlash vaqti va audit jurnali' },
    { go: 'reports', t: 'Hisobotlar', icon: 'file', c: 'cyan', d: 'SI tayyorlagan tahliliy va revizion hisobotlar, rejalashtirilgan avtomatik hisobotlar' },
  ] },
  { id: 'hb-sys', t: 'Tizim', s: "Integratsiya, foydalanuvchilar va tizim sozlamalari", items: [
    { go: 'integration', t: 'Integratsiya', icon: 'puzzle', c: 'primary', d: 'Ichki manbalar holati va tashqi platformalar: my.soliq.uz, Didox, UzASBO, xarid.uzex.uz va boshqalar' },
    { go: 'settings/access', t: 'Foydalanuvchilar va rollar', icon: 'users', c: 'purple', d: "Hisoblar, ruxsatlar matritsasi, ma'lumot doirasi, xavfsizlik siyosati va kirish tarixi" },
    { go: 'settings/system', t: 'Tizim holati', icon: 'sliders', c: 'success', d: 'Integratsiya va xavfsizlik holati, rollar va vakolatlar, nazorat qoidalari katalogi' },
    { go: 'settings/appearance', t: "Ko'rinish", icon: 'palette', c: 'pink', d: "Shrift turi va o'lchami, tizim ranglari, kartochka sarlavhasi foni" },
    { go: 'settings/coverage', t: 'Menyu qamrovi', icon: 'grid', c: 'warning', d: "TZ 9: har bir E-Moliya menyusi bo'yicha SI talablari matritsasi" },
  ] },
  { id: 'hb-help', t: "Qo'llanma", s: "Tizimdan foydalanishni o'rganish", items: [
    { go: 'settings/guide', t: "Foydalanuvchi uchun qo'llanma video", icon: 'video', c: 'cyan', d: "Tizimdan foydalanish bo'yicha video darslar: markazda pleyer, yonida darslar ketma-ketligi", guide: true },
  ] },
];
/* Kartochkadagi ichki sahifalar (bo'lim menyusidan) */
const hubSubs = go => { const n = NAV.find(x => x.id === go); return n && n.pages && n.pages.length > 1 ? n.pages.filter(p => canAccess(p[0])).map(p => p[1]) : []; };

PAGES.settings = {
  q: '',
  /* Bo'limlar — faqat foydalanuvchiga ochiq kartochkasi bor guruhlar */
  get sections() { return HUB.filter(g => g.items.some(i => canAccess(i.go))).map(g => [g.id, g.t]); },
  render() {
    const total = HUB.reduce((s, g) => s + g.items.filter(i => canAccess(i.go)).length, 0);
    return `${pageHead('sliders', 'Boshqaruv', "Tahliliy bo'limlar, tizim sozlamalari va foydalanuvchi qo'llanmasi — bir joyda", `<label class="hub-search">${ic('search', 16)}<input id="hubQ" type="search" placeholder="Bo'lim nomi bo'yicha qidirish" value="${esc(this.q)}" autocomplete="off"></label>`)}
    <div class="hub-sum sub-t">${ic('grid', 14)} Sizga ochiq: <b>${total} ta bo'lim</b></div>
    <div id="hubBody"></div>`;
  },
  mount() {
    this.draw();
    $('#hubQ').oninput = debounce(e => { this.q = e.target.value.trim(); this.draw(); }, 120);
  },
  draw() {
    const q = this.q.toLowerCase(), seen = GUIDE.seen();
    const html = HUB.map(g => {
      const items = g.items.filter(i => canAccess(i.go) && (!q || (i.t + ' ' + i.d + ' ' + hubSubs(i.go).join(' ')).toLowerCase().includes(q)));
      if (!items.length) return '';
      return `<section class="hub-grp" id="${g.id}"><div class="hub-gh"><h2>${g.t}</h2><span class="sub-t">${g.s}</span></div>
        <div class="hub-grid">${items.map(i => {
          const subs = hubSubs(i.go), n = GUIDE_LESSONS.length;
          const meta = i.guide ? `<span class="tag">${ic('play', 11)} ${n} ta dars</span><span class="tag">${ic('checkc', 11)} ${GUIDE_LESSONS.filter(l => seen.includes(l.id)).length} ta ko'rildi</span>`
            : subs.slice(0, 4).map(s => `<span class="tag">${s}</span>`).join('') + (subs.length > 4 ? `<span class="tag">+${subs.length - 4}</span>` : '');
          return `<a class="hub-card" href="${toHash(i.go)}" style="--hc:var(--${i.c});--hs:var(--${i.c}-soft)">
            <span class="hub-ic">${ic(i.icon, 22, 2)}</span>
            <span class="hub-t"><b>${i.t}</b><span class="hub-d">${i.d}</span>${meta ? `<span class="hub-m">${meta}</span>` : ''}</span>
            <span class="hub-go">${ic('arrowr', 17)}</span></a>`;
        }).join('')}</div></section>`;
    }).join('');
    $('#hubBody').innerHTML = html || `<div class="ig-empty">${ic('search', 22)}<b>Hech narsa topilmadi</b><span>Boshqa nom bilan qidirib ko'ring.</span></div>`;
  },
};

/* ===================== Foydalanuvchi uchun qo'llanma (video darslar) ===================== */
/* src — server yo'li (masalan 'videos/01-kirish.mp4'). Bo'sh bo'lsa, administrator videoni sahifada yuklaydi. */
const GUIDE_LESSONS = [
  { id: 'L1', t: 'Tizimga kirish va rollar', mod: 'Kirish', d: "ERI kaliti yoki login orqali kirish, rolni almashtirish, profil va faol sessiyalar.", src: '' },
  { id: 'L2', t: "Bosh sahifa: asosiy ko'rsatkichlar", mod: 'Bosh sahifa', d: "KPI kartochkalar, hududlar xaritasi, filtrlar va diagrammalardan foydalanish.", src: '' },
  { id: 'L3', t: 'Monitoring: ogohlantirishlar bilan ishlash', mod: 'Monitoring', d: "Real vaqt oqimi, xavf darajalari, ogohlantirishni ochish va mas'ulga yuborish.", src: '' },
  { id: 'L4', t: "AI chat: savol berish va javobni tekshirish", mod: 'AI Chat', d: "Savolni to'g'ri berish, suhbat konteksti, diagramma bilan ishlash, ovozli xabar va manbani tekshirish.", src: '' },
  { id: 'L5', t: 'Qonunchilik va AI norma nazorati', mod: 'Qonunchilik', d: "Normativ baza, tahrirlar tarixi, AI norma nazorati va qonun doirasidagi AI chat.", src: '' },
  { id: 'L6', t: 'Topshiriqlar: kamchiliklar ijrosi', mod: 'Topshiriqlar', d: "Nazorat kartochkalari, muddatlar, tashkilot javobi va SI qayta tekshiruvi.", src: '' },
  { id: 'L7', t: 'Hisobotlar va eksport', mod: 'Boshqaruv', d: "Tayyor hisobotlarni yuklab olish, avtomatik hisobotlarni rejalashtirish.", src: '' },
  { id: 'L8', t: "Boshqaruv: foydalanuvchilar, ko'rinish va sozlamalar", mod: 'Boshqaruv', d: "Foydalanuvchi qo'shish, ruxsatlar matritsasi, shrift va ranglarni sozlash.", src: '' },
];
const GUIDE_MAX = 500 * 1024 * 1024;
const GUIDE = {
  db: null, urls: {}, dur: {},
  seen: () => { try { return JSON.parse(localStorage.getItem('em-guide-seen') || '[]'); } catch (e) { return []; } },
  setSeen(id, on) { const s = this.seen().filter(x => x !== id); if (on) s.push(id); try { localStorage.setItem('em-guide-seen', JSON.stringify(s)); } catch (e) { /* bo'sh */ } },
  /* IndexedDB: { id, t, d, mod, blob, name, custom } */
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise(res => {
      if (!window.indexedDB) return res(null);
      let r; try { r = indexedDB.open('em-guide', 1); } catch (e) { return res(null); }
      r.onupgradeneeded = () => r.result.createObjectStore('lessons', { keyPath: 'id' });
      r.onsuccess = () => { this.db = r.result; res(this.db); };
      r.onerror = () => res(null);
    });
  },
  async all() { const db = await this.open(); if (!db) return []; return new Promise(res => { const q = db.transaction('lessons').objectStore('lessons').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); }); },
  async put(rec) { const db = await this.open(); if (!db) throw new Error('nodb'); return new Promise((res, rej) => { const tx = db.transaction('lessons', 'readwrite'); tx.objectStore('lessons').put(rec); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); },
  async del(id) { const db = await this.open(); if (!db) return; return new Promise(res => { const tx = db.transaction('lessons', 'readwrite'); tx.objectStore('lessons').delete(id); tx.oncomplete = res; tx.onerror = res; }); },
  url(id, blob) { if (!this.urls[id]) this.urls[id] = URL.createObjectURL(blob); return this.urls[id]; },
  drop(id) { if (this.urls[id]) { URL.revokeObjectURL(this.urls[id]); delete this.urls[id]; } },
};
const mmssG = s => !isFinite(s) || s <= 0 ? '' : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

PAGES['settings/guide'] = {
  sections: [['vg-player', 'Video pleyer'], ['vg-list', 'Darslar ketma-ketligi']],
  list: GUIDE_LESSONS.slice(), cur: null,
  canEdit: () => !state.role || (typeof PERM !== 'undefined' && PERM[state.role].settings === 'f'),
  render() {
    const edit = this.canEdit();
    return `${pageHead('video', "Foydalanuvchi uchun qo'llanma", "Tizimdan foydalanish bo'yicha video darslar — tartib bilan ko'ring", edit ? `<button class="btn btn-p" id="vgAdd">${ic('plus', 16)} Dars qo'shish</button>` : '')}
    <div class="vg">
      <section class="card vg-main" id="vg-player"><div class="vg-stage" id="vgStage"></div><div class="vg-info" id="vgInfo"></div></section>
      <aside class="card vg-side" id="vg-list"><div class="vg-sh"><div><h3>${ic('grad', 16)} Darslar</h3><span class="sub-t" id="vgCount"></span></div></div>
        <div class="vg-prog"><i id="vgProg"></i></div>
        <div class="vg-list" id="vgList"></div>
        ${edit ? `<div class="note info vg-note">${ic('info', 15)}<div>Yuklangan video shu brauzerda saqlanadi (demo). Haqiqiy tizimda server <span class="mono">videos/</span> papkasiga joylanadi va barcha foydalanuvchilarga ko'rinadi.</div></div>` : ''}
      </aside>
      <input type="file" id="vgFile" accept="video/*" hidden>
    </div>`;
  },
  async mount() {
    const saved = await GUIDE.all();
    if (state.page !== 'settings/guide') return;
    const base = GUIDE_LESSONS.map(l => { const s = saved.find(x => x.id === l.id); return s ? { ...l, blob: s.blob, name: s.name } : { ...l }; });
    this.list = base.concat(saved.filter(s => s.custom).sort((a, b) => a.added - b.added).map(s => ({ ...s })));
    let cur = null; try { cur = localStorage.getItem('em-guide-cur'); } catch (e) { /* bo'sh */ }
    this.cur = this.list.some(l => l.id === cur) ? cur : (this.list.find(l => !GUIDE.seen().includes(l.id)) || this.list[0]).id;
    this.drawList(); this.drawPlayer();
    $('#vgList').onclick = e => { const it = e.target.closest('[data-vl]'); if (it) this.pick(it.dataset.vl, true); };
    $('#vgList').onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-vl]')) { e.preventDefault(); this.pick(e.target.dataset.vl, true); } };
    const add = $('#vgAdd'); if (add) add.onclick = () => this.addModal();
    $('#vgFile').onchange = e => { const f = e.target.files[0]; if (f) this.attach(this.cur, f); };
    /* Videolarning davomiyligini aniqlash */
    this.list.forEach(l => this.probe(l));
  },
  src(l) { return l.blob ? GUIDE.url(l.id, l.blob) : l.src || ''; },
  probe(l) {
    const s = this.src(l); if (!s || GUIDE.dur[l.id]) return;
    const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true;
    v.onloadedmetadata = () => { GUIDE.dur[l.id] = v.duration; if (state.page === 'settings/guide') this.drawList(); v.removeAttribute('src'); v.load(); };
    v.src = s;
  },
  idx() { return this.list.findIndex(l => l.id === this.cur); },
  pick(id, play) {
    if (id === this.cur && play) { const v = $('#vgVideo'); if (v) v.play().catch(() => {}); return; }
    this.cur = id; try { localStorage.setItem('em-guide-cur', id); } catch (e) { /* bo'sh */ }
    this.drawList(); this.drawPlayer(play);
  },
  drawList() {
    const seen = GUIDE.seen(), done = this.list.filter(l => seen.includes(l.id)).length;
    $('#vgCount').textContent = `${this.list.length} ta dars · ${done} ta ko'rildi`;
    $('#vgProg').style.width = (this.list.length ? done / this.list.length * 100 : 0) + '%';
    $('#vgList').innerHTML = this.list.map((l, i) => {
      const on = l.id === this.cur, has = !!this.src(l), ok = seen.includes(l.id), d = mmssG(GUIDE.dur[l.id]);
      return `<div class="vg-item ${on ? 'on' : ''} ${has ? '' : 'empty'}" data-vl="${l.id}" tabindex="0" aria-label="${i + 1}-dars: ${esc(l.t)}">
        <span class="vg-th"><b>${i + 1}</b>${on ? `<i class="vg-eq"><s></s><s></s><s></s></i>` : ic(has ? 'play' : 'clock', 15, 2.2)}${d ? `<em>${d}</em>` : ''}</span>
        <span class="vg-it"><b title="${esc(l.t)}">${esc(l.t)}</b><span class="sub-t">${esc(l.mod || '')}${has ? '' : ' · video kutilmoqda'}</span></span>
        ${ok ? `<span class="vg-ok" title="Ko'rildi">${ic('checkc', 16)}</span>` : ''}</div>`;
    }).join('');
  },
  drawPlayer(play) {
    const i = this.idx(), l = this.list[i], s = this.src(l), edit = this.canEdit(), seen = GUIDE.seen().includes(l.id);
    $('#vgStage').innerHTML = s ? `<video id="vgVideo" controls playsinline preload="metadata" src="${esc(s)}"></video>`
      : `<div class="vg-empty"><span class="vg-big">${ic('video', 34, 1.8)}</span><b>Bu dars videosi hali yuklanmagan</b><span>${edit ? "Video faylni tanlang (MP4, WebM) — dars shu yerda ko'rinadi." : "Video tez orada qo'shiladi. Boshqa darslarni ko'rishingiz mumkin."}</span>${edit ? `<button class="btn btn-p" data-vg="upload">${ic('upload', 16)} Video yuklash</button>` : ''}</div>`;
    const prev = this.list[i - 1], next = this.list[i + 1];
    $('#vgInfo').innerHTML = `<div class="vg-ih"><div><span class="vg-n">${i + 1}-dars · ${this.list.length} tadan${l.mod ? ` · ${esc(l.mod)}` : ''}</span><h2>${esc(l.t)}</h2></div>
        <div class="vg-nav"><button class="btn btn-sm" data-vg="prev" ${prev ? '' : 'disabled'} title="${prev ? esc(prev.t) : ''}">${ic('skipb', 13)} Oldingi</button><button class="btn btn-sm btn-p" data-vg="next" ${next ? '' : 'disabled'} title="${next ? esc(next.t) : ''}">Keyingi ${ic('skipf', 13)}</button></div></div>
      <p class="vg-d">${esc(l.d || '')}</p>
      <div class="vg-acts"><button class="btn btn-sm ${seen ? 'vg-seen' : ''}" data-vg="seen">${ic('checkc', 14)} ${seen ? "Ko'rildi" : "Ko'rildi deb belgilash"}</button>
        ${edit && s ? `<button class="btn btn-sm" data-vg="upload">${ic('upload', 14)} Videoni almashtirish</button>` : ''}
        ${edit && (l.blob || l.custom) ? `<button class="btn btn-sm btn-danger" data-vg="del">${ic('trash', 14)} ${l.custom ? "Darsni o'chirish" : "Videoni o'chirish"}</button>` : ''}
        ${l.name ? `<span class="sub-t vg-fn">${ic('file', 13)} ${esc(l.name)}</span>` : ''}</div>`;
    $('#vgInfo').onclick = $('#vgStage').onclick = e => { const b = e.target.closest('[data-vg]'); if (b) this.act(b.dataset.vg); };
    const v = $('#vgVideo');
    if (v) {
      v.onloadedmetadata = () => { if (!GUIDE.dur[l.id]) { GUIDE.dur[l.id] = v.duration; this.drawList(); } };
      v.ontimeupdate = () => { if (v.duration && v.currentTime / v.duration > .9 && !GUIDE.seen().includes(l.id)) { GUIDE.setSeen(l.id, true); this.drawList(); this.drawSeenBtn(true); } };
      v.onended = () => { if (next) toast(`Dars yakunlandi. Keyingisi: ${next.t}`, 'checkc'); else toast("Barcha darslar yakunlandi — tabriklaymiz!", 'checkc'); };
      v.onerror = () => toast("Videoni ochib bo'lmadi: fayl topilmadi yoki format qo'llab-quvvatlanmaydi", 'alert');
      if (play) v.play().catch(() => {});
    }
  },
  drawSeenBtn(on) { const b = $('[data-vg="seen"]'); if (b) { b.classList.toggle('vg-seen', on); b.innerHTML = `${ic('checkc', 14)} ${on ? "Ko'rildi" : "Ko'rildi deb belgilash"}`; } },
  act(a) {
    const i = this.idx(), l = this.list[i];
    if (a === 'prev' && i > 0) this.pick(this.list[i - 1].id, true);
    else if (a === 'next' && i < this.list.length - 1) this.pick(this.list[i + 1].id, true);
    else if (a === 'seen') { const on = !GUIDE.seen().includes(l.id); GUIDE.setSeen(l.id, on); this.drawList(); this.drawSeenBtn(on); }
    else if (a === 'upload') { const f = $('#vgFile'); f.value = ''; f.click(); }
    else if (a === 'del') this.remove(l);
  },
  check(f) {
    if (!/^video\//.test(f.type) && !/\.(mp4|webm|ogv|mov|m4v)$/i.test(f.name)) { toast('Faqat video fayl yuklash mumkin (MP4, WebM)', 'alert'); return false; }
    if (f.size > GUIDE_MAX) { toast("Video 500 MB dan katta bo'lmasligi kerak", 'alert'); return false; }
    return true;
  },
  async attach(id, f) {
    if (!this.check(f)) return;
    const l = this.list.find(x => x.id === id);
    try { await GUIDE.put({ id: l.id, t: l.t, d: l.d, mod: l.mod, blob: f, name: f.name, custom: !!l.custom, added: l.added || Date.now() }); }
    catch (e) { return toast("Videoni saqlab bo'lmadi: brauzer xotirasi yetarli emas", 'alert'); }
    GUIDE.drop(l.id); delete GUIDE.dur[l.id];
    l.blob = f; l.name = f.name;
    toast(`"${l.t}" darsiga video yuklandi`, 'upload');
    this.drawList(); this.drawPlayer(); this.probe(l);
  },
  async remove(l) {
    await GUIDE.del(l.id); GUIDE.drop(l.id); delete GUIDE.dur[l.id];
    if (l.custom) {
      const i = this.idx(); this.list = this.list.filter(x => x.id !== l.id); GUIDE.setSeen(l.id, false);
      this.cur = (this.list[i] || this.list[i - 1] || this.list[0]).id;
      toast("Dars o'chirildi", 'trash');
    } else { delete l.blob; delete l.name; toast("Dars videosi o'chirildi", 'trash'); }
    this.drawList(); this.drawPlayer();
  },
  addModal() {
    const mods = ['Bosh sahifa', 'Monitoring', 'AI Chat', 'Qonunchilik', 'Topshiriqlar', 'Boshqaruv', 'Umumiy'];
    openModal(`${drHead("Yangi dars qo'shish", "Dars ro'yxat oxiriga qo'shiladi")}<div class="dr-b">
      <label class="form-r">Dars nomi<input id="vaT" placeholder="Masalan: Filtrlar bilan ishlash" maxlength="90"></label>
      <label class="form-r">Qisqa tavsif<textarea id="vaD" placeholder="Darsda nimalar ko'rsatiladi?" style="min-height:70px"></textarea></label>
      <label class="form-r">Bo'lim<select id="vaM">${mods.map(m => `<option>${m}</option>`).join('')}</select></label>
      <div class="form-r">Video fayl<label class="vg-drop" id="vaDrop">${ic('upload', 20)}<span id="vaFn">Faylni tanlang yoki shu yerga tashlang · MP4, WebM · 500 MB gacha</span><input type="file" id="vaF" accept="video/*" hidden></label></div>
      <span class="err-t" id="vaErr"></span></div>
      <div class="dr-f" style="justify-content:flex-end"><button class="btn" data-close>Bekor qilish</button><button class="btn btn-p" id="vaSave">${ic('check', 15)} Qo'shish</button></div>`);
    let file = null;
    const setF = f => { if (f && this.check(f)) { file = f; $('#vaFn').textContent = f.name; $('#vaDrop').classList.add('ok'); } };
    $('#vaF').onchange = e => setF(e.target.files[0]);
    const dr = $('#vaDrop');
    dr.ondragover = e => { e.preventDefault(); dr.classList.add('over'); };
    dr.ondragleave = () => dr.classList.remove('over');
    dr.ondrop = e => { e.preventDefault(); dr.classList.remove('over'); setF(e.dataTransfer.files[0]); };
    $('#vaSave').onclick = async () => {
      const t = $('#vaT').value.trim();
      if (!t) { $('#vaErr').textContent = 'Dars nomini kiriting'; return; }
      if (!file) { $('#vaErr').textContent = 'Video faylni tanlang'; return; }
      const rec = { id: 'U' + Date.now(), t, d: $('#vaD').value.trim(), mod: $('#vaM').value, blob: file, name: file.name, custom: true, added: Date.now() };
      try { await GUIDE.put(rec); } catch (e) { $('#vaErr').textContent = "Saqlab bo'lmadi: brauzer xotirasi yetarli emas"; return; }
      closeModal(); this.list.push(rec); toast(`"${t}" darsi qo'shildi`, 'checkc');
      this.pick(rec.id); this.probe(rec);
    };
    setTimeout(() => $('#vaT').focus(), 50);
  },
};
