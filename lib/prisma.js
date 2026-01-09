import { neonConfig } from '@neondatabase/serverless';
import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '@prisma/client';
import ws from 'ws';

neonConfig.webSocketConstructor = ws;

const globalForPrisma = globalThis;

const buildPrismaClient = (databaseUrl = process.env.DATABASE_URL) => {
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is required to initialize Prisma');
  }

  const adapter = new PrismaNeon({ connectionString: databaseUrl });
  return new PrismaClient({ adapter });
};

const isProduction = process.env.NODE_ENV === 'production';

const prisma = isProduction
  ? buildPrismaClient()
  : globalForPrisma.__prisma__ ?? (globalForPrisma.__prisma__ = buildPrismaClient());

export const createPrismaClient = (databaseUrl) => buildPrismaClient(databaseUrl);
export default prisma;
