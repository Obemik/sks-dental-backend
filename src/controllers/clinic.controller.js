import { prisma } from '../db.js';
import { notFound } from '../utils/httpError.js';

export async function getClinic(req, res) {
  const [info, hours] = await prisma.$transaction([
    prisma.clinicInfo.findUnique({ where: { id: 1 } }),
    prisma.clinicHours.findMany({ orderBy: { position: 'asc' } }),
  ]);
  if (!info) throw notFound('Інформацію про клініку не заповнено');

  const { address, phone, about, hoursShort } = info;
  res.json({ address, phone, about, hoursShort, hours: hours.map(({ days, time }) => ({ days, time })) });
}
