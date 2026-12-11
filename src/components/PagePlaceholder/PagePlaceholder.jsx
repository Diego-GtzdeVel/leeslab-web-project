import Seo from '@/components/Seo/Seo.jsx';
import './PagePlaceholder.css';

/**
 * Contenido temporal para páginas que aún no tienen diseño.
 * Reemplazar por las secciones reales de cada página.
 * No se indexa en buscadores (también se usa para la 404).
 */
export default function PagePlaceholder({ title, children }) {
  return (
    <main className="page-placeholder">
      <Seo title={title} description={`${title}. Lees Lab: medición de flujo y telemetría.`} noindex />
      <h1 className="page-placeholder__title">{title}</h1>
      {children && <div className="page-placeholder__body">{children}</div>}
    </main>
  );
}
