import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('Не задано DATABASE_URL. Додайте його у .env (приклад у .env.example)');
}

export const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});
