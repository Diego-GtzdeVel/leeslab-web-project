import heroImage from '@/assets/hero-image.png';
import ctaImage from '@/assets/cta-image.jpg';
import hidroelectricas from '@/assets/home/solutions/hidroelectricas.jpg';
import ptar from '@/assets/home/solutions/ptar.jpg';

/**
 * Imágenes del slideshow del hero en home (decorativas, van detrás del ícono).
 * `position` replica el recorte (object-position) cuando la foto no va centrada.
 * Para cambiar o agregar fotos basta con editar esta lista; con una sola no rota.
 * Ideal: fotos horizontales de al menos 1600px de ancho.
 */
export const HERO_HOME_IMAGES = [
  { src: heroImage, position: 'center 41%' },
  { src: hidroelectricas },
  { src: ptar },
  { src: ctaImage },
];
