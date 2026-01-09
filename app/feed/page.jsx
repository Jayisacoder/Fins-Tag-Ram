'use client';

import { useState, useEffect } from 'react';

export default function FeedPage() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);

  const fetchFeed = async (pageNum) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Call /api/feed endpoint with pagination
      const response = await fetch(`/api/feed?page=${pageNum}&limit=10`);
      if (!response.ok) {
        throw new Error('Failed to fetch feed');
      }
      
      const data = await response.json();
      
      if (pageNum === 1) {
        setImages(data.images);
      } else {
        setImages(prev => [...prev, ...data.images]);
      }
      
      setTotalPages(data.totalPages);
      
    } catch (err) {
      setError('Failed to load feed. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async (itemId) => {
    const item = images.find(img => img.id === itemId);
    if (!item) return;

    const newHearts = item.hearts + 1;

    // Optimistic update
    setImages(prevImages =>
      prevImages.map(img =>
        img.id === itemId ? { ...img, hearts: newHearts } : img
      )
    );

    try {
      // Call /api/feed PUT endpoint to update hearts
      const response = await fetch('/api/feed', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: itemId,
          hearts: newHearts,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update likes');
      }
    } catch (err) {
      console.error('Failed to like image:', err);
      // Rollback on error
      setImages(prevImages =>
        prevImages.map(img =>
          img.id === itemId ? { ...img, hearts: item.hearts } : img
        )
      );
    }
  };

  const handleLoadMore = () => {
    if (page < totalPages) {
      const nextPage = page + 1;
      setPage(nextPage);
      // In real implementation, you would append to existing images
      fetchFeed(nextPage);
    }
  };

  useEffect(() => {
    fetchFeed(1);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Community Feed
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Discover amazing AI-generated images from our community
          </p>
        </div>

        {/* Loading State */}
        {isLoading && images.length === 0 && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={image.imageUrl}
                  alt={image.prompt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Prompt */}
                <p className="text-gray-800 mb-3 line-clamp-2">
                  "{image.prompt}"
                </p>

                {/* Stats and Actions */}
                <div className="flex items-center justify-between">
                  {/* Hearts */}
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleLike(image.id)}
                      className="p-1 hover:bg-red-50 rounded-full transition-colors duration-200"
                      aria-label="Like this image"
                    >
                      <svg
                        className="w-6 h-6 text-red-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                    <span className="text-gray-700 font-medium">
                      {image.hearts} hearts
                    </span>
                  </div>

                  {/* Date */}
                  <span className="text-sm text-gray-500">
                    {formatDate(image.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {!isLoading && images.length === 0 && !error && (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No images yet</h3>
            <p className="mt-1 text-sm text-gray-500">
              Be the first to generate and publish an image!
            </p>
            <div className="mt-6">
              <a
                href="/"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700"
              >
                Generate an Image
              </a>
            </div>
          </div>
        )}

        {/* Load More Button */}
        {!isLoading && page < totalPages && (
          <div className="text-center mt-12">
            <button
              onClick={handleLoadMore}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700"
            >
              Load More Images
            </button>
          </div>
        )}

        {/* Pagination Info */}
        {images.length > 0 && (
          <div className="mt-8 text-center text-gray-600">
            <p>
              Showing page {page} of {totalPages} • {images.length} images
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
