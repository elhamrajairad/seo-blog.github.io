# وبلاگ تمرین سئو (Next.js)

## اجرا
```bash
npm install
npm run dev      # http://localhost:3000
```

برای نسخه‌ی نهایی: `npm run build && npm start`

## تنظیمات سایت
همه‌ی مشخصات (نام، توضیح، آدرس، زبان، متن فوتر و ...) در فایل `.env.local` است.
بعد از تغییر، سرور را دوباره اجرا کنید.

## پست جدید
یک فایل `.md` در `content/posts` بسازید (راهنما: `content/posts/README-HOW-TO-ADD-POST.txt`).

## امکانات سئو
- عنوان و متا دیسکریپشن جدا برای هر صفحه
- آدرس canonical و Open Graph
- JSON-LD از نوع Article برای پست‌ها
- `/sitemap.xml` و `/robots.txt` خودکار
- HTML معنایی (header, nav, main, article, footer, time)

## انتشار روی GitHub Pages
1. نام ریپو باید `نام-کاربری.github.io` باشد (مثلا `seo-ino.github.io`).
2. در Settings → Pages گزینه‌ی Source را روی **GitHub Actions** بگذارید.
3. در `.env.local` مقدار `SITE_URL` را به آدرس سایت تغییر دهید.
4. با هر Commit روی برنچ `main` سایت خودکار ساخته و منتشر می‌شود (فایل: `.github/workflows/deploy.yml`).
