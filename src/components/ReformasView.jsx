import { reformas, reformasSourceUrl } from "../data/reformas.js";

export default function ReformasView() {
  return (
    <section className="view">
      <header className="view-header">
        <h2>Reformas constitucionales</h2>
        <p>
          Cronología con fines educativos sobre los principales hitos de reforma de la
          Constitución chilena. Para el texto y la numeración legal exacta de cada ley,
          consulta siempre la fuente oficial.
        </p>
        <p className="fuente-oficial">
          Fuente y detalle completo:{" "}
          <a href={reformasSourceUrl} target="_blank" rel="noopener noreferrer">
            Ley Chile (BCN)
          </a>
        </p>
      </header>

      <ol className="timeline">
        {reformas.map((r, i) => (
          <li key={i} className="timeline-item">
            <div className="timeline-year">{r.year}</div>
            <div className="timeline-content">
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
