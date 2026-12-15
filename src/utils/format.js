export const toNumber = (decimal) => (decimal == null ? null : Number(decimal));

const toHHMM = (date) => date.toISOString().slice(11, 16);

export const roundRating = (avg) => (avg == null ? null : Math.round(avg * 10) / 10);

export const category = ({ id, name, slug }) => ({ id, name, slug });

export function serviceListItem(service) {
  const prices = service.procedures.map((link) => toNumber(link.procedure.price));
  return {
    id: service.id,
    slug: service.slug,
    title: service.title,
    shortDescription: service.shortDescription,
    imageUrl: service.imageUrl,
    navTitle: service.navTitle ?? service.title,
    menuTitle: service.menuTitle ?? service.title,
    footerTitle: service.footerTitle ?? service.title,
    isPopular: service.isPopular,
    category: category(service.category),
    priceFrom: prices.length ? Math.min(...prices) : null,
  };
}

export function procedure(p) {
  return {
    id: p.id,
    title: p.title,
    price: toNumber(p.price),
    priceFrom: p.priceFrom,
    durationMin: p.durationMin,
    durationMax: p.durationMax,
    militaryDiscountPercent: p.militaryDiscountPercent,
  };
}

export const doctorShort = ({ id, slug, fullName, position, photoUrl }) => ({
  id,
  slug,
  fullName,
  position,
  photoUrl,
});

export const serviceDoctor = (doctor) => ({
  ...doctorShort(doctor),
  experienceYears: new Date().getFullYear() - doctor.practiceStartYear,
});

export function doctorListItem(doctor) {
  return {
    ...serviceDoctor(doctor),
    specializations: doctor.specializations.map((link) => category(link.specialization)),
  };
}

export const scheduleItem = (s) => ({
  weekday: s.weekday,
  start: toHHMM(s.startTime),
  end: toHHMM(s.endTime),
});

export function review(r) {
  return {
    id: r.id,
    authorName: r.authorName,
    city: r.city,
    title: r.title,
    rating: r.rating,
    text: r.text,
    createdAt: r.createdAt,
    doctor: r.doctor ? { id: r.doctor.id, slug: r.doctor.slug, fullName: r.doctor.fullName } : null,
  };
}
