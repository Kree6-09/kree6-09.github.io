export default function Home({ onNavigate }) {
  return (
    <section className="view home">
      <header className="view-header">
        <h2>Constitución de Chile, a mano</h2>
        <p>
          Lee la Constitución Política vigente, revisa la historia de sus reformas y
          conoce las leyes orgánicas que la desarrollan. Funciona sin conexión una vez
          instalada como app.
        </p>
      </header>

      <div className="home-cards">
        <button className="home-card" onClick={() => onNavigate("constitucion")}>
          <h3>Constitución</h3>
          <p>Lectura del texto oficial, con buscador e índice.</p>
        </button>
        <button className="home-card" onClick={() => onNavigate("reformas")}>
          <h3>Reformas</h3>
          <p>Cronología de los principales hitos de cambio constitucional.</p>
        </button>
        <button className="home-card" onClick={() => onNavigate("reglamentos")}>
          <h3>Reglamentos</h3>
          <p>Leyes orgánicas constitucionales y reglamentos vinculados.</p>
        </button>
      </div>

      <p className="disclaimer">
        Contenido con fines informativos y educativos. El texto de lectura se sirve
        directamente desde el documento oficial del Congreso Nacional; las secciones de
        reformas y reglamentos son un resumen orientativo — verifica siempre la numeración
        y el texto vigente en la Biblioteca del Congreso Nacional (Ley Chile).
      </p>
    </section>
  );
}
