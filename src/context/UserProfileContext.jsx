import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { ALL_PLATFORM_IDS, DEFAULT_PLATFORMS, normalizePlatforms } from '../data/platforms';

const STORAGE_KEY = 'moovi-user-profile';

const DEFAULT_PROFILE = {
  name: 'María González',
  email: 'maria.gonzalez@email.com',
  plan: 'premium',
  platforms: { ...DEFAULT_PLATFORMS },
};

function readProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      platforms: normalizePlatforms({ ...DEFAULT_PROFILE.platforms, ...parsed.platforms }),
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function writeProfile(profile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

const UserProfileContext = createContext(null);

export function UserProfileProvider({ children }) {
  const [profile, setProfile] = useState(readProfile);

  const updateProfile = useCallback((patch) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      writeProfile(next);
      return next;
    });
  }, []);

  const setPlatform = useCallback((platformId, enabled) => {
    if (!ALL_PLATFORM_IDS.includes(platformId)) return;
    setProfile((prev) => {
      const next = {
        ...prev,
        platforms: normalizePlatforms({ ...prev.platforms, [platformId]: enabled }),
      };
      writeProfile(next);
      return next;
    });
  }, []);

  const activePlatforms = useMemo(
    () => Object.entries(profile.platforms).filter(([, on]) => on).map(([id]) => id),
    [profile.platforms]
  );

  const value = useMemo(
    () => ({
      profile,
      updateProfile,
      setPlatform,
      activePlatforms,
    }),
    [profile, updateProfile, setPlatform, activePlatforms]
  );

  return (
    <UserProfileContext.Provider value={value}>{children}</UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const context = useContext(UserProfileContext);
  if (!context) {
    throw new Error('useUserProfile debe usarse dentro de UserProfileProvider');
  }
  return context;
}
