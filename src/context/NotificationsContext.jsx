import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { getEnrichedNotifications, notifications as seedNotifications } from '../data/notifications';

const STORAGE_KEY = 'moovi-notifications-read';

function readReadIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return seedNotifications.filter((n) => n.unread === false).map((n) => n.id);
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeReadIds(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

const NotificationsContext = createContext(null);

export function NotificationsProvider({ children }) {
  const [readIds, setReadIds] = useState(readReadIds);

  const items = useMemo(() => {
    const enriched = getEnrichedNotifications();
    return enriched.map((n) => ({
      ...n,
      unread: !readIds.includes(n.id),
    }));
  }, [readIds]);

  const unreadCount = useMemo(() => items.filter((n) => n.unread).length, [items]);

  const markAsRead = useCallback((id) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeReadIds(next);
      return next;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    const allIds = seedNotifications.map((n) => n.id);
    setReadIds(allIds);
    writeReadIds(allIds);
  }, []);

  const value = useMemo(
    () => ({
      items,
      unreadCount,
      markAsRead,
      markAllAsRead,
    }),
    [items, unreadCount, markAsRead, markAllAsRead]
  );

  return (
    <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error('useNotifications debe usarse dentro de NotificationsProvider');
  }
  return context;
}
