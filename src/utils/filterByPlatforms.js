import { getMoviePlatforms } from './getMoviePlatforms';

export function filterByPlatforms(items, platformIds) {
  if (!platformIds?.length) return [];
  const allowed = new Set(platformIds);
  return items.filter((item) => getMoviePlatforms(item).some((id) => allowed.has(id)));
}
