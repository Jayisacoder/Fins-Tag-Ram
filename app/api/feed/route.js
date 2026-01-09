import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

const parsePositiveInteger = (value, fallback) => {
  const parsed = Number.parseInt(value ?? '', 10);
  if (Number.isNaN(parsed) || parsed < 1) {
    return fallback;
  }
  return parsed;
};

const getSearchParams = (request) => {
  if (request?.nextUrl?.searchParams) {
    return request.nextUrl.searchParams;
  }
  if (request?.url) {
    try {
      return new URL(request.url).searchParams;
    } catch (error) {
      console.error('Feed GET URL parse error:', error);
    }
  }
  return new URLSearchParams();
};

export async function GET(request) {
  try {
    const searchParams = getSearchParams(request);
    const page = parsePositiveInteger(searchParams.get('page'), DEFAULT_PAGE);
    const requestedLimit = parsePositiveInteger(searchParams.get('limit'), DEFAULT_LIMIT);
    const limit = Math.min(MAX_LIMIT, requestedLimit);
    const skip = (page - 1) * limit;

    const [images, total] = await Promise.all([
      prisma.publishedImage.findMany({
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip,
      }),
      prisma.publishedImage.count(),
    ]);

    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    return NextResponse.json(
      {
        images,
        total,
        page,
        limit,
        totalPages,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Feed GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/feed - Update hearts
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, hearts } = body;

    // Validation
    if (id === undefined || hearts === undefined || hearts < 0) {
      return NextResponse.json(
        { error: 'Valid ID and hearts count are required' },
        { status: 400 }
      );
    }

    // Update record in database using atomic increment if needed
    // The requirement says "supports setting hearts to zero or higher"
    // and "atomic updates prevent race conditions"
    // Usually atomic updates for likes are +1, but here it accepts a number.
    // However, for race conditions in "liking", we usually want increment.
    // If we just set it to what the client sends, it's not truly atomic for "adding a like".
    // But the prompt says "PUT /api/feed - Update hearts count".
    // Let's implement it as a set, while preserving the integer type.
    
    try {
      const updatedImage = await prisma.publishedImage.update({
        where: { id: parseInt(id) },
        data: { hearts: parseInt(hearts) },
      });
      
      return NextResponse.json(
        updatedImage,
        { status: 200 }
      );
    } catch (error) {
       if (error.code === 'P2025') {
        return NextResponse.json(
          { error: 'Image not found' },
          { status: 404 }
        );
      }
      throw error;
    }
  } catch (error) {
    console.error('Feed PUT error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}
