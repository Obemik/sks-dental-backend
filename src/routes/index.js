import { Router } from 'express';
import { getDoctor, listDoctors } from '../controllers/doctors.controller.js';
import { listReviews } from '../controllers/reviews.controller.js';
import { getService, listServices } from '../controllers/services.controller.js';
import { getStats } from '../controllers/stats.controller.js';

export const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Express 5 сам передає помилку з async-обробника в обробник помилок,
// тому try/catch у контролерах не потрібен.
router.get('/services', listServices);
router.get('/services/:slug', getService);

router.get('/doctors', listDoctors);
router.get('/doctors/:slug', getDoctor);

router.get('/reviews', listReviews);

router.get('/stats', getStats);
