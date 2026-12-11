import cors from 'cors';
import express from 'express';
import { router } from './routes/index.js';
import { HttpError } from './utils/httpError.js';

export function createApp({ clientUrl }) {
  const app = express();

  app.disable('x-powered-by');
  app.use(cors({ origin: clientUrl }));
  app.use(express.json());

  app.use('/api', router);

  app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не знайдено' });
  });

  // Express впізнає обробник помилок за чотирма параметрами, тому next потрібен.
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    const status = err.status ?? 500;
    if (status >= 500) {
      console.error(err);
      return res.status(status).json({ error: 'Внутрішня помилка сервера' });
    }
    // Текст HttpError писали ми, його можна показати; повідомлення бібліотек (англійською, з деталями) ні
    return res.status(status).json({ error: err instanceof HttpError ? err.message : 'Некоректний запит' });
  });

  return app;
}
