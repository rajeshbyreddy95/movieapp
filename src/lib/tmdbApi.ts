import axios from 'axios';
import { Movie, Series, Cast, Video } from '@/types';

const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

// Movies
export const getPopularMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/popular', { params: { page } });
  return response.data;
};

export const getTopRatedMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/top_rated', { params: { page } });
  return response.data;
};

export const getUpcomingMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/upcoming', { params: { page } });
  return response.data;
};

export const getTrendingMovies = async (timeWindow = 'week') => {
  const response = await tmdbApi.get(`/trending/movie/${timeWindow}`);
  return response.data;
};

export const getMovieDetails = async (movieId: number) => {
  const response = await tmdbApi.get(`/movie/${movieId}`, {
    params: { append_to_response: 'credits,videos' },
  });
  return response.data;
};

export const getMovieCredits = async (movieId: number) => {
  const response = await tmdbApi.get(`/movie/${movieId}/credits`);
  return response.data;
};

export const getMovieVideos = async (movieId: number) => {
  const response = await tmdbApi.get(`/movie/${movieId}/videos`);
  return response.data;
};

export const searchMovies = async (query: string, page = 1) => {
  const response = await tmdbApi.get('/search/movie', {
    params: { query, page },
  });
  return response.data;
};

// TV Series
export const getPopularSeries = async (page = 1) => {
  const response = await tmdbApi.get('/tv/popular', { params: { page } });
  return response.data;
};

export const getTopRatedSeries = async (page = 1) => {
  const response = await tmdbApi.get('/tv/top_rated', { params: { page } });
  return response.data;
};

export const getSeriesDetails = async (seriesId: number) => {
  const response = await tmdbApi.get(`/tv/${seriesId}`, {
    params: { append_to_response: 'credits,videos' },
  });
  return response.data;
};

export const getSeriesCredits = async (seriesId: number) => {
  const response = await tmdbApi.get(`/tv/${seriesId}/credits`);
  return response.data;
};

export const getTrendingSeries = async (timeWindow = 'week') => {
  const response = await tmdbApi.get(`/trending/tv/${timeWindow}`);
  return response.data;
};

export const searchSeries = async (query: string, page = 1) => {
  const response = await tmdbApi.get('/search/tv', {
    params: { query, page },
  });
  return response.data;
};

// Cast
export const getPopularCast = async (page = 1) => {
  const response = await tmdbApi.get('/person/popular', { params: { page } });
  return response.data;
};

export const getPersonDetails = async (personId: number) => {
  const response = await tmdbApi.get(`/person/${personId}`, {
    params: { append_to_response: 'credits' },
  });
  return response.data;
};

export const searchPeople = async (query: string, page = 1) => {
  const response = await tmdbApi.get('/search/person', {
    params: { query, page },
  });
  return response.data;
};

// Genres
export const getMovieGenres = async () => {
  const response = await tmdbApi.get('/genre/movie/list');
  return response.data;
};

export const getTVGenres = async () => {
  const response = await tmdbApi.get('/genre/tv/list');
  return response.data;
};
