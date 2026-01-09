import { describe, it, expect } from 'vitest';
import { prisma } from '../setup/testSetup';

describe('Database Schema (TS.3.3)', () => {
  it('should connect to the database', async () => {
    const result = await prisma.$queryRaw`SELECT 1 as test`;
    expect(result[0].test).toBe(1);
  });

  it('should have published_images table', async () => {
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'published_images'
    `;
    expect(tables.length).toBe(1);
    expect(tables[0].table_name).toBe('published_images');
  });

  it('should create and retrieve a published image', async () => {
    const data = {
      imageUrl: 'https://example.com/image.jpg',
      prompt: 'A beautiful test image',
      hearts: 5,
    };

    const created = await prisma.publishedImage.create({ data });
    expect(created.id).toBeDefined();
    expect(created.prompt).toBe(data.prompt);

    const retrieved = await prisma.publishedImage.findUnique({
      where: { id: created.id },
    });
    expect(retrieved.imageUrl).toBe(data.imageUrl);
  });

  it('should support atomic updates to hearts', async () => {
    const created = await prisma.publishedImage.create({
      data: {
        imageUrl: 'https://example.com/image.jpg',
        prompt: 'Atomic test',
        hearts: 10,
      },
    });

    const updated = await prisma.publishedImage.update({
      where: { id: created.id },
      data: {
        hearts: { increment: 1 },
      },
    });

    expect(updated.hearts).toBe(11);
  });
});
