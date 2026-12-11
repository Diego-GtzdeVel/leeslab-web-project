import { Link as RouterLink } from 'react-router-dom';
import Button from '@/components/Button/Button.jsx';
import backArrow from '@/assets/solucion/back-arrow.svg';
import './StaticHero.css';

/**
 * Hero de página reutilizable.
 * - variant: 'default' (título Azul Lees Lab) | 'home' (título Azul de contraste)
 *   | 'hydralog' (título más ancho) | 'stacked' (subtítulo debajo del título, sin imagen)
 * - cta: { label, href, variant: 'green' | 'blue' }
 * - back: { href, label } → enlace "Regresar" arriba del título (opcional)
 * - image: foto de fondo · icon: logo al centro (opcional)
 */
export default function StaticHero({
  title,
  subtitle,
  cta,
  back,
  image,
  imagePosition = 'center',
  icon,
  variant = 'default',
}) {
  return (
    <section className={`static-hero ${variant !== 'default' ? `static-hero--${variant}` : ''}`}>
      <div className="static-hero__heading">
        {back ? (
          <div className="static-hero__main">
            <RouterLink className="static-hero__back" to={back.href}>
              <img
                className="static-hero__back-icon"
                src={backArrow}
                alt=""
                aria-hidden="true"
                width="12"
                height="22"
              />
              {back.label ?? 'Regresar'}
            </RouterLink>
            <h1 className="static-hero__title">{title}</h1>
          </div>
        ) : (
          <h1 className="static-hero__title">{title}</h1>
        )}
        <div className="static-hero__subheader">
          {cta && (
            <Button variant={cta.variant ?? 'green'} href={cta.href} className="static-hero__cta">
              {cta.label}
            </Button>
          )}
          {subtitle && <p className="static-hero__subtitle">{subtitle}</p>}
        </div>
      </div>

      {image && (
        <div className="static-hero__image">
          <img
            className="static-hero__background"
            src={image}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            style={{ objectPosition: imagePosition }}
          />
          {icon && <img className="static-hero__icon" src={icon} alt="" aria-hidden="true" />}
        </div>
      )}
    </section>
  );
}
