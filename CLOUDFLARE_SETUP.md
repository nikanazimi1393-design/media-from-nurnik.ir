# راه‌اندازی نور نیک روی Cloudflare

## معماری
- رابط کاربری: Cloudflare Pages متصل به مخزن GitHub
- API: Cloudflare Pages Functions داخل پوشه‌ی `functions/`
- پایگاه داده: Cloudflare D1 با binding به نام `DB`

## ۱. ساخت D1
1. وارد داشبورد Cloudflare شوید.
2. از بخش **Workers & Pages → D1 SQL Database** یک دیتابیس با نام `noor-nik-media` بسازید.
3. شناسه‌ی دیتابیس را نگه دارید.
4. در پروژه‌ی Pages به **Settings → Functions → D1 database bindings** بروید.
5. یک binding با متغیر `DB` و دیتابیس ساخته‌شده اضافه کنید.

## ۲. اجرای ساختار جداول
محتوای فایل `migrations/0001_initial.sql` را در بخش **D1 → Console** اجرا کنید.
این کار جدول‌های کاربران، ورودهای OAuth، نشست‌ها، مقاله‌ها، مخزن‌ها و پیشرفت مطالعه را می‌سازد.

## ۳. اتصال Pages به GitHub
1. در Cloudflare از **Workers & Pages → Create → Pages → Connect to Git** استفاده کنید.
2. مخزن `nikanazimi1393-design/media-from-nurnik.ir` را انتخاب کنید.
3. چون سایت فعلاً HTML/CSS/JS ساده است، Build command را خالی بگذارید و Build output directory را روی `.` قرار دهید (ریشه‌ی مخزن).
4. پس از اولین Deploy، دامنه‌ی سفارشی `media.nurnik.ir` را از بخش Custom domains اضافه کنید.

## ۴. بررسی API
پس از اتصال D1، این مسیر باید پاسخ موفق بدهد:
- `/api/health`
- `/api/articles`

تا وقتی D1 ساخته و به binding با نام `DB` متصل نشده باشد، API با وضعیت 503 پاسخ می‌دهد.

## امنیت و ورود
ثبت‌نام، نشست امن و Google OAuth هنوز پیاده‌سازی نشده‌اند. برای فعال‌سازی آن‌ها باید callback سمت سرور، اعتبارسنجی state، کوکی امن و نگهداری Client Secret در Cloudflare Secrets تنظیم شود. هیچ Client Secret یا رمز عبوری را داخل GitHub یا فایل‌های فرانت‌اند قرار ندهید.
