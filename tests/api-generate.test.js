import { describe, it, expect } from 'vitest';
import { POST, GET } from '../app/api/generate/route';

describe('Generate API Endpoint (TS.3.4)', () => {
  it('should return 405 for GET requests', async () => {
    const response = await GET();
    expect(response.status).toBe(405);
  });

  it('should return 400 if prompt is missing', async () => {
    const req = new Request('http://localhost/api/generate', {
      method: 'POST',
      body: JSON.stringify({}),
    });
    const response = await POST(req);
    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error).toBe('Prompt is required');
  });

  it('should return 200 and image URL on success', async () => {
    const prompt = 'A cute cat';
    const req = new Request('http://localhost/api/generate', {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    });
    const response = await POST(req);
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.imageUrl).toContain('pollinations.ai');
    expect(data.imageUrl).toContain(encodeURIComponent(prompt));
    expect(data.prompt).toBe(prompt);
  });
});
