import { prisma } from '../db.js';
import * as format from '../utils/format.js';
import { parseOption, parsePagination, parseSlug } from '../utils/query.js';

export async function listReviews(req, res) {
  const { take, skip } = parsePagination(req.query);
  const doctorSlug = parseSlug(req.query.doctor, 'doctor');
  const placement = parseOption(req.query.placement, 'placement', ['home', 'services']);

  const where = {
    status: 'APPROVED',
    ...(doctorSlug && { doctor: { slug: doctorSlug } }),
    ...(placement && { placement: placement.toUpperCase() }),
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
