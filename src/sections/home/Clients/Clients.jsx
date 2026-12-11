import './Clients.css';

// Importa todos los logos de /assets/clients
const logos = import.meta.glob('/src/assets/clients/*.png', { eager: true, import: 'default' });
const logo = (file) => logos[`/src/assets/clients/${file}.png`];

// Orden tal como está en Figma. Cada PNG ya es una celda de 220 × 110 con el logo
// centrado y su margen, así que todos se ven del mismo peso.
const ROWS = [
  [
    { file: 'xcaret', name: 'Grupo Xcaret' },
    { file: 'grupo-mexico', name: 'Grupo México' },
    { file: 'cfe', name: 'CFE' },
    { file: 'conagua', name: 'CONAGUA' },
    { file: 'jumapac', name: 'JUMAPAC Cortazar' },
    { file: 'jumapa', name: 'JUMAPA' },
  ],
  [
    { file: 'dreams', name: 'Dreams Resorts & Spas' },
    { file: 'atelier', name: 'Atelier Hoteles' },
    { file: 'mayakoba', name: 'Mayakoba' },
    { file: 'finsa', name: 'FINSA' },
    { file: 'bridgestone', name: 'Bridgestone' },
    { file: 'grand-park-royal', name: 'Grand Park Royal' },
  ],
  [
    { file: 'catalonia', name: 'Catalonia Hotels & Resorts' },
    { file: 'secrets', name: 'Secrets Resorts & Spas' },
    { file: 'vitro', name: 'Vitro' },
    { file: 'kimberly-clark', name: 'Kimberly-Clark' },
    { file: 'barcelo', name: 'Barceló Hotels & Resorts' },
  ],
];

export default function Clients() {
  return (
    <section className="clients">
      <h2 className="clients__title">Colaboramos con empresas líderes:</h2>
      <div className="clients__container">
        {ROWS.map((row, i) => (
          <ul className="clients__row" key={i}>
            {row.map((client) => (
              <li className="clients__logo" key={client.file}>
                <img
                  src={logo(client.file)}
                  alt={client.name}
                  width="220"
                  height="110"
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
