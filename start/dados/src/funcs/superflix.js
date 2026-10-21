/**
 * SuperFlix API Integration Module
 * Fornece integração com catálogo de Filmes, Séries e Animes com links e players SuperFlix.
 */

import axios from 'axios';

const TMDB_API_KEYS = [
  '2dca580c2a14b55200e784d157207b4d',
  '3fd7be69e504a6438d2ef3535d5325e3',
  'f5139a0665ed809a7852c0032aaae90c'
];

let currentKeyIndex = 0;

function getApiKey() {
  return TMDB_API_KEYS[currentKeyIndex % TMDB_API_KEYS.length];
}

function rotateApiKey() {
  currentKeyIndex++;
}

const SUPERFLIX_BASE_URL = 'https://superflixapi.pro';
const SUPERFLIX_ALT_URL = 'https://superflixapi.top';

/**
 * Faz requisições à API do TMDB com rotação automática de chave em caso de erro
 */
async function tmdbFetch(endpoint, params = {}) {
  let attempts = 0;
  while (attempts < TMDB_API_KEYS.length) {
    const key = getApiKey();
    try {
      const response = await axios.get(`https://api.themoviedb.org/3${endpoint}`, {
        params: {
          api_key: key,
          language: 'pt-BR',
          include_adult: false,
          ...params
        },
        timeout: 8000
      });
      return response.data;
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 429) {
        rotateApiKey();
        attempts++;
      } else {
        throw err;
      }
    }
  }
  throw new Error('Todas as chaves de API do TMDB estão indisponíveis no momento.');
}

/**
 * Busca filme na SuperFlix / TMDB
 */
export async function searchMovie(query) {
  if (!query) return null;
  const data = await tmdbFetch('/search/movie', { query });
  if (!data?.results?.length) return null;

  const item = data.results[0];
  const poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null;
  const backdrop = item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : null;
  const year = item.release_date ? item.release_date.split('-')[0] : 'N/A';

  return {
    type: 'filme',
    id: item.id,
    title: item.title || item.original_title,
    originalTitle: item.original_title,
    overview: item.overview || 'Sinopse não disponível.',
    rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
    releaseDate: item.release_date || 'Desconhecida',
    year,
    poster,
    backdrop,
    superflixUrl: `${SUPERFLIX_BASE_URL}/filme/${item.id}`,
    superflixAltUrl: `${SUPERFLIX_ALT_URL}/filme/${item.id}`,
    allResults: data.results.slice(0, 5)
  };
}

/**
 * Busca série na SuperFlix / TMDB
 */
export async function searchSeries(query) {
  if (!query) return null;
  const data = await tmdbFetch('/search/tv', { query });
  if (!data?.results?.length) return null;

  const item = data.results[0];
  const poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null;
  const backdrop = item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : null;
  const year = item.first_air_date ? item.first_air_date.split('-')[0] : 'N/A';

  let seasonsCount = 1;
  let episodesCount = 'N/A';
  try {
    const details = await tmdbFetch(`/tv/${item.id}`);
    if (details) {
      seasonsCount = details.number_of_seasons || 1;
      episodesCount = details.number_of_episodes || 'N/A';
    }
  } catch (e) {}

  return {
    type: 'serie',
    id: item.id,
    name: item.name || item.original_name,
    originalName: item.original_name,
    overview: item.overview || 'Sinopse não disponível.',
    rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
    firstAirDate: item.first_air_date || 'Desconhecida',
    year,
    seasonsCount,
    episodesCount,
    poster,
    backdrop,
    superflixUrl: `${SUPERFLIX_BASE_URL}/serie/${item.id}`,
    superflixAltUrl: `${SUPERFLIX_ALT_URL}/serie/${item.id}`,
    defaultEpisodeUrl: `${SUPERFLIX_BASE_URL}/serie/${item.id}/1/1`,
    allResults: data.results.slice(0, 5)
  };
}

/**
 * Busca Animes / Séries Animadas na SuperFlix
 */
export async function searchAnime(query) {
  if (!query) return null;
  // Busca na categoria de TV com filtro ou query
  const data = await tmdbFetch('/search/tv', { query });
  if (!data?.results?.length) return null;

  // Tenta encontrar item com gênero de Animação (genre_id 16) ou pega o primeiro
  const item = data.results.find(i => i.genre_ids?.includes(16)) || data.results[0];
  const poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null;
  const year = item.first_air_date ? item.first_air_date.split('-')[0] : 'N/A';

  return {
    type: 'anime',
    id: item.id,
    name: item.name || item.original_name,
    overview: item.overview || 'Sinopse não disponível.',
    rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
    year,
    poster,
    superflixUrl: `${SUPERFLIX_BASE_URL}/serie/${item.id}`,
    defaultEpisodeUrl: `${SUPERFLIX_BASE_URL}/serie/${item.id}/1/1`
  };
}

/**
 * Retorna Player de Episódio Específico de Série
 */
export function getEpisodePlayer(tmdbId, season = 1, episode = 1) {
  const s = parseInt(season, 10) || 1;
  const ep = parseInt(episode, 10) || 1;
  return {
    tmdbId,
    season: s,
    episode: ep,
    superflixUrl: `${SUPERFLIX_BASE_URL}/serie/${tmdbId}/${s}/${ep}`,
    superflixAltUrl: `${SUPERFLIX_ALT_URL}/serie/${tmdbId}/${s}/${ep}`
  };
}

/**
 * Retorna Principais Lançamentos / Tendências da Semana
 */
export async function getTrending() {
  const data = await tmdbFetch('/trending/all/week');
  if (!data?.results?.length) return [];

  return data.results.slice(0, 8).map(item => {
    const isMovie = item.media_type === 'movie' || !!item.title;
    const title = item.title || item.name || item.original_name;
    const year = (item.release_date || item.first_air_date || '').split('-')[0] || 'N/A';
    const poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null;
    return {
      id: item.id,
      mediaType: isMovie ? 'filme' : 'serie',
      title,
      year,
      rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
      poster,
      superflixUrl: isMovie ? `${SUPERFLIX_BASE_URL}/filme/${item.id}` : `${SUPERFLIX_BASE_URL}/serie/${item.id}`
    };
  });
}

/**
 * Busca Geral (Filmes + Séries)
 */
export async function searchMulti(query) {
  if (!query) return [];
  const data = await tmdbFetch('/search/multi', { query });
  if (!data?.results?.length) return [];

  return data.results
    .filter(i => i.media_type === 'movie' || i.media_type === 'tv')
    .slice(0, 6)
    .map(item => {
      const isMovie = item.media_type === 'movie';
      return {
        id: item.id,
        mediaType: isMovie ? 'filme' : 'serie',
        title: item.title || item.name || item.original_name,
        year: (item.release_date || item.first_air_date || '').split('-')[0] || 'N/A',
        rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
        overview: item.overview || 'Sem sinopse',
        poster: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null,
        superflixUrl: isMovie ? `${SUPERFLIX_BASE_URL}/filme/${item.id}` : `${SUPERFLIX_BASE_URL}/serie/${item.id}`
      };
    });
}

/**
 * Retorna os Títulos Mais Bem Avaliados (Top Rated)
 */
export async function getTopRated() {
  const data = await tmdbFetch('/movie/top_rated');
  if (!data?.results?.length) return [];

  return data.results.slice(0, 8).map(item => {
    const title = item.title || item.original_title;
    const year = (item.release_date || '').split('-')[0] || 'N/A';
    const poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null;
    return {
      id: item.id,
      mediaType: 'filme',
      title,
      year,
      rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
      overview: item.overview || 'Sem sinopse',
      poster,
      superflixUrl: `${SUPERFLIX_BASE_URL}/filme/${item.id}`
    };
  });
}

/**
 * Retorna uma Recomendação Aleatória do Catálogo
 */
export async function getRandomRecommendation() {
  const trending = await getTrending();
  if (!trending || !trending.length) return null;
  const randomIndex = Math.floor(Math.random() * trending.length);
  return trending[randomIndex];
}

