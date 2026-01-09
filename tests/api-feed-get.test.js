import { describe, it, expect } from 'vitest';
import { GET } from '../app/api/feed/route';
import { prisma } from '../setup/testSetup';

describe('Feed GET API Endpoint (TS.3.4)', () => {
  it('should return empty array if no images', async () => {
    const req = new Request('http://localhost/api/feed');
    const response = await GET(req);
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.images).toEqual([]);
    expect(data.total).toBe(0);
  });

  it('should return images with pagination', async () => {
    // Seed some data
    await prisma.publishedImage.createMany({
      data: Array.from({ length: 15 }, (_, i) => ({
        imageUrl: `https://test.com/${i}.png`,
        prompt: `Prompt ${i}`,
        hearts: i,
      })),
    });

    const req = new Request('http://localhost/api/feed?page=1&limit=10');
    const response = await GET(req);
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.images.length).toBe(10);
    expect(data.total).toBe(15);
    expect(data.totalPages).toBe(2);

    const req2 = new Request('http://localhost/api/feed?page=2&limit=10');
    const response2 = await GET(req2);
    const data2 = await response2.json();
    expect(data2.images.length).toBe(5);
  });

  it('should order by newest first', async () => {
    await prisma.publishedImage.create({
      data: { imageUrl: '1.png', prompt: 'old', createdAt: new Date('2023-01-01') }
    });
    await prisma.publishedImage.create({
      data: { imageUrl: '2.png', prompt: 'new', createdAt: new Date('2023-01-02') }
    });

    const req = new Request('http://localhost/api/feed');
    const response = await GET(req);
    const data = await response.json();
    expect(data.images[0].prompt).toBe('new');
  });
});
