# حجزتلك | HAJAZTILLAK 🇯🇴
**الشعار التسويقي:** ملعبك أقرب مما تتخيل.

واجهة أمامية متكاملة (HTML5, CSS3, Vanilla JavaScript) لمنصة رياضية أردنية متخصصة في اكتشاف الملاعب والأكاديميات الرياضية، مقارنة مواصفاتها وأسعارها، والتواصل المباشر مع إداراتها.

## هيكلة الملفات
```text
/hajaztillak
├── assets/
│   ├── images/          # صور الملاعب والأكاديميات والمدن
│   └── icons/           # الشعار البصري SVG
├── css/
│   ├── style.css        # نظام التصميم والهوية البصرية (Dark Navy + Neon Green + RTL)
│   └── responsive.css   # التجاوب مع الشاشات المختلفة
├── js/
│   ├── data.js          # طبقة البيانات المنفصلة (HajaztillakDataService) الجاهزة للربط مع Supabase
│   ├── app.js           # الهيدر والفوتر المشترك والتنقل المتجاوب
│   ├── stadiums.js      # منطق الملاعب، الفلترة، المقارنة، وصفحة تفاصيل الملعب
│   └── academies.js     # منطق الأكاديميات، الفلترة، وصفحة تفاصيل الأكاديمية
├── index.html           # الصفحة الرئيسية
├── explore.html         # استكشاف الملاعب + الفلترة + المقارنة
├── stadium.html         # تفاصيل الملعب
├── academies.html       # استكشاف الأكاديميات
├── academy.html         # تفاصيل الأكاديمية
├── about.html           # من نحن
├── contact.html         # تواصل معنا وتسجيل المنشآت
├── 404.html             # صفحة الخطأ 404
└── README.md
```

## طريقة التشغيل
1. فك الضغط عن مجلد `hajaztillak`.
2. افتح الملف `index.html` مباشرة في أي متصفح حديث، أو شغّله عبر خادم محلي مثل **VS Code Live Server** أو:
   ```bash
   npx serve hajaztillak
   ```

## الربط المستقبلي مع Supabase
جميع استعلامات البيانات معزولة داخل كائن `HajaztillakDataService` في الملف `js/data.js`.
لربط الواجهة بقاعدة بيانات Supabase القائمة لديك:
1. أضف مكتبة `@supabase/supabase-js` في صفحات HTML.
2. استبدل محتوى الدوال غير المتزامنة (`getAllStadiums`, `getStadiumById`, `getAllAcademies`, `getAcademyById`) داخل `js/data.js` باستعلامات `supabase.from('...').select('*')` دون الحاجة لتعديل أي ملف HTML أو CSS.
