// تفسير API — دوال جلب جاهزة
// انسخ هذا الملف في مشروعك واستعمل الدوال مباشرة، دون مفتاح.

const TAFSIR_API = 'https://hanafiakh.github.io/tafsir-api/';

// قائمة السور الـ114: الرقم والاسم وعدد الآيات
export async function listSurahs() {
  const res = await fetch(TAFSIR_API + 'api/muyassar/surahs.json');
  return (await res.json()).surahs;
}

// سورة كاملة: { book, surah, name, ayahs: [{ ayah, text, tafsir }] }
export async function getSurah(surah) {
  const res = await fetch(`${TAFSIR_API}api/muyassar/${surah}.json`);
  return res.json();
}

// آية واحدة بنصها وتفسيرها الميسر
export async function getAyah(surah, ayah) {
  const data = await getSurah(surah);
  return { surahName: data.name, ...data.ayahs[ayah - 1] };
}

// مثال:
// const kursi = await getAyah(2, 255);
// console.log(kursi.text);   // نص آية الكرسي بالرسم العثماني
// console.log(kursi.tafsir); // تفسيرها الميسر
