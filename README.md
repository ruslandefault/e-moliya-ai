# E-moliyaviy monitoring — UI prototipi

E-Moliya sun'iy intellekt tizimining interaktiv UI prototipi (prezentatsiya uchun). Barcha ma'lumotlar demo, backend yo'q.

## Ishga tushirish

`index.html` faylini brauzerda oching. Server shart emas.

Ixtiyoriy, lokal server orqali:

```
python -m http.server 5178
```

so'ng `http://localhost:5178` manzilini oching.

## Demo hisoblar (login = parol)

| Login | Rol |
|---|---|
| `admin` | Administrator (to'liq huquq) |
| `rahbar` | Rahbariyat |
| `hudud` | Hududiy rahbar (Samarqand viloyati) |
| `revizor` | Revizor |
| `buxgalter` | Bosh buxgalter |

## Tarkib

| Fayl | Vazifasi |
|---|---|
| `index.html` | Lokal ochish uchun sahifa |
| `artifact.html` | claude.ai Artifact sifatida nashr qilish uchun sahifa |
| `styles.css`, `auth.css` | Dizayn tokenlari (kun/tun rejimi) va stillar |
| `core.js` | Yordamchi funksiyalar, ikonkalar, SVG diagrammalar, menyu va routing |
| `chat.js` | AI Chat javob mexanizmi (demo ssenariylar) |
| `voice.js` | AI Chat: ovozli xabar yozish va audio fayl yuborish, tinglash, transkripsiya |
| `pages.js` | Asosiy sahifalar: Bosh sahifa, AI Chat, Analitika, Reviziya, Monitoring, Qonunchilik, Xavflar, Topshiriqlar, Ijrochilar, Hisobotlar, Boshqaruv › Tizim holati |
| `integration.js` | Integratsiya bo'limi: ichki manbalar holati va tashqi platformalar katalogi (my.soliq.uz, Didox, UzASBO, cbu.uz, xarid.uzex.uz va b.) |
| `legal-ai.js` | Qonunchilik ichki sahifalari (AI norma nazorati — avvalgi Normativ baza) va AI chat uchun normalar hamda nomuvofiqliklar ma'lumotlari |
| `legal-chat.js` | Qonunchilik › AI chat — qonun doirasida: AI Chat dizaynida, javob faqat normativ baza va nazorat qoidalari doirasida, tekshiruv sanasidagi tahrir bilan |
| `extra.js` | Qo'shimcha ekranlar: ma'lumotlar sifati, tashkilotlar taqqoslash, tavsiyalar, affillanganlik, qarzlar yoshi, revizor tasdiqlashi, audit jurnali, E-Moliya menyulari qamrovi |
| `select.js` | Barcha `<select>` lar uchun yagona chiroyli ochiladigan ro'yxat (klaviatura bilan ham ishlaydi) |
| `filters.js` | Davr, manba, hudud va tashkilot filtrlari (sahifa va har bir kartochka uchun alohida) |
| `appearance.js` | Boshqaruv › Ko'rinish: shrift turi va o'lchami, tizim ranglari, kartochka sarlavhasi foni, orqa fon naqshi (14 tur: to'rli, uchburchakli to'r, asalari, girih va b.) (shu brauzerda saqlanadi) |
| `hub.js`, `hub.css` | Monitoring yon panelida yo'nalishlar (Umumiy ko'rsatkichlar, Rejalashtirish va moliyalashtirish, Ish haqi, Moddiy boyliklar hisobi, Shartnoma hisobi, Pensiya — hozircha «tez orada» sahifasi), Analitika, Reviziya, Xavflar bo'limlari. Bosh sahifa yon panelida ham shu yo'nalishlar ichki sahifa sifatida («tez orada»). Boshqaruv: yon panelda barcha bo'limlar (Ijrochilar, Hisobotlar, Integratsiya, foydalanuvchilar, tizim holati, ko'rinish, E-Moliya menyulari qamrovi) va foydalanuvchi uchun video qo'llanma (pleyer + darslar ro'yxati, administrator video yuklaydi) |
| `auth.js` | Login, rollar, ruxsatlar matritsasi, foydalanuvchilar |

## Eslatma

Bu faqat interfeys. Raqamlar, tashkilotlar va ismlar to'qib chiqarilgan. Login sahifasiga haqiqiy parol kiritmang: hech narsa hech qayerga yuborilmaydi.
