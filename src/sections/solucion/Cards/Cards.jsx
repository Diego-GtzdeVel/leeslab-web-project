import './Cards.css';

/**
 * Cuadrícula de 3 columnas con imagen, nombre y descripción.
 * - variant: 'plain' (sin caja, "Pantallas del sistema") | 'boxed' (tarjeta gris, "Gama Endress+Hauser")
 * - items[].image es opcional: sin imagen se muestra el recuadro vacío del diseño
 */
export default function Cards({ title, subtitle, items, variant = 'plain' }) {
  return (
    <section className={`cards cards--${variant}`}>
      <div className="cards__heading">
        <h2 className="cards__title">{title}</h2>
        {subtitle && <p className="cards__subtitle">{subtitle}</p>}
      </div>

      <ul className="cards__grid">
        {items.map((item) => (
          <li className="cards__card" key={item.name}>
            {item.image ? (
              <img className="cards__image" src={item.image} alt={item.alt ?? ''} loading="lazy" />
            ) : (
              <div className="cards__image cards__image--empty" aria-hidden="true" />
            )}
            <div className="cards__text">
              <h3 className="cards__name">{item.name}</h3>
              <p className="cards__desc">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
