// تفسير API — دوال جلب جاهزة
// انسخ هذا الملف في مشروعك واستعمل الدوال مباشرة، دون مفتاح.
// الكتب: muyassar, mukhtasar, saadi, jalalayn, siraaj, ibn-juzay,
//        fath-alqadeer, ibn-aashoor

const TAFSIR_API = 'https://hanafiakh.github.io/tafsir-api/';

// قائمة الكتب المتوفرة وروابطها
export async function listBooks() {
  const res = await fetch(TAFSIR_API + 'api/books.json');
  return (await res.json()).books;
}

// قائمة السور الـ114 لكتاب: الرقم والاسم وعدد الآيات
export async function listSurahs(book = 'muyassar') {
  const res = await fetch(`${TAFSIR_API}api/${book}/surahs.json`);
  return (await res.json()).surahs;
}

// سورة كاملة: { book, surah, name, ayahs: [{ ayah, text, tafsir }] }
export async function getSurah(book, surah) {
  const res = await fetch(`${TAFSIR_API}api/${book}/${surah}.json`);
  return res.json();
}

// آية واحدة بنصها وتفسيرها من الكتاب المطلوب.
// إن كان الكتاب يفسّر مجموعة آيات معاً، يُرجع مقطع المجموعة.
export async function getAyah(book, surah, ayah) {
  let data = await getSurah(book, surah);
  if (data.nextPart && ayah > data.ayahs.length) {
    const res = await fetch(TAFSIR_API + data.nextPart);
    data = await res.json();
  }
  const a = data.ayahs.find(x => x.ayah === ayah) || data.ayahs[ayah - 1];
  const t = (!a.tafsir && a.tafsirFrom)
    ? (data.ayahs.find(x => x.ayah === a.tafsirFrom) || a) : a;
  return { surahName: data.name, ayah: a.ayah, text: a.text, tafsir: t.tafsir,
           words: a.words };
}

// مثال:
// const kursi = await getAyah('saadi', 2, 255);
// console.log(kursi.text);   // نص آية الكرسي بالرسم العثماني
// console.log(kursi.tafsir); // تفسيرها عند السعدي
