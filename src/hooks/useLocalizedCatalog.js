import { useMemo } from 'react';
import { movies, popularNow, getMovieById as getBaseMovieById } from '../data/movies';
import { useI18n } from '../context/I18nContext';
import { localizeMovie, localizeMovies } from '../i18n/content/localizeMovie';

export function useLocalizedCatalog() {
  const { language } = useI18n();

  return useMemo(
    () => ({
      language,
      movies: localizeMovies(movies, language),
      popularNow: localizeMovies(popularNow, language),
      getMovieById: (id) => {
        const movie = getBaseMovieById(id);
        return movie ? localizeMovie(movie, language) : undefined;
      },
      localize: (movie) => localizeMovie(movie, language),
    }),
    [language]
  );
}
