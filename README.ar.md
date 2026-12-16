<div dir="rtl">

# AirDemo

[English](README.md) · [Español](README.es.md)

تطبيق "مرحباً بالعالم" بسيط مبني باستخدام [React](https://react.dev/) 19 و[Vite](https://vite.dev/).

## البدء

<div dir="ltr">

```bash
npm install
npm run dev
```

</div>

يطبع خادم التطوير رابطاً محلياً (الرابط الافتراضي [http://localhost:5173](http://localhost:5173)) ويدعم الاستبدال الفوري للوحدات (HMR) — عدّل الملف `src/App.jsx` وستتحدث الصفحة دون إعادة تحميل.

## الأوامر

| الأمر | الوصف |
| --- | --- |
| `npm run dev` | تشغيل خادم التطوير Vite مع الاستبدال الفوري للوحدات |
| `npm run build` | إنشاء نسخة الإنتاج داخل المجلد `dist/` |
| `npm run preview` | عرض مخرجات البناء في `dist/` محلياً |
| `npm run lint` | فحص المشروع باستخدام [Oxlint](https://oxc.rs) |

## هيكل المشروع

<div dir="ltr">

```
index.html        صفحة HTML الرئيسية؛ تُحمّل src/main.jsx
src/main.jsx      يركّب <App /> داخل #root ضمن وضع React StrictMode
src/App.jsx       مكوّن "مرحباً بالعالم"
src/index.css     متغيرات التصميم (الوضع الفاتح/الداكن) وأنماط العناصر الأساسية
src/App.css       التنسيقات الخاصة بمكوّن <App />
public/           ملفات ثابتة تُقدَّم كما هي من جذر الموقع
```

</div>

تعتمد التنسيقات على CSS عادي مع خصائص مخصّصة معرّفة في `src/index.css`. تتم معالجة الوضعين الفاتح والداكن تلقائياً عبر `prefers-color-scheme`، لذا يُفضَّل استخدام المتغيّرات الموجودة (`--text`، `--text-h`، `--bg`، `--border`، `--code-bg`) بدلاً من الألوان المكتوبة مباشرةً.

</div>
