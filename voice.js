'use strict';
/* =====================================================================
   AI Chat: ovozli xabar yuborish.
   · Mikrofon tugmasi — yozib olish (MediaRecorder), jonli to'lqin va taymer,
     brauzer qo'llasa nutq darhol matnga aylantiriladi (SpeechRecognition).
   · Fayl biriktirish — audio fayl (mp3, wav, ogg, m4a…) ham yuboriladi.
   · Yuborilgan xabar chatda tinglanadigan audio sifatida turadi,
     SI esa transkripsiya bo'yicha javob beradi.
   Mikrofon bo'lmasa yoki ruxsat berilmasa — demo ovozli so'rov.
   Audio hech qayerga yuborilmaydi: faqat shu brauzer xotirasida.
   ===================================================================== */
ICONS.trash = '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>';
ICONS.stop = '<rect x="6" y="6" width="12" height="12" rx="2"/>';
ICONS.wave = '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>';

const VOICE_LANGS = [['uz', "O'zb", 'uz-UZ'], ['ru', 'Рус', 'ru-RU'], ['en', 'Eng', 'en-US']];
/* Transkripsiya bo'lmasa — demo savollar navbat bilan */
const VOICE_DEMO = ["Samarqand viloyatida 2026-yil yanvar–oktabrda qancha xarid qilingan?", "Respublika bo'yicha ish haqi xarajatlarini ko'rsat", 'Kelgusi oylar uchun ish haqi prognozi', "Xaridni bo'lib yuborish qaysi normaga zid?"];
const VOICE_DEMO_LEGAL = ["Ishdan bo'shagan xodimga ish haqi hisoblash mumkinmi?", "Xaridni bo'lib yuborish qaysi normaga zid?", 'Smeta limitidan ortiq xarajat qilish qaysi normaga zid?'];
/* Demo transkripsiya: qonun doirasidagi chatda — qonunchilik savoli */
const voiceDemo = () => { const b = $('#msgs'), L = b && b.dataset.engine === 'legal' ? VOICE_DEMO_LEGAL : VOICE_DEMO; return L[voiceDemoI++ % L.length]; };
const VOICE_MAX = 60; /* soniya */
const AUDIOS = {}; /* id → { url, dur, peaks } */
let VREC = null;   /* joriy yozuv holati */
let voiceDemoI = 0, voiceLang = null;

const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/* Darajalar ro'yxatini n ta ustunga qisqartirish (0..1) */
function wavePeaks(levels, n = 36) {
  if (!levels.length) return Array.from({ length: n }, (_, i) => .25 + .5 * Math.abs(Math.sin(i * .7)) * (.6 + .4 * Math.sin(i * 2.3)));
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * levels.length / n), b = Math.max(a + 1, Math.floor((i + 1) * levels.length / n));
    out.push(Math.max(...levels.slice(a, b)));
  }
  const mx = Math.max(...out, .01);
  return out.map(v => Math.max(.12, Math.min(1, v / mx)));
}

/* ---------- Chatdagi ovozli xabar ---------- */
function audioMsgHTML(m) {
  const a = m.audio || {}, id = a.id || uid();
  if (a.url || a.peaks) AUDIOS[id] = { ...AUDIOS[id], ...a };
  const peaks = a.peaks || wavePeaks([]);
  return `<div class="msg user"><div class="bubble-u bubble-a">
    <div class="au" data-auid="${id}">
      <button class="au-play" data-au="${id}" title="${a.url ? 'Tinglash' : 'Demo: audio yozilmagan'}" aria-label="Tinglash">${ic('play', 15, 2.2)}</button>
      <div class="au-wave">${peaks.map(p => `<i style="height:${Math.round(p * 100)}%"></i>`).join('')}</div>
      <span class="au-t">${mmss(a.dur || 0)}</span>
    </div>
    <div class="au-tr">${ic('msg', 13)}<span>${esc(m.text)}</span>${a.demo ? '<em>demo transkripsiya</em>' : ''}</div>
    ${a.name ? `<div class="au-f">${ic('clipfile', 12)} ${esc(a.name)}</div>` : ''}
  </div></div>`;
}
let AU_PLAY = null; /* { id, el } */
function auToggle(id) {
  const a = AUDIOS[id];
  if (!a || !a.url) return toast("Demo xabar: mikrofon bo'lmagani uchun audio yozilmagan", 'info');
  if (AU_PLAY && AU_PLAY.id === id) { AU_PLAY.el.paused ? AU_PLAY.el.play() : AU_PLAY.el.pause(); return; }
  if (AU_PLAY) AU_PLAY.el.pause();
  const el = new Audio(a.url);
  AU_PLAY = { id, el };
  const ui = () => $$(`.au[data-auid="${id}"]`);
  const paint = () => ui().forEach(u => {
    const d = isFinite(el.duration) && el.duration ? el.duration : a.dur || 1, p = el.currentTime / d;
    u.classList.toggle('playing', !el.paused);
    u.querySelector('.au-play').innerHTML = ic(el.paused ? 'play' : 'pause', 15, 2.2);
    $$('.au-wave i', u).forEach((b, k, all) => b.classList.toggle('on', k / all.length < p));
    u.querySelector('.au-t').textContent = mmss(el.paused && !el.currentTime ? d : el.currentTime);
  });
  el.ontimeupdate = el.onplay = el.onpause = paint;
  el.onended = () => { el.currentTime = 0; paint(); AU_PLAY = null; };
  el.play().catch(() => toast("Audioni ijro etib bo'lmadi", 'alert'));
}
document.addEventListener('click', e => { const b = e.target.closest('[data-au]'); if (b) auToggle(b.dataset.au); });

/* ---------- Yozib olish ---------- */
function recUI(on) {
  const boxEl = $('#chatIn') && $('#chatIn').closest('.comp-box');
  if (!boxEl) return null;
  boxEl.classList.toggle('recording', on);
  let r = boxEl.querySelector('.rec');
  if (!on) { if (r) r.remove(); return null; }
  if (!r) {
    const lang = voiceLang || (VOICE_LANGS.find(l => l[0] === state.lang) || VOICE_LANGS[0])[0];
    voiceLang = lang;
    boxEl.insertAdjacentHTML('beforeend', `<div class="rec">
      <button class="tb-btn rec-x" id="recCancel" title="Bekor qilish">${ic('trash', 17)}</button>
      <span class="rec-dot"></span><b class="rec-time" id="recTime">0:00</b>
      <div class="rec-body"><div class="rec-wave" id="recWave">${'<i></i>'.repeat(48)}</div><div class="rec-tr" id="recTr">Gapiring… savolingiz matnga aylantiriladi</div></div>
      <button class="rec-lang" id="recLang" title="Nutq tili">${VOICE_LANGS.find(l => l[0] === lang)[1]}</button>
      <button class="send rec-send" id="recSend" title="Yuborish">${ic('send', 16)}</button>
    </div>`);
    r = boxEl.querySelector('.rec');
    $('#recCancel').onclick = () => voiceStop(false);
    $('#recSend').onclick = () => voiceStop(true);
    $('#recLang').onclick = () => {
      const i = VOICE_LANGS.findIndex(l => l[0] === voiceLang), n = VOICE_LANGS[(i + 1) % VOICE_LANGS.length];
      voiceLang = n[0]; $('#recLang').textContent = n[1];
      if (VREC && VREC.sr) { try { VREC.sr.stop(); } catch (err) { /* bo'sh */ } }
      toast('Nutq tili: ' + n[1], 'globe');
    };
  }
  return r;
}

async function voiceStart() {
  if (VREC) return;
  const mic = $('#micBtn'); if (mic) mic.classList.add('on');
  VREC = { levels: [], t0: Date.now(), chunks: [], text: '', interim: '', demo: false };
  const R = VREC;
  recUI(true);
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) throw new Error('nosupport');
    R.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    if (VREC !== R) { R.stream.getTracks().forEach(t => t.stop()); return; } /* kutish paytida bekor qilindi */
    R.rec = new MediaRecorder(R.stream);
    R.rec.ondataavailable = e => { if (e.data && e.data.size) R.chunks.push(e.data); };
    R.rec.start(250);
    const AC = window.AudioContext || window.webkitAudioContext;
    R.ac = new AC(); R.an = R.ac.createAnalyser(); R.an.fftSize = 512;
    R.ac.createMediaStreamSource(R.stream).connect(R.an);
    R.buf = new Uint8Array(R.an.fftSize);
    srStart(R);
  } catch (err) {
    /* Mikrofon yo'q / ruxsat berilmadi — demo yozuv */
    R.demo = true;
    toast(err && err.name === 'NotAllowedError' ? "Mikrofonga ruxsat berilmadi — demo ovozli so'rov" : "Mikrofon topilmadi — demo ovozli so'rov", 'mic');
    const tr = $('#recTr'); if (tr) tr.textContent = "Demo rejim: namuna savol yuboriladi";
  }
  R.tick = setInterval(() => recTick(R), 80);
}
function srStart(R) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  try {
    const sr = new SR();
    sr.lang = VOICE_LANGS.find(l => l[0] === voiceLang)[2]; sr.continuous = true; sr.interimResults = true;
    sr.onresult = e => {
      let fin = '', mid = '';
      for (let i = e.resultIndex; i < e.results.length; i++) (e.results[i].isFinal ? (fin += e.results[i][0].transcript) : (mid += e.results[i][0].transcript));
      if (fin) R.text = (R.text + ' ' + fin).trim();
      R.interim = mid;
      const tr = $('#recTr'); if (tr) tr.innerHTML = esc(R.text) + (mid ? ` <span>${esc(mid)}</span>` : '') || 'Gapiring…';
    };
    sr.onerror = () => {}; /* tarmoq yoki ruxsat bo'lmasa — demo transkripsiya ishlatiladi */
    sr.onend = () => { if (VREC === R && !R.stopping) { try { sr.lang = VOICE_LANGS.find(l => l[0] === voiceLang)[2]; sr.start(); } catch (err) { /* bo'sh */ } } };
    sr.start(); R.sr = sr;
  } catch (err) { /* qo'llab-quvvatlanmaydi */ }
}
function recTick(R) {
  if (VREC !== R) return;
  const sec = (Date.now() - R.t0) / 1000;
  let lv;
  if (R.an) {
    R.an.getByteTimeDomainData(R.buf);
    let s = 0; for (const v of R.buf) { const d = (v - 128) / 128; s += d * d; }
    lv = Math.min(1, Math.sqrt(s / R.buf.length) * 4.5);
  } else lv = .15 + .55 * Math.abs(Math.sin(sec * 5.3) * Math.sin(sec * 1.7)); /* demo to'lqin */
  R.levels.push(lv);
  const w = $('#recWave');
  if (w) { const bars = w.children, last = R.levels.slice(-bars.length); for (let i = 0; i < bars.length; i++) { const v = last[i - (bars.length - last.length)]; bars[i].style.height = (v == null ? 6 : Math.max(8, v * 100)) + '%'; } }
  const t = $('#recTime'); if (t) t.textContent = mmss(sec);
  if (sec >= VOICE_MAX) { toast(`Eng uzun ovozli xabar — ${VOICE_MAX} soniya`, 'clock'); voiceStop(true); }
}
function voiceStop(send) {
  const R = VREC; if (!R) return;
  VREC = null; R.stopping = true;
  clearInterval(R.tick);
  const mic = $('#micBtn'); if (mic) mic.classList.remove('on');
  const dur = Math.max(1, (Date.now() - R.t0) / 1000);
  const finish = () => {
    if (R.stream) R.stream.getTracks().forEach(t => t.stop());
    if (R.ac) R.ac.close().catch(() => {});
    if (R.sr) { try { R.sr.stop(); } catch (err) { /* bo'sh */ } }
    recUI(false);
    if (!send) return toast("Ovozli xabar bekor qilindi", 'trash');
    if (dur < 1 && !R.demo) return toast("Xabar juda qisqa", 'info');
    const heard = (R.text + ' ' + R.interim).trim();
    const text = heard || voiceDemo();
    const blob = R.chunks.length ? new Blob(R.chunks, { type: R.chunks[0].type || 'audio/webm' }) : null;
    voiceSend(text, { id: uid(), url: blob ? URL.createObjectURL(blob) : null, dur, peaks: wavePeaks(R.levels), demo: !heard });
  };
  if (R.rec && R.rec.state !== 'inactive') { R.rec.onstop = finish; R.rec.stop(); } else finish();
}
function voiceSend(text, audio) {
  const box = $('#msgs'); if (!box) return;
  ask(text, box, { audio });
}

/* ---------- Audio fayl biriktirish ---------- */
async function voiceFile(f) {
  if (!f) return;
  if (!/^audio\//.test(f.type) && !/\.(mp3|wav|ogg|oga|m4a|aac|webm|flac|opus)$/i.test(f.name)) return toast(`"${esc(f.name)}" biriktirildi (demo): hujjatlar tahlili keyingi bosqichda`, 'clipfile');
  if (f.size > 25 * 1024 * 1024) return toast('Audio fayl 25 MB dan katta bo\'lmasligi kerak', 'alert');
  const url = URL.createObjectURL(f);
  let dur = 0, peaks = null;
  try {
    const AC = window.AudioContext || window.webkitAudioContext, ac = new AC();
    const buf = await ac.decodeAudioData(await f.arrayBuffer());
    dur = buf.duration;
    const ch = buf.getChannelData(0), step = Math.max(1, Math.floor(ch.length / 400)), lv = [];
    for (let i = 0; i < ch.length; i += step) { let m = 0; for (let k = i; k < Math.min(ch.length, i + step); k++) m = Math.max(m, Math.abs(ch[k])); lv.push(m); }
    peaks = wavePeaks(lv); ac.close().catch(() => {});
  } catch (err) {
    dur = await new Promise(res => { const a = new Audio(url); a.onloadedmetadata = () => res(isFinite(a.duration) ? a.duration : 0); a.onerror = () => res(0); });
  }
  voiceSend(voiceDemo(), { id: uid(), url, dur, peaks: peaks || wavePeaks([]), demo: true, name: f.name });
}

/* Tugmalar (chat sahifasi har safar qayta chiziladi) */
document.addEventListener('click', e => {
  if (e.target.closest('#micBtn')) { VREC ? voiceStop(true) : voiceStart(); return; }
  if (e.target.closest('#attachBtn')) { const i = $('#attachIn'); if (i) { i.value = ''; i.click(); } }
});
document.addEventListener('change', e => { if (e.target.id === 'attachIn') voiceFile(e.target.files[0]); });
document.addEventListener('keydown', e => { if (VREC && e.key === 'Escape') voiceStop(false); });
window.addEventListener('hashchange', () => { if (VREC) voiceStop(false); if (AU_PLAY) { AU_PLAY.el.pause(); AU_PLAY = null; } });
