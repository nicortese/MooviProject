import { DEFAULT_LANGUAGE } from '../locales/index.js';
import { moviesContentByLang } from './movies/index.js';

export function localizeMovie(movie, language = DEFAULT_LANGUAGE) {
  if (!movie) return movie;

  const langPack = moviesContentByLang[language] ?? moviesContentByLang[DEFAULT_LANGUAGE];
  const fields = langPack[movie.id] ?? moviesContentByLang[DEFAULT_LANGUAGE][movie.id];

  if (!fields) return movie;

  return {
    ...movie,
    title: fields.title ?? movie.title,
    genre: fields.genre ?? movie.genre,
    synopsis: fields.synopsis ?? movie.synopsis,
    badge: fields.badge ?? movie.badge,
  };
}

export function localizeMovies(list, language = DEFAULT_LANGUAGE) {
  return list.map((movie) => localizeMovie(movie, language));
}
