import { prisma } from '../db.js';
import * as format from '../utils/format.js';
import { notFound } from '../utils/httpError.js';
import { isSlug, parseFlag, parsePagination, parseSlug } from '../utils/query.js';

const withSpecializations = { specializations: { include: { specialization: true } } };

export async function listDoctors(req, res) {
  const { take, skip } = parsePagination(req.query);
  const featured = parseFlag(req.query.featured, 'featured');
  const specializationSlug = parseSlug(req.query.specialization, 'specialization');

  const where = {
    isActive: true,
    ...(featured !== undefined && { isFeatured: featured }),
    ...(specializationSlug && {
      specializations: { some: { specialization: { slug: specializationSlug } } },
    }),
  };

  const [total, doctors] = await prisma.$transaction([
    prisma.doctor.count({ where }),
    prisma.doctor.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
      take,
      skip,
      include: withSpecializations,
    }),
  ]);

  res.json({ items: doctors.map(format.doctorListItem), total });
}

export async function getDoctor(req, res) {
  const { slug } = req.params;
  if (!isSlug(slug)) throw notFound('Лікаря не знайдено');

  const doctor = await prisma.doctor.findFirst({
    where: { slug, isActive: true },
    include: {
      ...withSpecializations,
      certificates: { orderBy: [{ year: 'desc' }, { id: 'asc' }] },
      schedules: { orderBy: { weekday: 'asc' } },
      services: {
        where: { service: { isActive: true } },
        include: { service: true },
        orderBy: { service: { sortOrder: 'asc' } },
      },
    },
  });
  if (!doctor) throw notFound('Лікаря не знайдено');

  // Середню оцінку рахує база, а не JS: не треба тягнути всі відгуки
  const stats = await prisma.review.aggregate({
    where: { doctorId: doctor.id, status: 'APPROVED' },
    _avg: { rating: true },
    _count: true,
  });

  res.json({
    ...format.doctorListItem(doctor),
    bio: doctor.bio,
    education: doctor.education,
    certificates: doctor.certificates.map(({ id, title, year, imageUrl }) => ({ id, title, year, imageUrl })),
    schedule: doctor.schedules.map(format.scheduleItem),
    services: doctor.services.map(({ service }) => ({
      id: service.id,
      slug: service.slug,
      title: service.title,
    })),
    rating: format.roundRating(stats._avg.rating),
    reviewsCount: stats._count,
  });
}
