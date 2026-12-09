'use strict';
/* =====================================================================
   Kirish (login) va rollar:
   ERI yoki login-parol → hisobga biriktirilgan rol → rolga mos menyu,
   ma'lumot doirasi, "faqat ko'rish" rejimi, 403 sahifa,
   administrator uchun foydalanuvchilar, ruxsatlar matritsasi va xavfsizlik siyosati.
   Demo: hech qanday ma'lumot hech qayerga yuborilmaydi.
   ===================================================================== */
ICONS.key = '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>';
ICONS.userx = '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 5 5"/><path d="m22 8-5 5"/>';
ICONS.phone = '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>';

const ROLE_DEF = {
  lead: { t: 'Rahbariyat', icon: 'dash', d: "Respublika bo'yicha barcha hududlar va tashkilotlar", org: { av: 'RES', t: 'Respublika darajasi', s: '14 hudud · 6 092 tashkilot' }, home: 'dashboard', scope: null },
  region: { t: 'Hududiy rahbar', icon: 'pin', d: "Faqat o'z hududi: Samarqand viloyati", org: { av: 'SAM', t: 'Samarqand viloyati', s: '14 tuman · 521 tashkilot' }, home: 'dashboard', scope: 'Samarqand viloyati', region: 'sam' },
  auditor: { t: 'Revizor', icon: 'clip', d: 'Tayinlangan reviziyalar: Toshkent viloyati', org: { av: 'REV', t: 'Reviziya guruhi №3', s: 'Toshkent v. · 584 tashkilot' }, home: 'audit', scope: 'Toshkent viloyati (tayinlangan reviziya)' },
  acc: { t: 'Bosh buxgalter', icon: 'book', d: "O'z tashkiloti: Buxoro v. hududiy boshqarmasi", org: { av: 'BUX', t: 'Buxoro v. hududiy boshqarmasi', s: '1 tashkilot · 214 xodim' }, home: 'tasks', scope: "Buxoro v. hududiy boshqarmasi (o'z tashkiloti)" },
  admin: { t: 'Administrator', icon: 'sliders', d: "To'liq huquq: barcha hududlar, bo'limlar, foydalanuvchilar va sozlamalar", org: { av: 'ADM', t: 'Tizim administratori', s: "To'liq huquq · 14 hudud · 6 092 tashkilot" }, home: 'dashboard', scope: null },
};
const MODS = NAV.map(n => n.id);
/* f = to'liq, v = faqat ko'rish, n = yo'q · tartib: PERM_ORDER (menyu tartibidan mustaqil) */
const PERM_ORDER = ['dashboard', 'chat', 'analytics', 'audit', 'monitoring', 'legal', 'risks', 'tasks', 'staff', 'reports', 'settings', 'integration'];
const PERM = {};
Object.entries({ lead: 'ffffffffffnv', region: 'fffvfvffvfnv', auditor: 'vfffvfffvfnv', acc: 'vfnnvvnfnvnn', admin: 'ffffffffffff' })
  .forEach(([r, s]) => { PERM[r] = {}; PERM_ORDER.forEach((m, i) => { PERM[r][m] = s[i]; }); });
/* PERM_ORDER da yo'q Monitoring bo'limlari (hub.js MON_DIRS) — ruxsat Monitoringnikidek */
NAV.filter(n => n.hub === 'monitoring' && !PERM_ORDER.includes(n.id)).forEach(n => Object.keys(PERM).forEach(r => { PERM[r][n.id] = PERM[r].monitoring; }));
const SUBDENY ={ region: ['audit/review'], auditor: [], acc: [], lead: ['settings/access'], admin: [] };
NAV.find(n => n.id === 'settings').pages.splice(1, 0, ['settings/access', 'Foydalanuvchilar va rollar', 'users']);

canAccess = page => {
  if (!state.role) return true;
  const mod = page.split('/')[0];
  if (page === 'denied') return true;
  /* Boshqaruv sahifasi va video qo'llanma — hamma uchun; ichidagi bo'limlar o'z ruxsati bilan */
  if (page === 'settings' || page === 'settings/guide') return true;
  return PERM[state.role][mod] && PERM[state.role][mod] !== 'n' && !(SUBDENY[state.role] || []).includes(page);
};

/* Saqlash — faqat shu brauzerda, demo qulaylik uchun */
const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { /* bo'sh */ } } };

const LOGIN_HIST = [
  ['27.11.2026 16:58', 'S. Nazarova', 'ERI', '10.12.14.88', 'ok'], ['27.11.2026 16:41', 'B. Xolmatov', 'Parol + SMS', '10.12.31.120', 'ok'],
  ['27.11.2026 16:12', 'noma\'lum (a.karimov)', 'Parol', '10.14.2.17', 'bad'], ['27.11.2026 15:57', 'M. Qodirova', 'ERI', '10.12.9.44', 'ok'],
  ['27.11.2026 15:31', 'J. Aliyev', 'Parol', '10.12.33.201', 'lock'], ['27.11.2026 14:05', 'D. Rahimova', 'Parol + SMS', '10.12.18.7', 'otp'],
];
const USERS = [
  ['A. Karimov', 'rahbar', 'lead', 'Respublika', 1, 1, 'Hozir'], ['S. Nazarova', 'hudud', 'region', 'Samarqand viloyati', 1, 1, '16:58'],
  ['B. Xolmatov', 'revizor', 'auditor', 'Toshkent v. reviziyasi', 1, 1, '16:41'], ['M. Qodirova', 'buxgalter', 'acc', 'Buxoro v. HB', 1, 1, '15:57'],
  ['D. Rahimova', 'd.rahimova', 'acc', 'Toshkent v. 3-son QT', 1, 0, '14:05'], ['J. Aliyev', 'j.aliyev', 'auditor', "Farg'ona v. reviziyasi", 0, 1, '15:31'],
  ['T. Ergashev', 'admin', 'admin', 'Tizim', 1, 1, 'Kecha 18:20'], ['K. Yusupova', 'k.yusupova', 'region', "Farg'ona viloyati", 1, 1, 'Kecha 09:12'],
];

/* ===================== Login ekrani ===================== */
/* Demo hisoblar: login = parol (masalan, admin / admin) */
const DEMO_ACC = {
  admin: { role: 'admin', n: 'T. Ergashev' },
  rahbar: { role: 'lead', n: 'A. Karimov' },
  hudud: { role: 'region', n: 'S. Nazarova' },
  revizor: { role: 'auditor', n: 'B. Xolmatov' },
  buxgalter: { role: 'acc', n: 'M. Qodirova' },
};
const ERI_KEYS = [['KARIMOV AZIZ · STIR 3•••••412 · 31.12.2027 gacha', 'rahbar'], ['NAZAROVA SEVARA · STIR 4•••••118 · 30.06.2027 gacha', 'hudud'], ['XOLMATOV BOBUR · STIR 5•••••907 · 15.03.2028 gacha', 'revizor'], ['QODIROVA MALIKA · STIR 6•••••233 · 01.09.2027 gacha', 'buxgalter'], ['ERGASHEV TIMUR · STIR 3•••••560 · 20.02.2028 gacha', 'admin']];
const accOfRole = r => Object.keys(DEMO_ACC).find(k => DEMO_ACC[k].role === r);
const initials = n => n.replace(/\./g, '').split(' ').map(x => x[0]).join('').toUpperCase().slice(0, 2);
const AUTH = { tab: 'pwd', bound: false, tries: 5 };
function authToggleTheme() {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; store.set('em-theme', t); renderLogin();
}
function renderLogin() {
  state.timers.forEach(clearInterval); state.timers = [];
  document.body.removeAttribute('data-role'); document.body.removeAttribute('data-perm'); document.body.removeAttribute('data-nochat');
  const dark = document.documentElement.dataset.theme === 'dark';
  const body = `<div class="ac-brand"><img src="emblem.jpg?v=2" alt=""><div><b>E-moliyaviy monitoring</b><small>E-Moliya · <span>IIV</span></small></div></div>
      <h2>Tizimga kirish</h2><p class="ac-sub">Avtorizatsiya turini tanlang va kirish uchun ma'lumotlaringizni kiriting</p>
      <div class="ac-tabs" id="authTabs" role="tablist"><button type="button" role="tab" data-t="eri" aria-selected="${AUTH.tab === 'eri'}" class="${AUTH.tab === 'eri' ? 'on' : ''}">${ic('key', 15)} ERI kaliti orqali</button><button type="button" role="tab" data-t="pwd" aria-selected="${AUTH.tab === 'pwd'}" class="${AUTH.tab === 'pwd' ? 'on' : ''}">${ic('lock', 15)} Login orqali</button></div>
      <form id="credForm" novalidate style="display:flex;flex-direction:column;gap:14px">
      ${AUTH.tab === 'eri' ? `
        <label class="fld-l">ERI kaliti<div class="inp">${ic('key', 17)}<select id="eriKey">${ERI_KEYS.map((k, i) => `<option value="${i}">${k[0]}</option>`).join('')}</select></div></label>
        <label class="fld-l">Kalit paroli<div class="inp" id="pwBox">${ic('lock', 17)}<input type="password" id="pw" autocomplete="off" placeholder="ERI kaliti paroli"><button type="button" class="tb-btn" id="pwEye" style="height:30px;min-width:30px">${ic('eye', 16)}</button></div><span class="err-t" id="pwErr"></span></label>
        <div class="note info" style="font-size:calc(12px * var(--fs, 1))">${ic('info', 15)}<div>Kalit kompyuteringizdagi E-IMZO dasturi orqali o'qiladi. Demo: istalgan kalit paroli qabul qilinadi.</div></div>`
      : `
        <label class="fld-l">Login<div class="inp" id="lgBox">${ic('users', 17)}<input id="lg" autocomplete="off" placeholder="Masalan: admin"></div><span class="err-t" id="lgErr"></span></label>
        <label class="fld-l">Parol<div class="inp" id="pwBox">${ic('lock', 17)}<input type="password" id="pw" autocomplete="off" placeholder="Parolingiz"><button type="button" class="tb-btn" id="pwEye" style="height:30px;min-width:30px">${ic('eye', 16)}</button></div><span class="err-t" id="pwErr"></span></label>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:calc(12.5px * var(--fs, 1))"><label style="display:flex;gap:7px;align-items:center;cursor:pointer"><input type="checkbox" style="accent-color:var(--primary)"> Eslab qolish</label><a style="color:var(--primary);font-weight:600;cursor:pointer" id="forgot">Parolni unutdingizmi?</a></div>`}
        <div class="note danger" id="credErr" style="display:none;font-size:calc(12.5px * var(--fs, 1))"></div>
        <button class="btn btn-p btn-lg" type="submit">${ic('arrowr', 16)} ${AUTH.tab === 'eri' ? 'ERI bilan kirish' : 'Kirish'}</button>
      </form>
      <div class="ac-langs" id="authLang">${[['uz', "O'zbekcha"], ['ru', 'Русский'], ['en', 'English']].map(([v, t]) => `<button type="button" data-lang="${v}" class="${state.lang === v ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="ac-help">Qo'llab-quvvatlash xizmati: ${ic('phone', 14)}<b>ichki 1-23</b></div>
      <div class="ac-copy">© 2026 · E-moliyaviy monitoring · IIV</div>`;
  const demo = `<div class="auth-demo">${AUTH.tab === 'pwd' ? `<span>Demo hisoblar (login = parol), bosing:</span><div class="filter-chips">${Object.entries(DEMO_ACC).map(([k, a]) => `<button type="button" class="fchip" data-acc="${k}"><b>${k}</b> · ${ROLE_DEF[a.role].t}</button>`).join('')}</div>` : ''}
      <p>${ic('alert', 14)}<span><b>Demo sahifa.</b> Haqiqiy login, parol yoki ERI parolingizni kiritmang — ma'lumot hech qayerga yuborilmaydi va saqlanmaydi.</span></p></div>`;
  $('#app').innerHTML = `<div class="auth">
    <aside class="auth-brand">
      <div class="auth-emb ${AUTH.embShown ? '' : 'enter'}"><i class="auth-emb-ring"></i><i class="auth-emb-ticks"></i><i class="auth-emb-dots"></i><span class="auth-emb-disc"><img src="emblem.jpg?v=2" alt="Ichki ishlar vazirligi gerbi"><i></i></span></div>
      <div class="auth-title">
        <span class="auth-ministry">O'zbekiston Respublikasi Ichki ishlar vazirligi</span>
        <h1>E-MOLIYAVIY</h1>
        <b class="auth-sub">MONITORING <span>IIV</span></b>
        <i class="auth-div"></i>
        <p>Intellektual moliyaviy yordamchi va revizor tizimi</p>
      </div>
    </aside>
    <main class="auth-main">
      <div class="auth-top"><button class="tb-btn" id="authTheme" title="${dark ? 'Kunduzgi rejim' : 'Tungi rejim'}">${ic(dark ? 'sun' : 'moon', 18)}</button></div>
      <div class="auth-card">${body}</div>
      ${demo}
    </main></div><div class="toasts" id="toasts"></div><div class="modal-wrap" id="modal"></div>`;
  AUTH.embShown = true; // gerbning kirish animatsiyasi faqat birinchi chizilganda
  $('#authTheme').onclick = authToggleTheme;
  $('#authLang').onclick = e => {
    const b = e.target.closest('[data-lang]'); if (!b || b.classList.contains('on')) return;
    state.lang = b.dataset.lang; $$('#authLang [data-lang]').forEach(x => x.classList.toggle('on', x === b));
    toast({ uz: "Til: O'zbekcha", ru: 'Язык: Русский', en: 'Language: English' }[state.lang], 'globe');
  };
  bindCred();
}
function bindCred() {
  $('#authTabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; AUTH.tab = b.dataset.t; renderLogin(); };
  $('#pwEye').onclick = () => { const p = $('#pw'); p.type = p.type === 'password' ? 'text' : 'password'; };
  const fg = $('#forgot'); if (fg) fg.onclick = () => toast("Parolni tiklash: tizim administratoriga murojaat qiling (ichki 1-23)", 'info');
  $$('[data-acc]').forEach(b => b.onclick = () => { $('#lg').value = b.dataset.acc; $('#pw').value = b.dataset.acc; $('#credForm').requestSubmit(); });
  $('#credForm').onsubmit = e => {
    e.preventDefault();
    let ok = true;
    const lg = $('#lg'), pw = $('#pw'), ce = $('#credErr');
    if (lg && !lg.value.trim()) { $('#lgErr').textContent = 'Loginni kiriting'; $('#lgBox').classList.add('err'); ok = false; } else if (lg) { $('#lgErr').textContent = ''; $('#lgBox').classList.remove('err'); }
    if (!pw.value) { $('#pwErr').textContent = AUTH.tab === 'eri' ? 'Kalit parolini kiriting' : 'Parolni kiriting'; $('#pwBox').classList.add('err'); ok = false; } else { $('#pwErr').textContent = ''; $('#pwBox').classList.remove('err'); }
    if (!ok) return;
    if (AUTH.tries <= 0) { ce.style.display = 'flex'; ce.innerHTML = `${ic('lock', 15)}<div>Hisob 15 daqiqaga bloklangan. Demo: sahifani yangilasangiz blok olinadi.</div>`; return; }
    let acc = null;
    if (AUTH.tab === 'eri') acc = ERI_KEYS[+$('#eriKey').value][1];
    else { const l = lg.value.trim().toLowerCase(); if (DEMO_ACC[l] && pw.value === l) acc = l; }
    if (!acc) {
      AUTH.tries--;
      LOGIN_HIST.unshift(['27.11.2026 ' + new Date().toTimeString().slice(0, 5), lg ? `noma'lum (${esc(lg.value.trim())})` : 'ERI', 'Parol', '10.12.14.21', AUTH.tries > 0 ? 'bad' : 'lock']);
      ce.style.display = 'flex';
      ce.innerHTML = AUTH.tries > 0 ? `${ic('alert', 15)}<div>Login yoki parol noto'g'ri. Qolgan urinishlar: <b>${AUTH.tries}</b>.</div>` : `${ic('lock', 15)}<div>5 marta xato kiritildi — hisob 15 daqiqaga bloklandi.</div>`;
      return;
    }
    AUTH.tries = 5;
    enterAs(DEMO_ACC[acc].role, false, acc);
  };
  setTimeout(() => { const f = $('#lg') || $('#pw'); if (f) f.focus(); }, 50);
}

/* ===================== Kirish / chiqish / rol almashtirish ===================== */
function applyRole(role, acc) {
  const r = ROLE_DEF[role], a = DEMO_ACC[acc || accOfRole(role)];
  state.role = role; state.org = r.org; state.user = { av: initials(a.n), n: a.n, role: r.t, login: acc || accOfRole(role) };
  if (r.region) PAGES.dashboard.sel = r.region;
  if (state.f) state.f.r = r.region || '';
  store.set('em-role', role);
}
function enterAs(role, quiet, acc) {
  applyRole(role, acc);
  shell(); mountUserMenu();
  if (!AUTH.bound) { bindGlobal(); AUTH.bound = true; }
  const home = toHash(ROLE_DEF[role].home);
  if (location.hash === home) route(); else location.hash = home;
  if (!quiet) { LOGIN_HIST.unshift(['27.11.2026 ' + new Date().toTimeString().slice(0, 5), state.user.n, AUTH.tab === 'eri' ? 'ERI' : 'Parol', '10.12.14.21', 'ok']); toast(`Xush kelibsiz, ${state.user.n}! Rol: ${ROLE_DEF[role].t}`, 'checkc'); }
}
function logout() {
  state.role = null; store.set('em-role', null);
  history.replaceState(null, '', location.pathname);
  renderLogin();
}
function openRoleSwitch() {
  openModal(`${drHead('Rolni almashtirish', 'Menyu va ma\'lumotlar doirasi yangi rolga moslashadi')}<div class="dr-b"><div class="role-grid">${Object.entries(ROLE_DEF).map(([k, r]) => `<button class="role-c ${k === state.role ? 'cur' : ''}" data-sw-role="${k}"><span class="role-ic">${ic(r.icon, 20)}</span><b>${r.t} ${k === state.role ? '<span class="badge b-info nodot">joriy</span>' : ''}</b><span class="sub-t">${r.d}</span></button>`).join('')}</div></div>`);
  $$('[data-sw-role]').forEach(b => b.onclick = () => { closeModal(); if (b.dataset.swRole !== state.role) { enterAs(b.dataset.swRole, true); toast('Rol almashtirildi: ' + ROLE_DEF[b.dataset.swRole].t, 'refresh'); } });
}
function mountUserMenu() {
  if (!$('#userMenu')) $('#app').insertAdjacentHTML('beforeend', '<div class="dd" id="userMenu"></div>');
}
function renderUserMenu() {
  const r = ROLE_DEF[state.role];
  $('#userMenu').innerHTML = `<div class="um-h"><span class="av" style="width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,var(--primary),var(--cyan));color:#fff;display:grid;place-items:center;font-weight:700">${state.user.av}</span><div><b>${state.user.n}</b><div class="sub-t">${r.t} · ${r.org.t}</div></div></div>
    ${[['refresh', 'Rolni almashtirish', 'um-role'], ['shield', 'Profil va xavfsizlik', 'um-prof'], ['server', 'Faol sessiyalar (2)', 'um-sess'], ['logout', 'Chiqish', 'um-out']].map(x => `<div class="dd-i" id="${x[2]}" style="align-items:center">${ic(x[0], 16)}<span>${x[1]}</span></div>`).join('')}`;
  $('#um-role').onclick = () => { $('#userMenu').classList.remove('on'); openRoleSwitch(); };
  $('#um-out').onclick = () => { $('#userMenu').classList.remove('on'); logout(); };
  $('#um-prof').onclick = $('#um-sess').onclick = () => { $('#userMenu').classList.remove('on'); openProfile(); };
}
function openProfile() {
  const r = ROLE_DEF[state.role];
  openDrawer(`${drHead(state.user.n, 'Profil va xavfsizlik', `<div style="margin-top:8px;display:flex;gap:6px"><span class="badge b-info">${r.t}</span><span class="tag">${r.org.t}</span></div>`)}<div class="dr-b">
    ${[['Login', state.user.login], ['ERI sertifikati', 'STIR 3•••••412 · 31.12.2027 gacha'], ['Ikki bosqichli tasdiqlash', '<span class="badge b-muted">O\'chirilgan</span>'], ['Rol', r.t], ["Ma'lumotlar doirasi", r.scope || 'Respublika'], ['Oxirgi parol almashtirish', '02.10.2026 (90 kunlik siyosat)']].map(x => `<div class="fld"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}
    <div><div class="sec-t" style="margin-bottom:6px">${ic('server', 14)} Faol sessiyalar</div>
      ${[['Joriy sessiya', 'Windows · Chrome · 10.12.14.21', 'Hozir', 1], ['Ish noutbuki', 'Windows · Edge · 10.12.14.37', '2 soat oldin', 0]].map(s => `<div class="chan"><span class="l">${ic('server', 16)}<span><b style="font-weight:600">${s[0]}</b><br><span class="sub-t">${s[1]} · ${s[2]}</span></span></span>${s[3] ? '<span class="badge b-low">Joriy</span>' : `<button class="btn btn-sm btn-danger" data-toast="Sessiya tugatildi">Tugatish</button>`}</div>`).join('')}</div>
    <div class="note info">${ic('clock', 16)}<div>30 daqiqa harakatsizlikdan so'ng sessiya avtomatik yopiladi.</div></div></div>
    <div class="dr-f"><button class="btn" data-toast="Parolni almashtirish oynasi (demo)">${ic('lock', 15)} Parolni almashtirish</button><button class="btn btn-danger" id="prOut">${ic('logout', 15)} Chiqish</button></div>`);
  $('#prOut').onclick = () => { closeDrawer(); logout(); };
}

/* ===================== Rolga moslashtirish ===================== */
const _route = route;
route = function () {
  if (!state.role) return renderLogin();
  _route();
  const perm = state.page === 'denied' ? 'n' : PERM[state.role][state.mod];
  document.body.dataset.role = state.role; document.body.dataset.perm = perm;
  if (canAccess('chat')) document.body.removeAttribute('data-nochat'); else document.body.dataset.nochat = '1';
  const um = $('#userMenu'); if (um) um.classList.remove('on');
};
const _pageHead = pageHead;
pageHead = function (...a) {
  const r = ROLE_DEF[state.role], view = state.role && PERM[state.role][state.mod] === 'v';
  const bar = r && (r.scope || view) ? `<div class="scope-bar">${ic('lock', 15)}<span>${r.scope ? `Ko'rish doirasi: <b>${r.scope}</b>. Boshqa ma'lumotlar sizning rolingiz uchun yashirilgan.` : ''} ${view ? `<span class="badge b-info nodot">Faqat ko'rish</span> Bu bo'limda amallar (eksport, reviziya, tasdiqlash) o'chirilgan.` : ''}</span></div>` : '';
  return bar + _pageHead(...a);
};
const _filters = filters;
filters = function (extra = '') {
  let h = _filters(extra); const r = ROLE_DEF[state.role];
  if (r && r.region) h = h.replace(/<select data-filter="region"[^>]*>[\s\S]*?<\/select>/, `<select data-filter="region" disabled><option>${REGIONS.find(x => x.id === r.region).n}</option></select>${ic('lock', 13)}`);
  return h;
};
document.addEventListener('click', e => {
  if (e.target.closest('#userBtn')) { renderUserMenu(); $('#userMenu').classList.toggle('on'); $('#notif') && $('#notif').classList.remove('on'); return; }
  if (e.target.closest('#logoutBtn')) return logout();
  if (!e.target.closest('#userMenu')) { const um = $('#userMenu'); if (um) um.classList.remove('on'); }
});

/* 403 — ruxsat yo'q */
PAGES.denied = {
  sections: [],
  render() {
    const nav = NAV.find(n => n.id === state.mod), r = ROLE_DEF[state.role];
    const sub = (nav.pages || []).find(p => p[0] === state.denied);
    return `<div class="card denied"><span class="big">${ic('lock', 34)}</span><h2>Ruxsat yo'q</h2>
      <p class="sub-t" style="font-size:calc(13.5px * var(--fs, 1))">"${sub ? sub[1] : nav.t.uz}" bo'limi <b style="color:var(--text)">${r.t}</b> roli uchun ochiq emas. Ma'lumotlarga kirish vakolatlar asosida cheklangan (TZ 13.4).</p>
      <div class="acts" style="justify-content:center;margin-top:6px"><a class="btn btn-p" href="${toHash(r.home)}">${ic('dash', 15)} Bosh sahifaga</a><button class="btn" id="askAccess">${ic('send', 15)} Ruxsat so'rash</button><button class="btn" id="swRole2">${ic('refresh', 15)} Rolni almashtirish</button></div>
      <div class="sub-t" style="font-size:calc(11.5px * var(--fs, 1))">Urinish audit jurnalida qayd etildi · ${new Date().toTimeString().slice(0, 5)}</div></div>`;
  },
  mount() {
    $('#swRole2').onclick = openRoleSwitch;
    $('#askAccess').onclick = () => openModal(`${drHead("Ruxsat so'rash", 'So\'rov tizim administratoriga yuboriladi')}<div class="dr-b"><label class="form-r">Bo'lim<input value="${NAV.find(n => n.id === state.mod).t.uz}" disabled></label><label class="form-r">Kerakli daraja<select><option>Faqat ko'rish</option><option>To'liq</option></select></label><label class="form-r">Asos<textarea placeholder="Nima uchun bu bo'limga kirish kerak?"></textarea></label></div><div class="dr-f" style="justify-content:flex-end"><button class="btn" data-close>Bekor qilish</button><button class="btn btn-p" data-close data-toast="So'rov administratorga yuborildi">${ic('send', 15)} Yuborish</button></div>`);
  },
};

/* ===================== Administrator: foydalanuvchilar va rollar ===================== */
const PERM_L = { f: "To'liq", v: "Ko'rish", n: "Yo'q" };
PAGES['settings/access'] = {
  sections: [['ac-users', 'Foydalanuvchilar'], ['ac-perm', 'Ruxsatlar matritsasi'], ['ac-scope', "Ma'lumot doirasi"], ['ac-pol', 'Xavfsizlik siyosati'], ['ac-hist', 'Kirish tarixi']],
  q: '', rf: 'all',
  render() {
    return `${pageHead('users', 'Foydalanuvchilar va rollar', "Kim tizimga kiradi, qaysi bo'limni ko'radi va qaysi ma'lumot doirasida ishlaydi (TZ 13.4)", `<button class="btn btn-p" id="addUser">${ic('plus', 16)} Foydalanuvchi qo'shish</button>`)}
    <div class="grid g-4">${[['Foydalanuvchilar', '6 200', 'primary'], ['Faol sessiyalar', '1 184', 'success'], ['Bloklangan', '17', 'danger'], ['2FA yoqilmagan', '42', 'warning']].map(s => `<div class="card" style="padding:14px 16px;border-left:3px solid var(--${s[2]})"><div class="sub-t" style="font-weight:600">${s[0]}</div><div class="kpi-v" style="margin-top:4px">${s[1]}</div></div>`).join('')}</div>
    ${card('ac-users', 'Foydalanuvchilar', `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px"><div class="search-in" style="flex:1;min-width:220px">${ic('search', 15)}<input id="uQ" placeholder="Ism yoki login bo'yicha qidirish"></div><div class="filter-chips" id="uF"><button class="fchip on" data-f="all">Barchasi</button>${Object.entries(ROLE_DEF).map(([k, r]) => `<button class="fchip" data-f="${k}">${r.t}</button>`).join('')}</div></div><div class="tbl-w" id="uTbl"></div>`).replace('class="card "', 'class="card" style="margin-top:14px"')}
    <div class="grid g-21">
      ${card('ac-perm', "Ruxsatlar matritsasi <small>katakni bosing: To'liq → Ko'rish → Yo'q</small>", `<div class="tbl-w" id="pTbl"></div><div class="legend" style="margin-top:10px"><span><span class="perm f" style="min-width:0;padding:2px 8px">To'liq</span> ko'rish va amallar</span><span><span class="perm v" style="min-width:0;padding:2px 8px">Ko'rish</span> faqat ko'rish</span><span><span class="perm n" style="min-width:0;padding:2px 8px">Yo'q</span> kira olmaydi</span></div><div class="note info" style="margin-top:10px">${ic('info', 16)}<div><b>Boshqaruv</b> menyusi va video qo'llanma hamma uchun ochiq. «Boshqaruv: tizim sahifalari» qatori Tizim holati, Foydalanuvchilar va rollar, Ko'rinish va E-Moliya menyulari qamrovi sahifalariga taalluqli. «Boshqaruv ›» belgili bo'limlar Boshqaruvning yon panelida turadi.</div></div>`)}
      ${card('ac-scope', "Ma'lumot doirasi (qator darajasida)", Object.entries(ROLE_DEF).map(([k, r]) => `<div class="kv"><span><b style="color:var(--text);font-weight:600">${r.t}</b></span><b style="font-weight:550;max-width:60%">${{ lead: "Respublika — barcha hududlar", region: "O'z hududi (hudud_id bo'yicha)", auditor: 'Tayinlangan reviziya doirasi', acc: "O'z tashkiloti (STIR bo'yicha)", admin: "Hammasi: barcha hududlar va bo'limlar"}[k]}</b></div>`).join('') + `<div class="note info" style="margin-top:12px">${ic('db', 16)}<div>Cheklov ma'lumotlar bazasi darajasida qo'llanadi: SI ham faqat foydalanuvchi vakolati doirasidagi ma'lumotni oladi.</div></div>`)}
    </div>
    <div class="grid g-11">
      ${card('ac-pol', 'Xavfsizlik siyosati', [['ERI orqali kirish majburiy (rahbariyat, revizor)', 1], ['Ikki bosqichli tasdiqlash (SMS)', 0], ['Faqat ichki tarmoqdan kirish (10.0.0.0/8)', 1], ['Bir vaqtda 2 tadan ortiq sessiyaga ruxsat bermaslik', 1], ["Tunda (22:00–06:00) kirishda ogohlantirish", 1], ["Yangi qurilmadan kirishda administratorga xabar", 0]].map(p => `<div class="chan"><span class="l">${ic('shield', 16)}${p[0]}</span><span class="sw ${p[1] ? 'on' : ''}" data-sw style="cursor:pointer"></span></div>`).join('') +
        `<div class="grid g-11" style="margin-top:10px"><label class="form-r">Sessiya muddati<select><option>30 daqiqa harakatsizlik</option><option>15 daqiqa</option><option>60 daqiqa</option></select></label><label class="form-r">Bloklash<select><option>5 xato → 15 daqiqa</option><option>3 xato → 30 daqiqa</option></select></label><label class="form-r">Parol uzunligi<select><option>Kamida 12 belgi</option><option>Kamida 8 belgi</option></select></label><label class="form-r">Parolni almashtirish<select><option>Har 90 kunda</option><option>Har 60 kunda</option></select></label></div>`)}
      ${card('ac-hist', 'Kirish tarixi', `<div class="tbl-w"><table class="tbl"><thead><tr><th>Vaqt</th><th>Foydalanuvchi</th><th>Usul</th><th>IP</th><th>Natija</th></tr></thead><tbody>${LOGIN_HIST.map(h => `<tr><td class="mono">${h[0].slice(11)}</td><td class="t-main">${h[1]}</td><td>${h[2]}</td><td class="mono sub-t">${h[3]}</td><td>${{ ok: '<span class="badge b-low">Muvaffaqiyatli</span>', bad: "<span class=\"badge b-crit\">Noto'g'ri parol</span>", lock: '<span class="badge b-crit">Bloklangan</span>', otp: '<span class="badge b-mid">SMS kod xato</span>' }[h[4]]}</td></tr>`).join('')}</tbody></table></div>`, `<a class="btn btn-sm" href="#staff-log">To'liq jurnal ${ic('chevr', 13)}</a>`)}
    </div>`;
  },
  mount() {
    this.users(); this.perm();
    $('#uQ').oninput = e => { this.q = e.target.value.toLowerCase(); this.users(); };
    $('#uF').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; this.rf = b.dataset.f; $$('#uF .fchip').forEach(x => x.classList.toggle('on', x === b)); this.users(); };
    $$('[data-sw]').forEach(s => s.onclick = () => { s.classList.toggle('on'); toast(s.classList.contains('on') ? 'Siyosat yoqildi' : "Siyosat o'chirildi", 'shield'); });
    $('#addUser').onclick = () => this.editUser();
  },
  users() {
    const rows = USERS.map((u, i) => ({ u, i })).filter(({ u }) => (this.rf === 'all' || u[2] === this.rf) && (!this.q || (u[0] + u[1]).toLowerCase().includes(this.q)));
    $('#uTbl').innerHTML = `<table class="tbl"><thead><tr><th>Foydalanuvchi</th><th>Rol</th><th>Ma'lumot doirasi</th><th>Holat</th><th>2FA</th><th>Oxirgi kirish</th><th></th></tr></thead><tbody>${rows.map(({ u, i }) => `<tr><td><div style="display:flex;gap:10px;align-items:center"><span class="mini-av" style="width:30px;height:30px;font-size:calc(11px * var(--fs, 1))">${u[0].split(' ').map(x => x[0]).join('').replace('.', '')}</span><div><div class="t-main">${u[0]}</div><div class="t-sub mono">${u[1]}</div></div></div></td><td><span class="badge b-info nodot">${ROLE_DEF[u[2]].t}</span></td><td class="sub-t">${u[3]}</td><td>${u[4] ? '<span class="badge b-low">Faol</span>' : '<span class="badge b-crit">Bloklangan</span>'}</td><td>${u[5] ? `<span class="ok-c">${ic('checkc', 16)}</span>` : `<span class="warn-c" title="2FA yoqilmagan">${ic('alert', 16)}</span>`}</td><td class="sub-t">${u[6]}</td><td style="white-space:nowrap"><button class="btn btn-sm" data-eu="${i}">${ic('sliders', 13)} Tahrirlash</button> <button class="btn btn-sm ${u[4] ? 'btn-danger' : ''}" data-bl="${i}" ${u[1] === state.user.login ? 'disabled title="O\'zingizni bloklay olmaysiz"' : ''}>${ic(u[4] ? 'userx' : 'checkc', 13)}</button></td></tr>`).join('') || '<tr><td colspan="7" class="sub-t" style="text-align:center;padding:20px">Topilmadi</td></tr>'}</tbody></table>`;
    $$('#uTbl [data-eu]').forEach(b => b.onclick = () => this.editUser(+b.dataset.eu));
    $$('#uTbl [data-bl]').forEach(b => b.onclick = () => { const u = USERS[+b.dataset.bl]; u[4] = u[4] ? 0 : 1; toast(u[4] ? `${u[0]} blokdan chiqarildi` : `${u[0]} bloklandi — barcha sessiyalari yopildi`, u[4] ? 'checkc' : 'userx'); this.users(); });
  },
  editUser(i) {
    const u = i != null ? USERS[i] : ['', '', 'acc', '', 1, 1, '—'];
    openModal(`${drHead(i != null ? 'Foydalanuvchini tahrirlash' : "Yangi foydalanuvchi", i != null ? u[1] : 'Hisob ERI yoki login orqali faollashtiriladi')}<div class="dr-b">
      <div class="grid g-11" style="margin-top:0"><label class="form-r">F.I.Sh.<input id="euN" value="${esc(u[0])}" placeholder="Masalan: R. Toshmatov"></label><label class="form-r">Login<input id="euL" value="${esc(u[1])}" placeholder="r.toshmatov"></label></div>
      <div class="grid g-11" style="margin-top:0"><label class="form-r">Rol<select id="euR">${Object.entries(ROLE_DEF).map(([k, r]) => `<option value="${k}" ${k === u[2] ? 'selected' : ''}>${r.t}</option>`).join('')}</select></label><label class="form-r">Ma'lumot doirasi<select id="euS"><option>Respublika</option>${REGIONS.map(r => `<option ${u[3] === r.n ? 'selected' : ''}>${r.n}</option>`).join('')}<option ${u[3] && !REGIONS.some(r => r.n === u[3]) && u[3] !== 'Respublika' ? 'selected' : ''}>${u[3] && !REGIONS.some(r => r.n === u[3]) ? esc(u[3]) : "Tashkilot (STIR bo'yicha)"}</option></select></label></div>
      <div class="checks"><label><input type="checkbox" checked>ERI majburiy</label><label><input type="checkbox" ${u[5] ? 'checked' : ''}>Ikki bosqichli tasdiqlash</label><label><input type="checkbox">Vaqtinchalik ruxsat (30 kun)</label></div>
      <span class="err-t" id="euErr"></span>
      <div class="note info">${ic('info', 16)}<div>Rol o'zgarishi audit jurnalida qayd etiladi va foydalanuvchining keyingi kirishida kuchga kiradi.</div></div></div>
      <div class="dr-f" style="justify-content:flex-end"><button class="btn" data-close>Bekor qilish</button><button class="btn btn-p" id="euSave">${ic('check', 15)} Saqlash</button></div>`);
    $('#euSave').onclick = () => {
      const n = $('#euN').value.trim(), l = $('#euL').value.trim();
      if (!n || !l) { $('#euErr').textContent = 'F.I.Sh. va loginni kiriting'; return; }
      const row = [n, l, $('#euR').value, $('#euS').value, u[4], u[5], u[6]];
      if (i != null) USERS[i] = row; else USERS.unshift(row);
      closeModal(); toast(i != null ? "O'zgarishlar saqlandi" : `${n} qo'shildi — faollashtirish havolasi yuborildi`, 'checkc'); this.users();
    };
  },
  perm() {
    $('#pTbl').innerHTML = `<table class="tbl"><thead><tr><th>Bo'lim</th>${Object.values(ROLE_DEF).map(r => `<th style="text-align:center">${r.t}</th>`).join('')}</tr></thead><tbody>${NAV.map(n => `<tr><td class="t-main" style="white-space:nowrap">${ic(n.icon, 14)} ${n.id === 'settings' ? 'Boshqaruv: tizim sahifalari' : n.hub ? `<span class="sub-t">${NAV.find(h => h.id === n.hub).uz} ›</span> ${n.uz}` : n.uz}</td>${Object.keys(ROLE_DEF).map(k => { const lock = k === 'admin' && n.id === 'settings'; return `<td style="text-align:center"><button class="perm ${PERM[k][n.id]} ${lock ? 'lock' : ''}" data-pr="${k}" data-pm="${n.id}" ${lock ? 'title="Administrator o\'z sozlamalaridan mahrum bo\'lolmaydi"' : ''}>${PERM_L[PERM[k][n.id]]}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
    $$('#pTbl [data-pr]').forEach(b => b.onclick = () => {
      if (b.classList.contains('lock')) return toast("Bu ruxsatni o'zgartirib bo'lmaydi", 'lock');
      const r = b.dataset.pr, m = b.dataset.pm, nx = { f: 'v', v: 'n', n: 'f' }[PERM[r][m]];
      PERM[r][m] = nx; this.perm();
      toast(`${ROLE_DEF[r].t} · ${m === 'settings' ? 'Boshqaruv: tizim sahifalari' : NAV.find(x => x.id === m).uz}: ${PERM_L[nx]}`, 'sliders');
      if (r === state.role) { const y = $('#content').scrollTop; shell(); mountUserMenu(); route(); $('#content').scrollTop = y; }
    });
  },
};

/* ===================== Ishga tushirish ===================== */
/* Gerb animatsiyasi (~1 s) tugagach yana 1 s kutib, keyin tizim (login) ochiladi. Bosish yoki tugma — o'tkazib yuborish. */
function runSplash(done) {
  const sp = $('#splash');
  if (!sp) return done();
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let fired = false;
  const finish = () => {
    if (fired) return; fired = true;
    clearTimeout(timer); document.removeEventListener('keydown', finish);
    done();
    sp.classList.add('out');
    setTimeout(() => sp.remove(), 520);
  };
  const timer = setTimeout(finish, reduce ? 900 : 2100);
  sp.addEventListener('click', finish);
  document.addEventListener('keydown', finish);
}
(function start() {
  runSplash(() => {
    const saved = store.get('em-role');
    if (saved && ROLE_DEF[saved]) { applyRole(saved); shell(); mountUserMenu(); bindGlobal(); AUTH.bound = true; route(); }
    else renderLogin();
  });
})();
