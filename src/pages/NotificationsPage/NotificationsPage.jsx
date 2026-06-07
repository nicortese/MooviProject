import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronLeft } from 'react-icons/fi';
import { NotificationItem } from '../../components/NotificationItem/NotificationItem';
import { useNotifications } from '../../context/NotificationsContext';
import { useI18n } from '../../context/I18nContext';
import { localizeMovie } from '../../i18n/content/localizeMovie';
import styles from './NotificationsPage.module.css';

const SECTION_ORDER = ['new_content', 'activity'];

export function NotificationsPage() {
  const navigate = useNavigate();
  const { t, language } = useI18n();
  const { items, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  const localizedItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        title: t(`notifications.items.${item.id}.title`),
        message: t(`notifications.items.${item.id}.message`),
        timeLabel: t(`notifications.items.${item.id}.time`),
        movie: item.movie ? localizeMovie(item.movie, language) : null,
      })),
    [items, t, language]
  );

  const grouped = SECTION_ORDER.map((key) => ({
    key,
    title: t(`notifications.sections.${key}`),
    items: localizedItems.filter((n) => n.section === key),
  })).filter((group) => group.items.length > 0);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={() => navigate(-1)}
          aria-label={t('common.back')}
        >
          <FiChevronLeft aria-hidden />
        </button>
        <div className={styles.headerText}>
          <h1 className={styles.title}>{t('notifications.title')}</h1>
          {unreadCount > 0 && (
            <p className={styles.subtitle}>{t('notifications.unread', { count: unreadCount })}</p>
          )}
        </div>
        {unreadCount > 0 && (
          <button type="button" className={styles.markAllBtn} onClick={markAllAsRead}>
            {t('notifications.markRead')}
          </button>
        )}
      </header>

      <div className={styles.content}>
        {grouped.map((group) => (
          <section key={group.key} className={styles.section} aria-labelledby={`${group.key}-heading`}>
            <h2 id={`${group.key}-heading`} className={styles.sectionTitle}>
              {group.title}
            </h2>
            <ul className={styles.list}>
              {group.items.map((notification) => (
                <li key={notification.id}>
                  <NotificationItem notification={notification} onRead={markAsRead} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        {localizedItems.length === 0 && (
          <p className={styles.empty}>{t('notifications.empty')}</p>
        )}
      </div>
    </div>
  );
}
