import { useMemo, useState } from 'react';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { MovieCarousel } from '../../components/MovieCarousel/MovieCarousel';
import { ContentTabs } from '../../components/ContentTabs/ContentTabs';
import { MovieGrid } from '../../components/MovieGrid/MovieGrid';
import { useI18n } from '../../context/I18nContext';
import { usePlatformFilteredCatalog } from '../../hooks/usePlatformFilteredCatalog';
import { tabFilters } from '../../data/movies';
import styles from './HomePage.module.css';

export function HomePage({ variant = 'home' }) {
  const { t } = useI18n();
  const { movies: localizedMovies, popularNow } = usePlatformFilteredCatalog();
  const [activeTab, setActiveTab] = useState('novedades');

  const tabbed = useMemo(
    () => tabFilters[activeTab](localizedMovies),
    [activeTab, localizedMovies]
  );

  if (variant === 'tabs') {
    return (
      <div className={styles.page}>
        <PageHeader />
        <ContentTabs active={activeTab} onChange={setActiveTab} />
        <MovieGrid movies={tabbed} />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <PageHeader />
      <section className={styles.section} aria-labelledby="popular-heading">
        <h2 id="popular-heading" className={styles.sectionTitle}>
          {t('home.popular')}
        </h2>
        <MovieCarousel movies={popularNow} fill />
      </section>
    </div>
  );
}
