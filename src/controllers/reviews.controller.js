import { prisma } from '../db.js';
import * as format from '../utils/format.js';
import { parsePagination, parseSlug } from '../utils/query.js';

export async function listReviews(req, res) {
  const { take, skip } = parsePagination(req.query);
  const doctorSlug = parseSlug(req.query.doctor, 'doctor');

  // Публічно показуємо тільки схвалені модератором відгуки
  const where = {
    status: 'APPROVED',
    ...(doctorSlug && { doctor: { slug: doctorSlug } }),
  };

  const [total, reviews] = await prisma.$transaction([
    prisma.review.count({ where }),
    prisma.review.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take,
      skip,
      include: { doctor: true },
    }),
  ]);

  res.json({ items: reviews.map(format.review), total });
}
