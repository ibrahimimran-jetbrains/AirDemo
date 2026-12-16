<div dir="rtl">

# AirDemo — Spring PetClinic

[English](README.md) · [Español](README.es.md)

نسخة من مثال Spring PetClinic الشهير: تطبيق لعيادة بيطرية لإدارة أصحاب الحيوانات الأليفة وحيواناتهم والزيارات وأطباء العيادة البيطريين. يتكوّن من واجهة خلفية REST مبنية بـ[Spring Boot](https://spring.io/projects/spring-boot) 3 وواجهة أمامية مبنية بـ[React](https://react.dev/) 19 و[Vite](https://vite.dev/).

## البدء

تحتاج إلى Java 21 أو أحدث وMaven وNode.js. شغّل الواجهة الخلفية والواجهة الأمامية في نافذتين طرفيتين:

<div dir="ltr">

```bash
# 1. Backend — REST API on http://localhost:8080
cd backend
mvn spring-boot:run

# 2. Frontend — UI on http://localhost:5173
npm install
npm run dev
```

</div>

يُعيد خادم التطوير Vite توجيه طلبات `/api` إلى الواجهة الخلفية. تُحفظ البيانات في قاعدة بيانات H2 داخل الذاكرة تُعبّأ من الملف `backend/src/main/resources/data.sql` عند كل تشغيل للواجهة الخلفية، لذا لا تُحفظ التغييرات بعد إعادة التشغيل.

## الميزات

- البحث عن الأصحاب بالاسم الأخير (عند وجود نتيجة واحدة تُفتح مباشرةً)
- إضافة الأصحاب وتعديلهم، مع عرض أخطاء التحقق بجانب كل حقل
- إضافة الحيوانات الأليفة وتعديلها وتسجيل الزيارات
- عرض الأطباء البيطريين وتخصصاتهم

## واجهة REST

<div dir="ltr">

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/owners?lastName=` | Find owners whose last name starts with the given text |
| `GET` | `/api/owners/{id}` | Owner with pets and visits |
| `POST` / `PUT` | `/api/owners`, `/api/owners/{id}` | Create / update an owner |
| `GET` | `/api/pettypes` | Available pet types |
| `POST` / `PUT` | `/api/owners/{id}/pets`, `/api/owners/{id}/pets/{petId}` | Add / update a pet |
| `POST` | `/api/owners/{id}/pets/{petId}/visits` | Add a visit |
| `GET` | `/api/vets` | Veterinarians with specialties |

</div>

تُعيد أخطاء التحقق الرمز `400` مع `{"errors": {"field": "message"}}`.

## الأوامر

| الأمر | الوصف |
| --- | --- |
| `npm run dev` | تشغيل خادم التطوير Vite مع الاستبدال الفوري للوحدات |
| `npm run build` | إنشاء نسخة الإنتاج داخل المجلد `dist/` |
| `npm run preview` | عرض مخرجات البناء في `dist/` محلياً |
| `npm run lint` | فحص الواجهة الأمامية باستخدام [Oxlint](https://oxc.rs) |
| `mvn test` (داخل `backend/`) | تشغيل اختبارات واجهة REST |

## هيكل المشروع

<div dir="ltr">

```
backend/                     Spring Boot app (Maven)
  src/main/java/.../owner/   Owner, Pet, PetType, Visit entities + OwnerController
  src/main/java/.../vet/     Vet, Specialty entities + VetController
  src/main/java/.../system/  Error handling (404s, validation errors)
  src/main/resources/        application.properties, seed data
src/main.jsx                 Mounts <App /> inside a router
src/App.jsx                  Layout (navbar) and routes
src/pages/                   One component per screen
src/components/              Shared form field and loading/error status
src/api.js                   Fetch wrapper for the REST API
src/index.css                Design tokens (light/dark) and base styles
src/App.css                  Layout and component styles
```

</div>

تعتمد التنسيقات على CSS عادي مع خصائص مخصّصة معرّفة في `src/index.css`. يتم التبديل بين الوضعين الفاتح والداكن تلقائياً عبر `prefers-color-scheme`، لذا يُفضَّل استخدام المتغيّرات الموجودة (`--text`، `--text-h`، `--muted`، `--bg`، `--surface`، `--border`، `--accent`، `--danger`) بدلاً من الألوان المكتوبة مباشرةً.

</div>
