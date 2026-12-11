# SKS Dental: backend

REST API сайту стоматологічної клініки. Node.js (22.9+) і Express.

## Запуск

1. Встановити залежності: `npm install`
2. Скопіювати `.env.example` у `.env` (PowerShell: `Copy-Item .env.example .env`)
3. Запустити: `npm run dev`

Перевірка: http://localhost:8000/api/health має повернути `{"status":"ok"}`.

## Команди

| Команда | Що робить |
|---|---|
| `npm run dev` | запуск для розробки, перезапускається після змін у коді |
| `npm start` | звичайний запуск |

## Змінні `.env`

| Змінна | Опис |
|---|---|
| `PORT` | порт API, за замовчуванням 8000 |
| `CLIENT_URL` | адреса фронтенду для CORS, обов'язкова |

Після зміни `.env` перезапустіть сервер.
