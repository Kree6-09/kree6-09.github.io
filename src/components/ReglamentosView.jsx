import { reglamentos, reglamentosSourceUrl } from "../data/reglamentos.js";

export default function ReglamentosView() {
  return (
    <section className="view">
      <header className="view-header">
        <h2>Leyes orgánicas y reglamentos</h2>
        <p>
          Estas leyes orgánicas constitucionales (LOC) y reglamentos desarrollan en la
          práctica lo que establece la Constitución. Los números de ley se listan como
          referencia orientativa: verifica siempre el texto vigente en la fuente oficial
          antes de citarlos.
        </p>
        <p className="fuente-oficial">
          Buscador oficial:{" "}
          <a href={reglamentosSourceUrl} target="_blank" rel="noopener noreferrer">
            Ley Chile (BCN)
          </a>
        </p>
      </header>

      <ul className="card-grid">
        {reglamentos.map((r, i) => (
          <li key={i} className="card">
            <span className="card-ref">{r.ref}</span>
            <h3>{r.name}</h3>
            <p>{r.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
