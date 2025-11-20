'use client';

import Link from 'next/link';
import MovieCard from './MovieCard';

interface MovieSectionProps {
  title: string;
  items: any[];
  type: 'movie' | 'series' | 'cast';
  viewMoreLink?: string;
  limit?: number;
}

export default function MovieSection({
  title,
  items,
  type,
  viewMoreLink,
  limit = 6,
}: MovieSectionProps) {
  const displayItems = items.slice(0, limit);

  return (
    <section className="py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          {viewMoreLink && (
            <Link
              href={viewMoreLink}
              className="text-red-500 hover:text-red-600 font-semibold transition flex items-center gap-2"
            >
              View More
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>

        {/* Grid */}
        {displayItems.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {displayItems.map((item) => (
              <MovieCard
                key={item.id}
                id={item.id}
                title={item.title}
                name={item.name}
                poster_path={item.poster_path}
                profile_path={item.profile_path}
                backdrop_path={item.backdrop_path}
                vote_average={item.vote_average || 0}
                type={type}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No {type}s available</p>
          </div>
        )}
      </div>
    </section>
  );
}
