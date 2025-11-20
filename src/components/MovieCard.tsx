'use client';

import Image from 'next/image';
import Link from 'next/link';

interface MovieCardProps {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string;
  backdrop_path?: string;
  vote_average: number;
  type: 'movie' | 'series' | 'cast';
  profile_path?: string;
}

export default function MovieCard({
  id,
  title,
  name,
  poster_path,
  backdrop_path,
  profile_path,
  vote_average,
  type,
}: MovieCardProps) {
  const imageUrl = process.env.NEXT_PUBLIC_TMDB_IMAGE_URL;
  const href =
    type === 'movie'
      ? `/movie/${id}`
      : type === 'series'
        ? `/series/${id}`
        : `/cast/${id}`;

  const displayImage =
    type === 'cast'
      ? profile_path
      : poster_path || backdrop_path;

  return (
    <Link href={href}>
      <div className="group relative h-full overflow-hidden rounded-lg cursor-pointer transform hover:scale-105 transition-transform duration-300">
        {/* Image */}
        <div className="relative w-full h-80 bg-gray-800">
          {displayImage ? (
            <Image
              src={`${imageUrl}/w500${displayImage}`}
              alt={title || name || 'Movie'}
              fill
              className="object-cover group-hover:brightness-75 transition-all duration-300"
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                img.src = 'https://via.placeholder.com/500x750?text=No+Image';
              }}
            />
          ) : (
            <div className="w-full h-full bg-gray-700 flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center">
            {type === 'cast' ? (
              <>
                <svg className="w-16 h-16 text-white mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-white font-semibold">View Profile</span>
              </>
            ) : (
              <>
                <svg
                  className="w-16 h-16 text-white mb-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
                <span className="text-white font-semibold">Watch Now</span>
              </>
            )}
          </div>

          {/* Rating Badge */}
          {type !== 'cast' && (
            <div className="absolute top-2 right-2 bg-black/80 px-3 py-1 rounded-full text-yellow-400 font-bold flex items-center gap-1">
              <span>★</span>
              <span className="text-sm">{vote_average.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Title */}
        <div className="p-3 bg-gray-900">
          <p className="text-white font-semibold text-sm line-clamp-2 group-hover:text-red-500 transition">
            {title || name}
          </p>
        </div>
      </div>
    </Link>
  );
}
