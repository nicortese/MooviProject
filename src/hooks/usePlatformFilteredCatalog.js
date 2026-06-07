import { useMemo } from 'react';
import { useUserProfile } from '../context/UserProfileContext';
import { filterByPlatforms } from '../utils/filterByPlatforms';
import { useLocalizedCatalog } from './useLocalizedCatalog';

function applyPlatformFilter(list, activePlatforms) {
  if (!activePlatforms.length) return [];
  return filterByPlatforms(list, activePlatforms);
}

export function usePlatformFilteredCatalog() {
  const catalog = useLocalizedCatalog();
  const { activePlatforms } = useUserProfile();

  return useMemo(
    () => ({
      ...catalog,
      activePlatforms,
      movies: applyPlatformFilter(catalog.movies, activePlatforms),
      popularNow: applyPlatformFilter(catalog.popularNow, activePlatforms),
    }),
    [catalog, activePlatforms]
  );
}
