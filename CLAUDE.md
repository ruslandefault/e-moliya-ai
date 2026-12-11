# E-moliyaviy monitoring — UI prototipi

IIV uchun E-Moliya sun'iy intellekt tizimining interaktiv UI prototipi (prezentatsiya uchun).
Statik: HTML + CSS + vanilla JS, build yo'q, framework yo'q, backend yo'q. Barcha raqam, tashkilot va ismlar to'qima.
Demo hisoblar (login = parol) va har fayl vazifasi: `README.md`.

## Ishga tushirish
- `index.html` ni brauzerda ochish kifoya yoki: `python3 -m http.server 5178` → http://localhost:5178
- Test, lint, build yo'q — tekshiruv brauzerda: kerakli rol bilan kirib sahifani bosib ko'rish, kun/tun rejimi,
  til (uz/ru/en), konsolda xato yo'qligi.

## Tuzilma
- Global skriptlar (ES modul emas), `'use strict'`. Ulash tartibi `index.html` da: `core.js` birinchi, `auth.js` oxirgi.
- `core.js` — yordamchilar (`$`, `$$`, `fmt` — raqam bo'sh joy bilan, `esc`, seed'li `rnd`), `ICONS` + `ic()`,
  SVG diagrammalar, `NAV` (menyu, `hub` — qaysi bo'lim yon panelida), `state`, `PAGES = {}`, `route()` (hash router).
- Sahifa: `PAGES['<id>']` yoki `PAGES['<bo'lim>/<ichki>']` = `{ render() → HTML qatori, mount?(), redirect?(), onRegion?() }`.
  Fayllar: `pages.js` (asosiylar), `extra.js` (`SUBPAGES`), `integration.js`, `legal-*.js`, `hub.js`, `appearance.js`, `auth.js`.
- `auth.js` — login, rollar, ruxsatlar matritsasi (`PAGES.denied`, `settings/access`).
- `filters.js` — davr/manba/hudud/tashkilot filtrlari; `select.js` — barcha `<select>` uchun yagona ochiladigan ro'yxat.
- Uslub: `styles.css` (dizayn tokenlari, `[data-theme]` kun/tun), `auth.css`, `hub.css`.

## Qoidalar
- Ikki kirish sahifasi bor: `index.html` (lokal) va `artifact.html` (claude.ai Artifact uchun). Yangi JS/CSS fayl
  qo'shilsa — **ikkalasiga** ham, bir xil tartibda.
- Kesh: `index.html` dagi barcha `?v=` bir xil qiymat (`YYYYMMDD` + harf, masalan `20261209k`); har JS/CSS
  o'zgarishida hammasini birga yangilang. `artifact.html` da `?v=` yo'q.
- Menyu va sarlavha matnlari 3 tilda (`uz`, `ru`, `en` — `NAV` dagi kabi); asosiy til — o'zbek (lotin).
- Rang qo'lda yozilmaydi — `styles.css` dagi `var(--...)` tokenlari; ikkala tema tekshiriladi.
- HTML'ga qo'yiladigan matn `esc()` orqali; raqamlar `fmt()`/`fmt0()` bilan.
- `localStorage` kalitlari `em-` prefiksi bilan (`em-theme`, `em-ui`, ...).
- Hech qanday tashqi so'rov yo'q (faqat Google Fonts); login hech narsa yubormaydi.
- Hali tayyor bo'lmagan yo'nalishlar «tez orada» sahifasi sifatida qo'shiladi.

## Git
- `main` ga PR orqali: branch `feat/<qisqa-nom>`, commit va PR sarlavhasi o'zbekcha: `<Bo'lim>: nima o'zgardi`.
