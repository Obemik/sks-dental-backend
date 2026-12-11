import { prisma } from '../db.js';
import { roundRating } from '../utils/format.js';

export async function getStats(req, res) {
  const [reviews, doctorsCount] = await prisma.$transaction([
    prisma.review.aggregate({
      where: { status: 'APPROVED' },
      _avg: { rating: true },
      _count: true,
    }),
    prisma.doctor.count({ where: { isActive: true } }),
  ]);

  res.json({
    rating: roundRating(reviews._avg.rating),
    reviewsCount: reviews._count,
    doctorsCount,
  });
}
