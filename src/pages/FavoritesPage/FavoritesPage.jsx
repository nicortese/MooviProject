import { PageHeader } from '../../components/PageHeader/PageHeader';
import { MovieGrid } from '../../components/MovieGrid/MovieGrid';
import { useI18n } from '../../context/I18nContext';
import { usePlatformFilteredCatalog } from '../../hooks/usePlatformFilteredCatalog';
import styles from './FavoritesPage.module.css';

export function FavoritesPage() {
  const { t } = useI18n();
  const { popularNow: movies } = usePlatformFilteredCatalog();

  return (
    <div className={styles.page}>
      <PageHeader />
      <section className={styles.section} aria-labelledby="tendencia-heading">
        <h2 id="tendencia-heading" className={styles.title}>
          {t('trending.title')}
        </h2>
        <p className={styles.subtitle}>{t('trending.subtitle')}</p>
        <MovieGrid movies={movies} />
      </section>
    </div>
  );
}
