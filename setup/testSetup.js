import { beforeAll, beforeEach, afterAll } from 'vitest';
import dotenv from 'dotenv';
import { createPrismaClient } from '@/lib/prisma';

dotenv.config();

const connectionString = process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('TEST_DATABASE_URL or DATABASE_URL must be set for tests');
}

const prisma = createPrismaClient(connectionString);

const ensureSchema = async () => {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "published_images" (
      id SERIAL PRIMARY KEY,
      image_url TEXT NOT NULL,
      prompt TEXT NOT NULL,
      hearts INTEGER NOT NULL DEFAULT 0 CHECK (hearts >= 0),
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

const clearData = async () => {
  try {
    await prisma.$executeRawUnsafe('TRUNCATE TABLE "published_images" RESTART IDENTITY CASCADE;');
  } catch (error) {
    if (error.code !== '42P01') {
      throw error;
    }
  }
};

beforeAll(async () => {
  await ensureSchema();
});

beforeEach(async () => {
  await clearData();
});

afterAll(async () => {
  await prisma.$disconnect();
});

export { prisma };
