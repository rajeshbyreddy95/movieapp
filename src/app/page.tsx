'use client';

import { useState, useEffect } from 'react';
import Carousel from '@/components/Carousel';
import MovieSection from '@/components/MovieSection';
import {
  getTrendingMovies,
  getTopRatedMovies,
  getPopularSeries,
  getPopularCast,
  getUpcomingMovies,
  getPopularMovies,
} from '@/lib/tmdbApi';

export default function Home() {
  const [trending, setTrending] = useState<any[]>([]);
  const [topMovies, setTopMovies] = useState<any[]>([]);
  const [popularMovies, setPopularMovies] = useState<any[]>([]);
  const [popularSeries, setPopularSeries] = useState<any[]>([]);
  const [popularCast, setPopularCast] = useState<any[]>([]);
  const [upcoming, setUpcoming] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [
          trendingData,
          topMoviesData,
          popularMoviesData,
          popularSeriesData,
          popularCastData,
          upcomingData,
        ] = await Promise.all([
          getTrendingMovies(),
          getTopRatedMovies(),
          getPopularMovies(),
          getPopularSeries(),
          getPopularCast(),
          getUpcomingMovies(),
        ]);

        setTrending(trendingData.results || []);
        setTopMovies(topMoviesData.results || []);
        setPopularMovies(popularMoviesData.results || []);
        setPopularSeries(popularSeriesData.results || []);
        setPopularCast(popularCastData.results || []);
        setUpcoming(upcomingData.results || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <main className="bg-black min-h-screen">
      {/* Hero Banner - Trending Movies */}
      {trending.length > 0 && (
        <div className="w-full px-4 md:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <Carousel items={trending.slice(0, 5)} type="movie" variant="banner" />
          </div>
        </div>
      )}

      {/* Section 1 - Top 10 Movies */}
      {topMovies.length > 0 && (
        <MovieSection
          title="Top 10 Movies"
          items={topMovies}
          type="movie"
          viewMoreLink="/movies"
          limit={10}
        />
      )}

      {/* Carousel 2 - Top Rated Spotlight */}
      {topMovies.length > 0 && (
        <div className="w-full px-4 md:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Top Rated</h2>
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-min">
              {topMovies.slice(0, 8).map((movie) => (
                <div key={movie.id} className="shrink-0 w-48 md:w-56">
                  <a href={`/movie/${movie.id}`} className="group block">
                    <div className="relative h-72 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                      <img
                        src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:brightness-75 transition-all"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://via.placeholder.com/500x750?text=No+Image';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="text-center">
                          <svg
                            className="w-12 h-12 text-white mx-auto mb-2"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                          <p className="text-white font-semibold text-sm">Watch</p>
                        </div>
                      </div>
                      <div className="absolute top-2 right-2 bg-yellow-500 px-2 py-1 rounded-full text-black font-bold text-xs flex items-center gap-1">
                        <span>★</span>
                        <span>{movie.vote_average.toFixed(1)}</span>
                      </div>
                    </div>
                    <p className="text-white font-semibold text-sm mt-2 line-clamp-2 group-hover:text-yellow-400 transition">
                      {movie.title}
                    </p>
                  </a>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Section 2 - Popular Series */}
      {popularSeries.length > 0 && (
        <MovieSection
          title="Popular Series"
          items={popularSeries}
          type="series"
          viewMoreLink="/series"
          limit={6}
        />
      )}

      {/* Carousel 3 - Popular Series Spotlight */}
      {popularSeries.length > 0 && (
        <div className="w-full px-4 md:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Trending Series</h2>
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-min">
              {popularSeries.slice(0, 8).map((series) => (
                <div key={series.id} className="shrink-0 w-48 md:w-56">
                  <a href={`/series/${series.id}`} className="group block">
                    <div className="relative h-72 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                      <img
                        src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${series.poster_path}`}
                        alt={series.name}
                        className="w-full h-full object-cover group-hover:brightness-75 transition-all"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://via.placeholder.com/500x750?text=No+Image';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="text-center">
                          <svg
                            className="w-12 h-12 text-white mx-auto mb-2"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                          <p className="text-white font-semibold text-sm">Watch</p>
                        </div>
                      </div>
                      <div className="absolute top-2 right-2 bg-purple-600 px-2 py-1 rounded-full text-white font-bold text-xs flex items-center gap-1">
                        <span>★</span>
                        <span>{series.vote_average.toFixed(1)}</span>
                      </div>
                    </div>
                    <p className="text-white font-semibold text-sm mt-2 line-clamp-2 group-hover:text-purple-400 transition">
                      {series.name}
                    </p>
                  </a>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Section 3 - Popular Movies */}
      {popularMovies.length > 0 && (
        <MovieSection
          title="Popular Now"
          items={popularMovies}
          type="movie"
          viewMoreLink="/movies"
          limit={6}
        />
      )}

      {/* Carousel 4 - Upcoming Movies Banner */}
      {upcoming.length > 0 && (
        <div className="w-full px-4 md:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Coming Soon</h2>
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-min">
              {upcoming.slice(0, 8).map((movie) => (
                <div key={movie.id} className="shrink-0 w-48 md:w-56">
                  <a href={`/movie/${movie.id}`} className="group block">
                    <div className="relative h-72 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                      <img
                        src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:brightness-75 transition-all"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://via.placeholder.com/500x750?text=No+Image';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="text-center">
                          <svg
                            className="w-12 h-12 text-white mx-auto mb-2"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                          <p className="text-white font-semibold text-sm">Learn More</p>
                        </div>
                      </div>
                      {movie.release_date && (
                        <div className="absolute top-2 right-2 bg-red-600 px-2 py-1 rounded-full text-white font-bold text-xs">
                          {new Date(movie.release_date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </div>
                      )}
                    </div>
                    <p className="text-white font-semibold text-sm mt-2 line-clamp-2 group-hover:text-red-500 transition">
                      {movie.title}
                    </p>
                  </a>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Section 4 - Popular Cast */}
      {popularCast.length > 0 && (
        <MovieSection
          title="Popular Cast"
          items={popularCast}
          type="cast"
          viewMoreLink="/cast"
          limit={5}
        />
      )}
    </main>
  );
}
