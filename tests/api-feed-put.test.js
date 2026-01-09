import { describe, it, expect } from 'vitest';
import { PUT } from '../app/api/feed/route';
import { prisma } from '../setup/testSetup';

describe('Feed PUT API Endpoint (TS.3.4)', () => {
  it('should return 400 for invalid input', async () => {
    const req = new Request('http://localhost/api/feed', {
      method: 'PUT',
      body: JSON.stringify({ id: 1 }), // missing hearts
    });
    const response = await PUT(req);
    expect(response.status).toBe(400);
  });

  it('should return 404 for non-existent image', async () => {
    const req = new Request('http://localhost/api/feed', {
      method: 'PUT',
      body: JSON.stringify({ id: 9999, hearts: 5 }),
    });
    const response = await PUT(req);
    expect(response.status).toBe(404);
  });

  it('should update hearts for an image', async () => {
    const image = await prisma.publishedImage.create({
      data: { imageUrl: 'test.png', prompt: 'test', hearts: 0 },
    });

    const req = new Request('http://localhost/api/feed', {
      method: 'PUT',
      body: JSON.stringify({ id: image.id, hearts: 10 }),
    });
    const response = await PUT(req);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data.hearts).toBe(10);

    const updated = await prisma.publishedImage.findUnique({ where: { id: image.id } });
    expect(updated.hearts).toBe(10);
  });
});
