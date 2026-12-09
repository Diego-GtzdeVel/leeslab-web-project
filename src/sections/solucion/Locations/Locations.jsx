import './Locations.css';

/** Tarjetas imagen + texto ("Dónde medimos" en Figma). */
export default function Locations({ title, subtitle, items }) {
  return (
    <section className="locations">
      <div className="locations__heading">
        <h2 className="locations__title">{title}</h2>
        {subtitle && <p className="locations__subtitle">{subtitle}</p>}
      </div>

      <ul className="locations__grid">
        {items.map((item) => (
          <li className="locations__card" key={item.name}>
            <img
              className="locations__image"
              src={item.image}
              alt=""
              loading="lazy"
              style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
            />
            <div className="locations__text">
              <h3 className="locations__name">{item.name}</h3>
              <p className="locations__desc">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
