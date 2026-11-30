'use strict';
/* =====================================================================
   Chiroyli select: tizimdagi barcha <select> elementlari uchun yagona
   ochiladigan ro'yxat. Asl <select> sahifada (yashirin) qoladi — qiymati
   va 'change' hodisasi avvalgidek ishlaydi, shuning uchun sahifalar kodi
   o'zgarmaydi. Yangi chizilgan selectlar avtomatik bezatiladi.
   ===================================================================== */
(function () {
  let open = null; /* { sel, btn, menu, idx } */

  const label = sel => { const o = sel.options[sel.selectedIndex]; return o ? o.text : ''; };
  const sync = sel => {
    const b = sel._xsBtn; if (!b) return;
    b.querySelector('.xs-t').textContent = label(sel);
    b.disabled = sel.disabled;
  };

  function enhance(sel) {
    if (sel._xsBtn || sel.multiple || sel.closest('[data-native]')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'xs-btn' + (sel.classList.contains('lang-sel') ? ' xs-lang' : '');
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    if (sel.title) btn.title = sel.title;
    btn.innerHTML = `<span class="xs-t"></span>${ic('chev', 15, 2.2)}`;
    /* Filtr panelidagi kenglik tanlov o'zgarganda sakramasin */
    const w = sel.getBoundingClientRect().width;
    if (w && sel.closest('.fsel')) btn.style.minWidth = `min(${Math.max(0, w - 6)}px, 58vw)`;
    sel.before(btn); /* label bosilganda tugma ochilishi uchun tugma birinchi turadi */
    sel.classList.add('xs-native');
    sel.tabIndex = -1;
    sel._xsBtn = btn;
    btn._xsSel = sel;
    sync(sel);
    btn.addEventListener('click', e => { e.preventDefault(); open && open.sel === sel ? close() : show(sel); });
    btn.addEventListener('keydown', e => {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(sel); }
    });
    sel.addEventListener('change', () => sync(sel));
    new MutationObserver(() => sync(sel)).observe(sel, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
  }

  function show(sel) {
    close();
    const btn = sel._xsBtn; if (!btn || btn.disabled) return;
    const menu = document.createElement('div');
    menu.className = 'xs-menu'; menu.tabIndex = -1; menu.setAttribute('role', 'listbox');
    menu.innerHTML = [...sel.options].map((o, i) => `<div class="xs-opt${i === sel.selectedIndex ? ' on' : ''}${o.disabled ? ' dis' : ''}" role="option" aria-selected="${i === sel.selectedIndex}" data-i="${i}"><span>${esc(o.text)}</span>${i === sel.selectedIndex ? ic('check', 15, 2.4) : ''}</div>`).join('');
    document.body.appendChild(menu);
    open = { sel, btn, menu, idx: sel.selectedIndex };
    btn.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
    const wrap = btn.closest('.fsel, .inp');
    if (wrap) wrap.classList.add('xs-open');
    place();
    active(Math.max(0, sel.selectedIndex), true);
    menu.focus({ preventScroll: true });
    menu.addEventListener('mousedown', e => e.preventDefault());
    menu.addEventListener('click', e => { const o = e.target.closest('.xs-opt:not(.dis)'); if (o) pick(+o.dataset.i); });
    menu.addEventListener('mousemove', e => { const o = e.target.closest('.xs-opt'); if (o && +o.dataset.i !== open.idx) active(+o.dataset.i); });
    menu.addEventListener('keydown', onKey);
    requestAnimationFrame(() => menu.classList.add('in'));
  }

  function place() {
    if (!open) return;
    const { btn, menu } = open;
    const anchor = btn.closest('.fsel, .inp') || btn;
    const r = anchor.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
    const w = Math.min(Math.max(r.width, btn.classList.contains('xs-lang') ? 140 : 190), vw - 16);
    menu.style.minWidth = w + 'px';
    menu.style.maxWidth = Math.max(w, Math.min(380, vw - 16)) + 'px';
    const mh = Math.min(menu.scrollHeight, 300), below = vh - r.bottom - 10, up = below < mh && r.top > below;
    menu.style.maxHeight = Math.max(120, Math.min(300, (up ? r.top : below) - 10)) + 'px';
    const mw = menu.getBoundingClientRect().width;
    menu.style.left = Math.max(8, Math.min(r.left, vw - mw - 8)) + 'px';
    menu.style.top = (up ? Math.max(8, r.top - 6 - Math.min(mh, parseFloat(menu.style.maxHeight))) : r.bottom + 6) + 'px';
    menu.classList.toggle('up', up);
  }

  function active(i, scroll) {
    if (!open) return;
    const opts = open.menu.querySelectorAll('.xs-opt');
    opts.forEach((o, k) => o.classList.toggle('act', k === i));
    open.idx = i;
    if (scroll && opts[i]) { const m = open.menu, o = opts[i]; if (o.offsetTop < m.scrollTop) m.scrollTop = o.offsetTop - 6; else if (o.offsetTop + o.offsetHeight > m.scrollTop + m.clientHeight) m.scrollTop = o.offsetTop + o.offsetHeight - m.clientHeight + 6; }
  }

  function onKey(e) {
    if (!open) return;
    const n = open.sel.options.length;
    const step = d => { let i = open.idx; for (let k = 0; k < n; k++) { i = (i + d + n) % n; if (!open.sel.options[i].disabled) break; } active(i, true); };
    if (e.key === 'ArrowDown') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
    else if (e.key === 'Home') { e.preventDefault(); active(0, true); }
    else if (e.key === 'End') { e.preventDefault(); active(n - 1, true); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(open.idx); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (e.key === 'Tab') close(true);
    else if (e.key.length === 1) {
      /* Harf bosilsa — shu harf bilan boshlanadigan variantga o'tish */
      const ch = e.key.toLowerCase(), opts = [...open.sel.options];
      const i = opts.findIndex((o, k) => k > open.idx && o.text.toLowerCase().startsWith(ch)), j = i >= 0 ? i : opts.findIndex(o => o.text.toLowerCase().startsWith(ch));
      if (j >= 0) active(j, true);
    }
  }

  function pick(i) {
    if (!open) return;
    const sel = open.sel, changed = sel.selectedIndex !== i;
    close(true);
    if (changed) {
      sel.selectedIndex = i;
      sync(sel);
      sel.dispatchEvent(new Event('input', { bubbles: true }));
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function close(focusBtn) {
    if (!open) return;
    const { btn, menu } = open;
    open = null;
    btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
    const wrap = btn.closest('.xs-open'); if (wrap) wrap.classList.remove('xs-open');
    menu.remove();
    if (focusBtn && btn.isConnected) btn.focus({ preventScroll: true });
  }

  /* Tashqariga bosish, aylantirish yoki oyna o'lchami o'zgarsa — yopiladi */
  document.addEventListener('mousedown', e => { if (open && !open.menu.contains(e.target) && !open.btn.contains(e.target)) close(); }, true);
  document.addEventListener('scroll', e => { if (open && !open.menu.contains(e.target)) close(); }, true);
  window.addEventListener('resize', () => close());
  window.addEventListener('hashchange', () => close());

  const scan = root => { if (root.tagName === 'SELECT') enhance(root); else if (root.querySelectorAll) root.querySelectorAll('select').forEach(enhance); };
  new MutationObserver(ms => {
    for (const m of ms) m.addedNodes.forEach(n => { if (n.nodeType === 1) scan(n); });
    if (open && !open.btn.isConnected) close();
  }).observe(document.body, { childList: true, subtree: true });
  scan(document.body);
})();
