# PhoneMarket

Интернет-магазин смартфонов и электроники для Таджикистана: Next.js 15, React 19, TypeScript, Tailwind, Supabase (PostgreSQL, Auth, Storage). Языки: русский и таджикский. Валюта: TJS. Тёмный премиум-дизайн, PWA.

## Быстрый старт
1. `npm install`
2. `cp .env.example .env.local` и заполните значения (без Supabase сайт работает в демо-режиме на тестовых товарах: каталог, сравнение; корзина, вход и заказы недоступны).
3. Supabase: SQL Editor → выполнить по порядку `supabase/migrations/0001` … `0006`, затем (для разработки) `supabase/seed.sql`. Authentication → URL Configuration: добавить `http://localhost:3000/auth/callback`.
4. Администратор: зарегистрируйтесь, затем `update profiles set role = 'admin' where id = (select id from auth.users where email = 'ВАША_ПОЧТА');`
5. `npm run dev` → http://localhost:3000 (языки: `/ru`, `/tg`)

## Команды
`npm run dev` · `npm run build` · `npm test` · `npm run typecheck` · `npm run lint` · `npm run check:env`

## Структура
```
supabase/migrations/   0001 схема · 0002 RLS · 0003 корзина и заказы (place_order) · 0004 платежи · 0005 админка и хранилище · 0006 баннеры, отзывы
supabase/seed.sql      тестовые данные
src/app/[locale]/      сайт: каталог, товар, корзина, оформление, заказы, кабинет, сравнение, избранное, админка (/admin)
src/app/api/           webhook оплаты, health
src/components/        ui, layout, home, catalog, product, auth, admin
src/lib/               data (каталог), supabase, cart, payments, ratelimit, pricing, format
src/messages/          ru.json, tg.json
tests/ · docs/         автотесты · DEPLOYMENT, LAUNCH, TESTING
```

## Безопасность
Права проверяются на сервере и в БД (RLS); роль админа проверяется в каждом действии. Цены, остатки и суммы заказа считает БД (`place_order`), клиент их не передаёт. Заказ оплачен только после webhook с проверенной подписью и сверкой суммы. Ключи только в переменных окружения; `SUPABASE_SERVICE_ROLE_KEY` не попадает в браузер. Ограничитель запросов в памяти процесса (`src/lib/limiter.ts`): для нескольких серверов нужен Redis/Upstash. CSP в режиме Report-Only (`next.config.mjs`).

## Онлайн-оплата
Провайдер для продавцов в Таджикистане: Alif Bank, интернет-эквайринг (alif.tj/en/business/acquiring, документация docs.acquiring.alif.tj). Готово: таблица `payments`, webhook `/api/payments/webhook`, функции `confirm_payment`/`fail_payment` (только service_role, сверяют сумму, идемпотентны), кнопка оплаты и статусы. **Не включено:** адаптер `src/lib/payments/alif.ts` (`implemented = false`), потому что схема подписи Alif открыто не опубликована; нужны договор, тестовые ключи и документация. Пока сайт принимает только оплату при получении, а пункт «Онлайн-оплата» помечен «не настроена».

## Известные ограничения
- Проект написан без возможности запустить его в среде разработки (не было сети): перед деплоем выполните `npm install`, `npm run typecheck`, `npm run build` и поправьте возможные ошибки типов.
- Неоплаченные онлайн-заказы не отменяются автоматически (отмена вручную в админке возвращает товар на склад).
- Админка только на русском. Страницы «Доставка», «Возврат», «Конфиденциальность» содержат типовой текст, его нужно проверить перед запуском.

Деплой: `docs/DEPLOYMENT.md`. Чек-лист запуска: `docs/LAUNCH.md`. Тестирование: `docs/TESTING.md`.
