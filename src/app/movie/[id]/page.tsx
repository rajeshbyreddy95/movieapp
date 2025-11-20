'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { getMovieDetails } from '@/lib/tmdbApi';
import { Movie } from '@/types';

export default function MoviePage() {
  const params = useParams();
  const movieId = params?.id as string;
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTrailer, setSelectedTrailer] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!movieId) {
        setError('No movie ID provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await getMovieDetails(parseInt(movieId as string));
        setMovie(data);
        
        // Set first trailer as default
        if (data.videos?.results?.length > 0) {
          const trailer = data.videos.results.find((v: any) => v.type === 'Trailer');
          if (trailer) {
            setSelectedTrailer(trailer.key);
          } else {
            setSelectedTrailer(data.videos.results[0].key);
          }
        }
      } catch (error: any) {
        console.error('Error fetching movie:', error);
        setError('Failed to load movie details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [movieId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-white text-2xl">Loading movie details...</div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <div className="text-white text-2xl mb-4">Unable to Load Movie</div>
          <div className="text-gray-400 mb-6">{error || 'Movie not found'}</div>
          <a href="/movies" className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition">
            ← Back to Movies
          </a>
        </div>
      </div>
    );
  }

  const imageUrl = process.env.NEXT_PUBLIC_TMDB_IMAGE_URL;

  return (
    <main className="bg-black min-h-screen">
      {/* Hero Background */}
      <div className="relative h-screen overflow-hidden">
        {movie.backdrop_path && (
          <>
            <Image
              src={`${imageUrl}/w1280${movie.backdrop_path}`}
              alt={movie.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent"></div>
          </>
        )}

        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-4 md:px-8 pb-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Poster */}
              <div className="md:col-span-1">
                {movie.poster_path && (
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-red-600/30 hover:border-red-600 transition-colors">
                    <Image
                      src={`${imageUrl}/w500${movie.poster_path}`}
                      alt={movie.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="md:col-span-3 text-white">
                <h1 className="text-5xl md:text-6xl font-bold mb-3">{movie.title}</h1>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-4 mb-6 items-center">
                  <div className="flex items-center gap-3 bg-red-600/20 px-4 py-2 rounded-full border border-red-600/50">
                    <span className="text-yellow-400 text-2xl">★</span>
                    <div>
                      <span className="font-bold text-lg">{movie.vote_average.toFixed(1)}</span>
                      <span className="text-gray-400 ml-2 text-sm">/ 10</span>
                    </div>
                  </div>

                  {movie.release_date && (
                    <div className="px-4 py-2 bg-gray-800/50 rounded-full">
                      {new Date(movie.release_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  )}

                  {movie.runtime && (
                    <div className="px-4 py-2 bg-gray-800/50 rounded-full">
                      ⏱️ {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                    </div>
                  )}
                </div>

                {/* Genres */}
                {movie.genres && movie.genres.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {movie.genres.slice(0, 5).map((genre) => (
                      <span
                        key={genre.id}
                        className="px-4 py-2 bg-red-600/20 border border-red-600/50 rounded-full text-sm font-medium hover:bg-red-600/40 transition"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Overview */}
                {movie.overview && (
                  <p className="text-lg text-gray-200 leading-relaxed max-w-2xl mb-8">
                    {movie.overview}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        {/* Financial Info */}
        {(movie.budget || movie.revenue) && (
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white mb-8">Box Office</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {movie.budget && movie.budget > 0 && (
                <div className="bg-linear-to-br from-blue-600/20 to-blue-600/5 rounded-2xl p-8 border border-blue-600/30 hover:border-blue-600 transition">
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">
                    Budget
                  </p>
                  <p className="text-4xl font-bold text-white">
                    ${(movie.budget / 1000000).toFixed(1)}M
                  </p>
                  <p className="text-gray-500 text-sm mt-2">Production Cost</p>
                </div>
              )}

              {movie.revenue && movie.revenue > 0 && (
                <div className="bg-linear-to-br from-green-600/20 to-green-600/5 rounded-2xl p-8 border border-green-600/30 hover:border-green-600 transition">
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">
                    Revenue
                  </p>
                  <p className="text-4xl font-bold text-white">
                    ${(movie.revenue / 1000000).toFixed(1)}M
                  </p>
                  <p className="text-gray-500 text-sm mt-2">Worldwide Gross</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Trailer */}
        {selectedTrailer && (
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white mb-8">Official Trailer</h2>
            <div className="relative w-full h-96 md:h-screen rounded-2xl overflow-hidden shadow-2xl border border-gray-700/50">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${selectedTrailer}?autoplay=1`}
                title="Movie Trailer"
                frameBorder="0"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          </div>
        )}

        {/* Cast */}
        {movie.credits?.cast && movie.credits.cast.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">Cast</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {movie.credits.cast.slice(0, 12).map((actor) => (
                <a
                  key={actor.id}
                  href={`/cast/${actor.id}`}
                  className="group cursor-pointer"
                >
                  <div className="relative h-80 rounded-xl overflow-hidden mb-4 shadow-lg hover:shadow-2xl transition-shadow">
                    {actor.profile_path ? (
                      <Image
                        src={`${imageUrl}/w500${actor.profile_path}`}
                        alt={actor.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                        <span className="text-gray-500 text-4xl">👤</span>
                      </div>
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center">
                        <svg className="w-12 h-12 text-white mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-white font-semibold">View Profile</p>
                      </div>
                    </div>
                  </div>

                  <div className="px-1">
                    <p className="text-white font-bold text-sm line-clamp-2 group-hover:text-red-500 transition">
                      {actor.name}
                    </p>
                    <p className="text-gray-400 text-xs line-clamp-2">
                      {actor.character}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
