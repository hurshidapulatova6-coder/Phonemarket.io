# Деплой PhoneMarket

## 1. Supabase (база, вход, фото)
1. supabase.com → New project. Регион выберите ближайший к покупателям.
2. SQL Editor: выполните по порядку `supabase/migrations/0001_schema.sql` … `0006_content_reviews.sql`. Тестовые данные `supabase/seed.sql` нужны только для проверки; в рабочей базе замените их реальными товарами и ценами доставки в админке.
3. Authentication → URL Configuration: Site URL = `https://ваш-домен`; Redirect URLs: `https://ваш-домен/auth/callback`.
4. Authentication → Providers → Email: включите подтверждение почты, минимальная длина пароля 8.
5. Письма (подтверждение, сброс пароля): встроенная почта Supabase сильно ограничена по числу писем, для боевого сайта подключите свой SMTP (Project Settings → Authentication → SMTP).
6. Settings → API: скопируйте Project URL, anon key и service_role key. **service_role только на сервере.**

## 2. Vercel (сайт)
1. Загрузите проект на GitHub (CI из `.github/workflows/ci.yml` запустит проверки).
2. vercel.com → Add New → Project → выберите репозиторий. Framework: Next.js.
3. Environment Variables (Production), значения из `.env.example`: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL` (https), `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_EMAIL`. `PAYMENT_PROVIDER` оставьте пустым, пока не подключена онлайн-оплата.
4. Deploy. Затем Domains → добавьте свой домен (HTTPS выдаётся автоматически) и обновите Site URL в Supabase.
5. Локально перед деплоем: `npm run check:env`, `npm run typecheck`, `npm test`, `npm run build`.

## 3. Первый администратор
Зарегистрируйтесь на сайте и подтвердите почту, затем в SQL Editor:
`update profiles set role = 'admin' where id = (select id from auth.users where email = 'ВАША_ПОЧТА');`
После этого в личном кабинете появится «Админ-панель».

## 4. Онлайн-оплата
См. раздел «Онлайн-оплата» в README (Alif Bank): адаптер включается после договора и получения ключей. В webhook укажите `https://ваш-домен/api/payments/webhook`.

## 5. Мониторинг и резервные копии
- `GET /api/health` для UptimeRobot или аналога.
- Проверьте, какие резервные копии даёт ваш тариф Supabase; при необходимости делайте регулярные выгрузки базы.
