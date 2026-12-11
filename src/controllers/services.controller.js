import { prisma } from '../db.js';
import * as format from '../utils/format.js';
import { notFound } from '../utils/httpError.js';
import { isSlug, parseFlag, parsePagination, parseSlug } from '../utils/query.js';

// Для priceFrom у списку потрібні лише ціни активних процедур
const activeProcedurePrices = {
  where: { procedure: { isActive: true } },
  select: { procedure: { select: { price: true } } },
};

export async function listServices(req, res) {
  const { take, skip } = parsePagination(req.query);
  const popular = parseFlag(req.query.popular, 'popular');
  const categorySlug = parseSlug(req.query.category, 'category');

  const where = {
    isActive: true,
    ...(popular !== undefined && { isPopular: popular }),
    ...(categorySlug && { category: { slug: categorySlug } }),
  };

  // Два запити в одній транзакції: total і сторінка рахуються з одного стану бази
  const [total, services] = await prisma.$transaction([
    prisma.service.count({ where }),
    prisma.service.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
      take,
      skip,
      include: { category: true, procedures: activeProcedurePrices },
    }),
  ]);

  res.json({ items: services.map(format.serviceListItem), total });
}

export async function getService(req, res) {
  const { slug } = req.params;
  if (!isSlug(slug)) throw notFound('Послугу не знайдено');

  const service = await prisma.service.findFirst({
    where: { slug, isActive: true },
    include: {
      category: true,
      stages: { orderBy: { position: 'asc' } },
      images: { orderBy: { position: 'asc' } },
      procedures: {
        where: { procedure: { isActive: true } },
        orderBy: { sortOrder: 'asc' },
        include: { procedure: true },
      },
      doctors: {
        where: { doctor: { isActive: true } },
        include: { doctor: true },
        orderBy: { doctor: { sortOrder: 'asc' } },
      },
    },
  });
  if (!service) throw notFound('Послугу не знайдено');

  res.json({
    id: service.id,
    slug: service.slug,
    title: service.title,
    shortDescription: service.shortDescription,
    description: service.description,
    indications: service.indications,
    contraindications: service.contraindications,
    included: service.included,
    imageUrl: service.imageUrl,
    category: format.category(service.category),
    stages: service.stages.map(({ position, title, description }) => ({ position, title, description })),
    images: service.images.map(({ position, imageUrl, caption }) => ({ position, imageUrl, caption })),
    procedures: service.procedures.map((link) => format.procedure(link.procedure)),
    doctors: service.doctors.map((link) => format.doctorShort(link.doctor)),
  });
}
