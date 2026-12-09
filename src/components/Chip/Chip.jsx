import './Chip.css';

/** Etiqueta píldora gris ("flujo__chip" / "proceso__chip" en Figma). */
export default function Chip({ children, className = '' }) {
  return <span className={['chip', className].filter(Boolean).join(' ')}>{children}</span>;
}

/** Lista de chips con salto de línea automático. */
export function ChipList({ items, className = '' }) {
  return (
    <ul className={['chip-list', className].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}
