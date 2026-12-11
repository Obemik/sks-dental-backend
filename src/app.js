import cors from 'cors';
import express from 'express';
import { router } from './routes/index.js';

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
    return res.status(status).json({ error: 'Некоректний запит' });
  });

  return app;
}
