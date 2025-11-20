'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { getPersonDetails } from '@/lib/tmdbApi';

interface PersonDetails {
  id: number;
  name: string;
  biography: string;
  profile_path: string;
  birthday: string;
  deathday: string;
  place_of_birth: string;
  known_for_department: string;
  popularity: number;
  credits: {
    cast: any[];
  };
}

export default function CastDetailPage() {
  const params = useParams();
  const castId = params?.id as string;
  const [person, setPerson] = useState<PersonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPerson = async () => {
      if (!castId) {
        setError('No cast ID provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await getPersonDetails(parseInt(castId as string));
        setPerson(data);
      } catch (error: any) {
        console.error('Error fetching cast details:', error);
        setError('Failed to load cast details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchPerson();
  }, [castId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-white text-2xl">Loading cast details...</div>
        </div>
      </div>
    );
  }

  if (error || !person) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <div className="text-white text-2xl mb-4">Unable to Load Cast</div>
          <div className="text-gray-400 mb-6">{error || 'Cast not found'}</div>
          <a href="/cast" className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition">
            ← Back to Cast
          </a>
        </div>
      </div>
    );
  }

  const imageUrl = process.env.NEXT_PUBLIC_TMDB_IMAGE_URL;
  const age = person.birthday
    ? Math.floor(
        (new Date().getTime() - new Date(person.birthday).getTime()) /
          (1000 * 60 * 60 * 24 * 365)
      )
    : null;

  const filmography = person.credits?.cast || [];
  const topFilms = filmography.slice(0, 12);

  return (
    <main className="bg-black min-h-screen">
      {/* Profile Header Background */}
      <div className="relative h-96 bg-linear-to-b from-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-radial from-red-600 to-transparent"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-64 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Profile Image & Info Card */}
          <div className="md:col-span-1">
            <div className="sticky top-8">
              {/* Profile Image */}
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-red-600/30 mb-6">
                {person.profile_path ? (
                  <Image
                    src={`${imageUrl}/w500${person.profile_path}`}
                    alt={person.name}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-gray-500 text-4xl">👤</div>
                  </div>
                )}
              </div>

              {/* Info Card */}
              <div className="bg-linear-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 space-y-4">
                <div className="text-center">
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">
                    Known For
                  </p>
                  <p className="text-white font-semibold text-lg">
                    {person.known_for_department || 'Acting'}
                  </p>
                </div>

                <div className="h-px bg-linear-to-r from-transparent via-red-600 to-transparent"></div>

                {person.birthday && (
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                      Date of Birth
                    </p>
                    <p className="text-white font-semibold">
                      {new Date(person.birthday).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    {age && <p className="text-gray-400 text-sm">Age: {age}</p>}
                  </div>
                )}

                {person.place_of_birth && (
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                      Place of Birth
                    </p>
                    <p className="text-white font-semibold">{person.place_of_birth}</p>
                  </div>
                )}

                {person.deathday && (
                  <div className="p-3 bg-red-600/10 border border-red-600/30 rounded-lg">
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                      Passed Away
                    </p>
                    <p className="text-white font-semibold">
                      {new Date(person.deathday).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                )}

                <div className="pt-4">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400">★</span>
                    <span className="text-white font-semibold">
                      {person.popularity.toFixed(1)}
                    </span>
                    <span className="text-gray-400 text-sm">popularity</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Biography & Details */}
          <div className="md:col-span-3">
            <div className="space-y-8">
              {/* Name & Title */}
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">
                  {person.name}
                </h1>
                <p className="text-xl text-red-500 font-semibold">
                  {person.known_for_department || 'Actor'}
                </p>
              </div>

              {/* Biography */}
              {person.biography && (
                <div className="bg-linear-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/30">
                  <h2 className="text-2xl font-bold text-white mb-4">Biography</h2>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {person.biography}
                  </p>
                </div>
              )}

              {/* Quick Facts */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {person.birthday && (
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">
                      Born
                    </p>
                    <p className="text-white font-semibold">
                      {new Date(person.birthday).getFullYear()}
                    </p>
                  </div>
                )}

                {person.place_of_birth && (
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">
                      Birthplace
                    </p>
                    <p className="text-white font-semibold text-sm">
                      {person.place_of_birth.split(',')[0]}
                    </p>
                  </div>
                )}

                <div className="bg-linear-to-br from-red-600/20 to-red-600/5 rounded-xl p-4 border border-red-600/30">
                  <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">
                    Department
                  </p>
                  <p className="text-white font-semibold">
                    {person.known_for_department || 'Acting'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filmography */}
        {topFilms.length > 0 && (
          <div className="mt-20">
            <div className="mb-10">
              <h2 className="text-4xl font-bold text-white mb-2">Filmography</h2>
              <div className="w-20 h-1 bg-linear-to-r from-red-600 to-transparent rounded-full"></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {topFilms.map((film) => (
                <div key={film.id} className="group">
                  <div className="relative h-80 rounded-lg overflow-hidden mb-3 shadow-lg hover:shadow-2xl transition-shadow duration-300">
                    {film.poster_path ? (
                      <Image
                        src={`${imageUrl}/w500${film.poster_path}`}
                        alt={film.title || film.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                        <span className="text-gray-500 text-2xl">🎬</span>
                      </div>
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center">
                      <div className="text-white text-center px-2">
                        {film.character && (
                          <p className="text-sm text-yellow-400 mb-2">
                            as <span className="font-semibold">{film.character}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Rating Badge */}
                    {film.vote_average > 0 && (
                      <div className="absolute top-2 right-2 bg-black/80 px-2.5 py-1 rounded-full text-yellow-400 font-bold text-xs flex items-center gap-1">
                        <span>★</span>
                        <span>{film.vote_average.toFixed(1)}</span>
                      </div>
                    )}
                  </div>

                  <div className="px-1">
                    <p className="text-white font-semibold text-sm line-clamp-2 mb-1">
                      {film.title || film.name}
                    </p>
                    {film.character && (
                      <p className="text-gray-400 text-xs line-clamp-1">
                        {film.character}
                      </p>
                    )}
                    {film.release_date && (
                      <p className="text-gray-500 text-xs">
                        {new Date(film.release_date).getFullYear()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
