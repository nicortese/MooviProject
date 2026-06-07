export const platformMeta = {
  netflix: { short: 'N', label: 'Netflix' },
  hbo: { short: 'HBO', label: 'Max' },
  'disney-plus': { short: 'D+', label: 'Disney+' },
  'amazon-prime': { short: 'PV', label: 'Prime Video' },
  'apple-tv': { short: 'TV+', label: 'Apple TV+' },
  'paramount-plus': { short: 'P+', label: 'Paramount+' },
  'star-plus': { short: 'S+', label: 'Star+' },
  crunchyroll: { short: 'CR', label: 'Crunchyroll' },
  'pluto-tv': { short: 'P', label: 'Pluto TV' },
  mubi: { short: 'M', label: 'MUBI' },
  clarovideo: { short: 'C', label: 'Claro video' },
};

export const ALL_PLATFORM_IDS = Object.keys(platformMeta);

export const DEFAULT_PLATFORMS = {
  netflix: true,
  hbo: true,
  'disney-plus': true,
  'amazon-prime': false,
  'apple-tv': false,
  'paramount-plus': false,
  'star-plus': false,
  crunchyroll: false,
  'pluto-tv': false,
  mubi: false,
  clarovideo: false,
};

export function normalizePlatforms(stored = {}) {
  return ALL_PLATFORM_IDS.reduce((acc, id) => {
    acc[id] = Boolean(stored[id]);
    return acc;
  }, {});
}
