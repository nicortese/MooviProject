import { useParams, Navigate } from 'react-router-dom';
import { DetailHeader } from '../../components/DetailHeader/DetailHeader';
import { ActionButtons } from '../../components/ActionButtons/ActionButtons';
import { useLocalizedCatalog } from '../../hooks/useLocalizedCatalog';
import { getMoviePlatforms } from '../../utils/getMoviePlatforms';
import styles from './TitleDetailPage.module.css';

export function TitleDetailPage() {
  const { id } = useParams();
  const { getMovieById } = useLocalizedCatalog();
  const movie = getMovieById(id);
  const platforms = getMoviePlatforms(movie);

  if (!movie) return <Navigate to="/home" replace />;

  return (
    <article className={styles.page}>
      <DetailHeader title={movie.title} genre={movie.genre} />
      <img src={movie.poster} alt={movie.title} className={styles.hero} />
      {movie.synopsis && <p className={styles.synopsis}>{movie.synopsis}</p>}
      <ActionButtons movieId={movie.id} ageRating={movie.ageRating} platforms={platforms} />
    </article>
  );
}
