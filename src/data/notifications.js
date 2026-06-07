import { getMovieById } from './movies';

export const notifications = [
  {
    id: 'n-wednesday',
    section: 'new_content',
    type: 'new_content',
    title: 'Recién agregado en Netflix',
    message: 'Wednesday temporada 2 ya está disponible para ver.',
    movieId: 'wednesday',
    timeLabel: 'Hace 1 h',
    unread: true,
  },
  {
    id: 'n-andor',
    section: 'new_content',
    type: 'new_content',
    title: 'Estreno en Disney+',
    message: 'Nuevo episodio de Andor. No te lo pierdas.',
    movieId: 'andor',
    timeLabel: 'Hace 3 h',
    unread: true,
  },
  {
    id: 'n-last-of-us',
    section: 'new_content',
    type: 'new_content',
    title: 'Nuevo en HBO Max',
    message: 'The Last of Us sumó contenido exclusivo esta semana.',
    movieId: 'the-last-of-us',
    timeLabel: 'Ayer',
    unread: true,
  },
  {
    id: 'n-stranger-trend',
    section: 'activity',
    type: 'trending',
    title: 'Subió en tendencia',
    message: 'Stranger Things es el #1 más buscado hoy en Moovi.',
    movieId: 'stranger-things',
    timeLabel: 'Hace 2 h',
    unread: true,
  },
  {
    id: 'n-mandalorian',
    section: 'activity',
    type: 'recommendation',
    title: 'Recomendado para vos',
    message: 'Porque viste The Crown, te puede gustar The Mandalorian.',
    movieId: 'the-mandalorian',
    timeLabel: 'Hace 5 h',
    unread: false,
  },
  {
    id: 'n-agent',
    section: 'activity',
    type: 'agent',
    title: 'Moovi encontró dónde verlo',
    message: 'Tu búsqueda de "anime de acción" tiene nuevos resultados en Disney+.',
    timeLabel: 'Ayer',
    unread: false,
  },
  {
    id: 'n-list',
    section: 'activity',
    type: 'list',
    title: 'Tu lista tiene novedades',
    message: 'Demon Slayer está disponible en Netflix desde hoy.',
    movieId: 'demon-slayer',
    timeLabel: 'Hace 2 días',
    unread: false,
  },
  {
    id: 'n-plan',
    section: 'activity',
    type: 'system',
    title: 'Plan Premium activo',
    message: 'Disfrutá búsqueda por voz y alertas de estrenos sin límites.',
    timeLabel: 'Hace 3 días',
    unread: false,
  },
  {
    id: 'n-house',
    section: 'activity',
    type: 'trending',
    title: 'Popular en HBO Max',
    message: 'House of the Dragon volvió a entrar al top 10 regional.',
    movieId: 'house-of-dragon',
    timeLabel: 'Esta semana',
    unread: false,
  },
];

export function enrichNotification(notification) {
  const movie = notification.movieId ? getMovieById(notification.movieId) : null;
  return { ...notification, movie };
}

export function getEnrichedNotifications() {
  return notifications.map(enrichNotification);
}
