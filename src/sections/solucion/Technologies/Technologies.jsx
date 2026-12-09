import './Technologies.css';

/**
 * Tabla comparativa ("Tecnologías de medición" en Figma).
 * - columns: encabezados · rows: arreglos con una celda por columna (la primera es el nombre)
 * En celular cada fila se muestra como tarjeta; data-label pone el encabezado junto a cada celda.
 */
export default function Technologies({ title, subtitle, columns, rows }) {
  return (
    <section className="technologies">
      <div className="technologies__heading">
        <h2 className="technologies__title">{title}</h2>
        {subtitle && <p className="technologies__subtitle">{subtitle}</p>}
      </div>

      <div className="technologies__table-wrap">
        <table className="technologies__table">
          <thead className="technologies__head">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="technologies__th">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...cells]) => (
              <tr className="technologies__row" key={name}>
                <th scope="row" className="technologies__name" data-label={columns[0]}>
                  {name}
                </th>
                {cells.map((cell, index) => (
                  <td key={cell} className="technologies__cell" data-label={columns[index + 1]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
