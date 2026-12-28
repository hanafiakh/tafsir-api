# تفسير API — التفسير الميسر

واجهة بيانات ثابتة (Static API) مجانية وعامة: نص القرآن الكريم بالرسم العثماني
مع **التفسير الميسر** لكل آية، في ملفات JSON جاهزة للجلب مباشرة في أي موقع
أو تطبيق، دون مفتاح ودون تسجيل.

- الموقع التجريبي: https://hanafiakh.github.io/tafsir-api/
- قاعدة الروابط: `https://hanafiakh.github.io/tafsir-api/`

## الروابط (Endpoints)

| الرابط | ما فيه |
|---|---|
| `api/books.json` | قائمة الكتب المتوفرة وروابطها |
| `api/muyassar/surahs.json` | السور الـ114: الرقم والاسم وعدد الآيات |
| `api/muyassar/{surah}.json` | سورة كاملة: كل آية بنصها وتفسيرها، مثل `api/muyassar/2.json` |
| `api/muyassar/all.json` | المصحف كاملاً بالتفسير في ملف واحد (نحو 4 ميغابايت) |

شكل ملف السورة:

```json
{
  "book": "التفسير الميسر",
  "surah": 1,
  "name": "الفاتحة",
  "ayahs": [
    { "ayah": 1, "text": "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", "tafsir": "أبتدئ قراءة القرآن باسم الله مستعيناً به..." }
  ]
}
```

## طريقة الإضافة إلى موقعك

انسخ هذا الكود في صفحتك، وغيّر رقم السورة والآية:

```html
<div id="tafsir" dir="rtl" lang="ar"></div>
<script>
async function showTafsir(surah, ayah) {
  const res = await fetch(
    `https://hanafiakh.github.io/tafsir-api/api/muyassar/${surah}.json`
  );
  const data = await res.json();
  const a = data.ayahs[ayah - 1];
  document.getElementById('tafsir').innerHTML =
    `<h3>سورة ${data.name} — الآية ${a.ayah}</h3>` +
    `<p style="font-size:1.6em;line-height:2">${a.text}</p>` +
    `<p style="line-height:1.9">${a.tafsir}</p>`;
}
showTafsir(2, 255); // آية الكرسي
</script>
```

أمثلة جاهزة في مجلد [`examples/`](examples/):

- [`examples/embed.html`](examples/embed.html) — صفحة كاملة فيها اختيار سورة وآية وعرض التفسير.
- [`examples/fetch.js`](examples/fetch.js) — دوال جلب جاهزة: قائمة السور، سورة كاملة، آية واحدة.

## ملاحظات

- الروابط تعمل من أي موقع (CORS مفتوح من GitHub Pages)، ولا تحتاج مفتاحاً.
- اجلب ملف السورة مرة واحدة واحفظه عندك (Cache) بدل جلبه عند كل آية.
- البيانات ثابتة لا تتغير روابطها؛ أي تحديث يُعلن في هذا المستودع برقم إصدار.

## المصدر والترخيص

نص التفسير الميسر من إصدار مجمع الملك فهد لطباعة المصحف الشريف،
والبيانات الرقمية من [Quranpedia](https://quranpedia.net) (إصدار البيانات 2026-12-25):
حرة الاستعمال في التطبيقات والمواقع وأدوات البحث، وإعادة نشرها قاعدةَ بيانات
تستلزم نسبة الفضل إلى Quranpedia.net مع ذكر إصدار البيانات — انظر
[`LICENSE-DATA.md`](LICENSE-DATA.md).

هذا المستودع من مشاريع **الحنفي بن عبد الله السوسي — راقي في مركز النور تراست**،
ومتجر تطبيقاته: https://hanafiakh.github.io
