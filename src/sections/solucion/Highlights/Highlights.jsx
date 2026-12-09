import './Highlights.css';

/**
 * Lista de beneficios con acento verde.
 * - variant: 'split' (título a la izquierda, 2 columnas — "¿Qué obtiene…?")
 *          | 'dark'  (fondo Lees Blue, título centrado, 4 columnas — "Lo que gana su planta")
 */
export default function Highlights({ title, subtitle, items, variant = 'split' }) {
  return (
    <section className={`highlights highlights--${variant}`}>
      <div className="highlights__heading">
        <h2 className="highlights__title">{title}</h2>
        {subtitle && <p className="highlights__subtitle">{subtitle}</p>}
      </div>

      <ul className="highlights__grid">
        {items.map((item) => (
          <li className="highlights__item" key={item.name}>
            <span className="highlights__accent" aria-hidden="true" />
            <h3 className="highlights__name">{item.name}</h3>
            <p className="highlights__desc">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
