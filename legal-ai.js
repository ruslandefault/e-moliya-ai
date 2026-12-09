'use strict';
/* =====================================================================
   Qonunchilik: ichki sahifalar va AI norma nazorati ma'lumotlari.
   Sahifalar: AI norma nazorati (avvalgi "Normativ baza" — normativ hujjatlar, tahrirlar,
   operatsiyani tekshirish) va AI chat — qonun doirasida (legal-chat.js).
   Bu fayldagi normalar va nomuvofiqliklar (LV_NORMS, LV) AI chatda ishlatiladi.
   Barcha raqamlar va holatlar — demo. Norma matnlari qisqacha mazmun, rasmiy matn emas.
   ===================================================================== */

/* Qonunchilik menyusiga ichki sahifalar */
NAV.find(n => n.id === 'legal').pages = [['legal', 'AI norma nazorati', 'book']];

/* Nazorat qoidalari: har biri bitta normaga bog'langan */
const LV_NORMS = [
  { id: 'XR-014', n: "Xaridni bo'lib yuborish", doc: "Davlat xaridlari to'g'risidagi Qonun", ed: '01.03.2026 tahriri', dir: 'Xaridlar', hits: 47, prec: 92, on: true, q: "Bir turdagi tovarlarni xarid usulini tanlash talablarini chetlab o'tish maqsadida qismlarga bo'lish taqiqlanadi." },
  { id: 'XR-022', n: "Manfaatlar to'qnashuvi", doc: "Davlat xaridlari to'g'risidagi Qonun", ed: '01.03.2026 tahriri', dir: 'Xaridlar', hits: 9, prec: 78, on: true, q: "Xarid ishtirokchisi bilan aloqador shaxslar xarid jarayonida qatnashmasligi kerak." },
  { id: 'XR-031', n: "Qabulsiz to'liq to'lov", doc: "Buxgalteriya hisobi to'g'risidagi Qonun", ed: '2024 tahriri', dir: 'Xaridlar', hits: 23, prec: 88, on: true, q: "Har bir xo'jalik operatsiyasi birlamchi hujjat (qabul dalolatnomasi, kirim) bilan rasmiylashtiriladi." },
  { id: 'IH-007', n: 'Buyruqsiz mukofot va ustama', doc: 'Budjet tashkilotlarida ish haqi hisoblash tartibi', ed: '15.11.2026 tahriri', dir: 'Ish haqi', hits: 61, prec: 90, on: true, eds: [['01.01.2025', '2025 tahriri'], ['15.11.2026', '15.11.2026 tahriri']], q: "Ustama va mukofotlar rahbar buyrug'i asosida, belgilangan chegaralar doirasida to'lanadi." },
  { id: 'IH-012', n: "Bo'shagan xodimga hisoblash", doc: 'Mehnat kodeksi', ed: '2025 tahriri', dir: 'Ish haqi', hits: 18, prec: 97, on: true, q: "Mehnat shartnomasi bekor qilingan kundan keyin ish haqi hisoblanmaydi; yakuniy hisob-kitob bo'shatish kuni qilinadi." },
  { id: 'BJ-004', n: 'Smeta va limitdan ortiq xarajat', doc: 'Budjet kodeksi', ed: "2026 yil o'zgartirishlari", dir: 'Budjet', hits: 34, prec: 95, on: true, q: "Xarajatlar tasdiqlangan smeta va ajratilgan limitlar doirasida amalga oshiriladi." },
  { id: 'BJ-011', n: "Bekor qilingan tartib bo'yicha sarf", doc: "Budjetdan tashqari mablag'larni sarflash tartibi", ed: '31.12.2025 dan bekor', dir: 'Budjet', hits: 7, prec: 99, on: true, q: "Hujjat 31.12.2025 dan kuchini yo'qotgan; undan keyingi operatsiyalarga qo'llanmaydi." },
  { id: 'BX-003', n: 'Yopilgan davrga tuzatish', doc: "Buxgalteriya hisobi to'g'risidagi Qonun", ed: '2024 tahriri', dir: 'Buxgalteriya', hits: 12, prec: 84, on: true, q: "Yopilgan hisobot davriga tuzatish faqat asoslovchi hujjat bilan, belgilangan tartibda kiritiladi." },
  { id: 'XS-002', n: "Safar me'yoridan ortiq to'lov", doc: 'Xizmat safari xarajatlarini qoplash tartibi', ed: '2026 tahriri', dir: 'Xizmat safari', hits: 15, prec: 89, on: false, q: "Kunlik va yashash xarajatlari belgilangan me'yorlar doirasida qoplanadi." },
];
const lvNorm = id => LV_NORMS.find(n => n.id === id);
/* Operatsiya sanasida amalda bo'lgan tahrir (sana: dd.mm.yyyy) */
const lvDay = d => d.split('.').reverse().join('');
const lvEd = (n, date) => { if (!n.eds) return n.ed; let e = n.eds[0][1]; n.eds.forEach(([from, t]) => { if (lvDay(date) >= lvDay(from)) e = t; }); return e; };

/* Nomuvofiqliklar: [id, qoida, nomi, tashkilot, hudud id, summa mln, sana, xavf, SI ishonchi %, maqom, operatsiyalar soni, fakt, tafovut] */
const LV = [
  ['NZ-2026-1184', 'IH-012', "Ishdan bo'shagan xodimga 2 oy ish haqi hisoblangan", '3-son quyi tashkilot', 'far', 21.6, '31.08.2026', 'crit', 97, 'Reviziyada', 4, "Xodim 15.06.2026 da bo'shatilgan (buyruq № 41-k), iyul–avgust uchun ish haqi hisoblangan va to'langan.", "Shartnoma bekor qilingandan keyin 2 oy davomida hisob davom etgan."],
  ['NZ-2026-1179', 'XR-014', "9 kunda 12 ta bir turdagi xarid, har biri chegaradan 2–6% past", "Ta'minot bo'limi", 'far', 1148.0, '02.05.2026', 'high', 92, 'Yuristda', 12, "Ofis jihozlari 12 ta alohida shartnoma bilan xarid qilingan; jami summa tanlov chegarasidan 3.4 baravar yuqori.", "Xarid usuli tanlovdan to'g'ridan-to'g'ri xaridga tushirilgan."],
  ['NZ-2026-1176', 'IH-007', '27 nafar xodimga buyruqsiz mukofot', '3-son quyi tashkilot', 'tsv', 186.4, '14.06.2026', 'crit', 94, 'Reviziyada', 27, "Iyun vedomostida 27 nafar xodimga mukofot hisoblangan; mukofot buyrug'i tizimda yo'q.", "Mukofot uchun asos (buyruq) mavjud emas, chegara ham 18% oshgan."],
  ['NZ-2026-1171', 'XR-031', "100% to'lov, 60 kundan beri qabul dalolatnomasi yo'q", 'Hududiy boshqarma', 'sam', 412.7, '27.08.2026', 'high', 88, 'Yangi', 1, "SH-2026/417 bo'yicha to'liq to'lov o'tkazilgan; TMZ kirimi va qabul dalolatnomasi qayd etilmagan.", "Operatsiya birlamchi hujjat bilan tasdiqlanmagan."],
  ['NZ-2026-1166', 'BJ-004', 'Tovar-moddiy zaxiralar moddasi bo\'yicha limitdan 4% ortiq xarajat', "Xo'jalik boshqarmasi", 'qas', 44.8, '18.10.2026', 'mid', 95, 'Yangi', 6, "Modda bo'yicha yillik limit 1 120.0 mln, kassa xarajati 1 164.8 mln.", "Limitdan 44.8 mln so'm ortiq sarflangan; smetaga o'zgartirish kiritilmagan."],
  ['NZ-2026-1162', 'BJ-011', "Bekor qilingan tartib asosida budjetdan tashqari mablag' sarfi", "O'quv markazi", 'tsh', 63.2, '12.02.2026', 'high', 99, 'Yuristda', 3, "To'lov asosida 31.12.2025 dan kuchini yo'qotgan idoraviy hujjat ko'rsatilgan.", "Operatsiya sanasida bu hujjat amalda bo'lmagan."],
  ['NZ-2026-1158', 'XR-022', "G'olib yetkazib beruvchi va komissiya a'zosi umumiy telefon raqamiga ega", '1-son quyi tashkilot', 'tsv', 2356.0, '11.04.2026', 'high', 78, 'Yuristda', 9, "9 ta tanlovdan 7 tasida bir xil kontaktli ishtirokchi g'olib bo'lgan.", "Aloqadorlik ehtimoli bor — davlat reyestri bilan tasdiqlanmagan."],
  ['NZ-2026-1153', 'BX-003', 'III chorak yopilgandan keyin 6-memorial orderga tuzatish', 'Hududiy boshqarma', 'bux', 38.9, '30.09.2026', 'mid', 84, 'Bartaraf etildi', 2, "Tuzatish yozuvi 14.10.2026 da yopilgan davrga kiritilgan.", "Asoslovchi hujjat keyinroq ilova qilingan."],
  ['NZ-2026-1149', 'IH-007', "Ustama ulushi chegaradan 9 foiz punkt yuqori", '3-son quyi tashkilot', 'far', 74.2, '30.07.2026', 'mid', 86, 'Yangi', 14, "14 nafar xodimga ustama 59% (chegara 50%).", "Chegaradan ortiq qism uchun asos ko'rsatilmagan."],
  ['NZ-2026-1144', 'XS-002', "Xizmat safari kunlik xarajati me'yordan 2 baravar ortiq", 'Tibbiyot muassasasi', 'qqr', 6.8, '22.09.2026', 'low', 89, 'Bartaraf etildi', 5, "5 ta safar bo'yicha kunlik xarajat me'yordan 2.1 baravar yuqori qoplangan.", "Ortiqcha qism qaytarildi (to'lov topshiriqnomasi № 2281)."],
  ['NZ-2026-1139', 'XR-014', 'Kartrij xaridi 4 ta shartnomaga bo\'lingan', "Xo'jalik boshqarmasi", 'nam', 96.4, '05.09.2026', 'mid', 81, 'Rad etildi', 4, "Kartrijlar 4 ta shartnoma bilan 3 hafta ichida xarid qilingan.", "Revizor xulosasi: xaridlar turli moliyalashtirish manbalaridan — buzilish emas."],
  ['NZ-2026-1131', 'BJ-004', "Kommunal xizmatlar limiti 98% o'zlashtirilgan, yangi shartnoma tuzilgan", 'Tibbiyot muassasasi', 'qas', 28.1, '03.11.2026', 'low', 72, 'Yangi', 1, "Limit qoldig'i 1.9 mln bo'lgan holda 28.1 mln so'mlik shartnoma ro'yxatdan o'tkazilgan.", "Shartnoma summasi limit qoldig'idan oshadi."],
  ['NZ-2026-1127', 'IH-012', "Vakant lavozim bo'yicha 5 oy ish haqi hisoblangan", "Xo'jalik boshqarmasi", 'qas', 74.2, '30.07.2026', 'crit', 91, 'Reviziyada', 10, "Shtat jadvalida vakant 2 ta lavozim bo'yicha mart–iyul oylarida hisoblash bo'lgan.", "Lavozimga tayinlash buyrug'i yo'q."],
  ['NZ-2026-1120', 'XR-031', 'Ombor kirimisiz yoqilg\'i xaridi', 'Hududiy boshqarma', 'and', 17.3, '14.10.2026', 'low', 76, 'Yangi', 2, "Yoqilg'i uchun to'lov bor, yo'l varaqalari va kirim hujjati yo'q.", "Sarflanganlik hujjat bilan tasdiqlanmagan."],
].map(r => ({ id: r[0], rule: r[1], t: r[2], org: r[3], reg: r[4], sum: r[5], date: r[6], sev: r[7], conf: r[8], st: r[9], ops: r[10], fact: r[11], gap: r[12] }));
const LV_ST = { 'Yangi': 'b-info', 'Yuristda': 'b-purple', 'Reviziyada': 'b-mid', 'Bartaraf etildi': 'b-low', 'Rad etildi': 'b-muted' };
const lvReg = id => REGIONS.find(r => r.id === id);

/* Avvalgi alohida "AI norma nazorati" sahifasi (#legal-ai) olib tashlandi — eski havolalar Qonunchilikka o'tadi */
PAGES['legal/ai'] = { sections: [], redirect: () => 'legal', render: () => '' };
