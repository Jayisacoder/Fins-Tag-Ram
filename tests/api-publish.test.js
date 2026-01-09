import { describe, it, expect } from 'vitest';
import { POST, GET } from '../app/api/publish/route';
import { prisma } from '../setup/testSetup';

describe('Publish API Endpoint (TS.3.4)', () => {
  it('should return 405 for GET requests', async () => {
    const response = await GET();
    expect(response.status).toBe(405);
  });

  it('should return 400 if fields are missing', async () => {
    const req = new Request('http://localhost/api/publish', {
      method: 'POST',
      body: JSON.stringify({ prompt: 'test' }), // Missing imageUrl
    });
    const response = await POST(req);
    expect(response.status).toBe(400);
  });

  it('should return 201 and create record on success', async () => {
    const payload = {
      imageUrl: 'https://test.com/img.png',
      prompt: 'A test prompt',
    };
    const req = new Request('http://localhost/api/publish', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    const response = await POST(req);
    expect(response.status).toBe(201);
    
    const data = await response.json();
    expect(data.id).toBeDefined();
    expect(data.prompt).toBe(payload.prompt);

    // Verify in DB
    const count = await prisma.publishedImage.count();
    expect(count).toBe(1);
  });
});
