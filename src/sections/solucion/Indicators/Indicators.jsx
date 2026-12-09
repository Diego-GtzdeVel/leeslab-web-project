import './Indicators.css';

/** Indicadores con unidad, sobre fondo oscuro ("Indicadores que calculamos" en Figma). */
export default function Indicators({ title, subtitle, items }) {
  return (
    <section className="indicators">
      <div className="indicators__heading">
        <h2 className="indicators__title">{title}</h2>
        {subtitle && <p className="indicators__subtitle">{subtitle}</p>}
      </div>

      <ul className="indicators__grid">
        {items.map((item) => (
          <li className="indicators__item" key={item.name}>
            <span className="indicators__unit">{item.unit}</span>
            <h3 className="indicators__name">{item.name}</h3>
            <p className="indicators__desc">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
