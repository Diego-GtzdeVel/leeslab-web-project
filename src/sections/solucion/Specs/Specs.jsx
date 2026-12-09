import './Specs.css';

/** Ficha técnica: tarjeta blanca con características en 2 columnas ("Características de la UTR53"). */
export default function Specs({ title, subtitle, items }) {
  return (
    <section className="specs">
      <div className="specs__heading">
        <h2 className="specs__title">{title}</h2>
        {subtitle && <p className="specs__subtitle">{subtitle}</p>}
      </div>

      <dl className="specs__card">
        {items.map((item) => (
          <div className="specs__item" key={item.name}>
            <dt className="specs__name">{item.name}</dt>
            <dd className="specs__desc">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
