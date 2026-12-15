import { Router } from 'express';
import { getClinic } from '../controllers/clinic.controller.js';
import { getDoctor, listDoctors } from '../controllers/doctors.controller.js';
import { listReviews } from '../controllers/reviews.controller.js';
import { getService, listServices } from '../controllers/services.controller.js';
import { getStats } from '../controllers/stats.controller.js';

export const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.get('/services', listServices);
router.get('/services/:slug', getService);

router.get('/doctors', listDoctors);
router.get('/doctors/:slug', getDoctor);

router.get('/reviews', listReviews);

router.get('/stats', getStats);

router.get('/clinic', getClinic);
