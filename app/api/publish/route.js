import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const body = await request.json();
    const { imageUrl, prompt } = body;

    // Validation
    if (!imageUrl || !prompt) {
      return NextResponse.json(
        { error: 'Image URL and prompt are required' },
        { status: 400 }
      );
    }

    // Create record in database
    const publishedImage = await prisma.publishedImage.create({
      data: {
        imageUrl,
        prompt,
        hearts: 0,
      },
    });
    
    return NextResponse.json(
      publishedImage,
      { status: 201 }
    );
  } catch (error) {
    console.error('Publish error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}
