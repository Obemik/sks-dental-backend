import { badRequest } from './httpError.js';

const MAX_LIMIT = 50;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseIntParam(value, name, { min, max, fallback }) {
  if (value === undefined) return fallback;
  if (!/^\d+$/.test(value)) throw badRequest(`Параметр ${name} має бути цілим числом`);
  const number = Number(value);
  if (number < min || number > max) {
    throw badRequest(`Параметр ${name} має бути від ${min} до ${max}`);
  }
  return number;
}

// ?limit=&page= → { take, skip, limit, page } для Prisma
export function parsePagination(query) {
  const limit = parseIntParam(query.limit, 'limit', { min: 1, max: MAX_LIMIT, fallback: 20 });
  const page = parseIntParam(query.page, 'page', { min: 1, max: 10_000, fallback: 1 });
  return { limit, page, take: limit, skip: (page - 1) * limit };
}

// ?popular=true → true; відсутній → undefined (фільтр не застосовується)
export function parseFlag(value, name) {
  if (value === undefined) return undefined;
  if (value === 'true') return true;
  if (value === 'false') return false;
  throw badRequest(`Параметр ${name} має бути true або false`);
}

// Express віддає повторений параметр (?a=1&a=2) масивом, тому перевіряємо і тип
export function isSlug(value) {
  return typeof value === 'string' && SLUG_RE.test(value);
}

export function parseSlug(value, name) {
  if (value === undefined) return undefined;
  if (!isSlug(value)) throw badRequest(`Некоректний параметр ${name}`);
  return value;
}
