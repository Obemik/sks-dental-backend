import { prisma } from '../db.js';
import * as format from '../utils/format.js';
import { notFound } from '../utils/httpError.js';
import { isSlug, parseFlag, parsePagination, parseSlug } from '../utils/query.js';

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
        orderBy: [{ sortOrder: 'asc' }, { doctor: { sortOrder: 'asc' } }],
      },
    },
  });
  if (!service) throw notFound('Послугу не знайдено');

  res.json({
    id: service.id,
    slug: service.slug,
    title: service.title,
    shortDescription: service.shortDescription,
    breadcrumbTitle: service.breadcrumbTitle ?? service.title,
    pageTitle: service.pageTitle ?? service.title,
    introTitle: service.introTitle ?? service.title,
    description: service.description,
    stagesTitle: service.stagesTitle ?? 'Етапи лікування',
    pricesTitle: service.pricesTitle ?? 'Вартість послуг',
    priceNote: service.priceNote,
    indications: service.indications,
    contraindications: service.contraindications,
    included: service.included,
    imageUrl: service.imageUrl,
    category: format.category(service.category),
    stages: service.stages.map(({ position, badge, title, description }) => ({ position, badge, title, description })),
    images: service.images.map(({ position, imageUrl, caption }) => ({ position, imageUrl, caption })),
    procedures: service.procedures.map((link) => format.procedure(link.procedure)),
    doctors: service.doctors.map((link) => format.serviceDoctor(link.doctor)),
  });
}
