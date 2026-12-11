# SKS Dental: backend

REST API сайту стоматологічної клініки. Node.js (22.9+) і Express.

## Запуск

1. Встановити залежності: `npm install`
2. Скопіювати `.env.example` у `.env` (PowerShell: `Copy-Item .env.example .env`)
3. Вписати в `.env` рядок `DATABASE_URL` (Supabase: Connect, Session pooler)
4. Згенерувати клієнт бази: `npm run db:generate`
5. Застосувати нові міграції: `npm run db:deploy`
6. Запустити: `npm run dev`

Перевірка: http://localhost:8000/api/health має повернути `{"status":"ok"}`.

## Команди

| Команда | Що робить |
|---|---|
| `npm run dev` | запуск для розробки, перезапускається після змін у коді |
| `npm start` | звичайний запуск |
| `npm run db:generate` | оновити Prisma Client після змін у `prisma/schema.prisma` |
| `npm run db:deploy` | застосувати нові міграції до бази |
| `npm run db:status` | перевірити підключення і стан міграцій |

База в Supabase спільна для команди: не запускайте `prisma migrate reset` і `prisma db push`.
У кожній новій таблиці вмикайте RLS у міграції: `ALTER TABLE "назва" ENABLE ROW LEVEL SECURITY;`

## Змінні `.env`

| Змінна | Опис |
|---|---|
| `PORT` | порт API, за замовчуванням 8000 |
| `CLIENT_URL` | адреса фронтенду для CORS, обов'язкова |
| `DATABASE_URL` | рядок підключення до PostgreSQL у Supabase, секретний |

Після зміни `.env` перезапустіть сервер.
