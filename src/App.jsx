import { useState } from "react";
import Home from "./components/Home.jsx";
import ModoQuiz from "./components/ModoQuiz.jsx";
import ModoCasos from "./components/ModoCasos.jsx";
import ModoOral from "./components/ModoOral.jsx";
import ModoDebate from "./components/ModoDebate.jsx";

export default function App() {
  const [vista, setVista] = useState("home");

  return (
    <div className="app">
      <header className="app-header">
        <button className="brand" onClick={() => setVista("home")}>
          <img src="/estrado-icon.svg" alt="" className="brand-icon" />
          <span>Estrado</span>
        </button>
        <span className="app-tagline">Práctica libre de derecho chileno</span>
      </header>

      <main className="app-main">
        {vista === "home" && <Home onSeleccionar={setVista} />}
        {vista === "quiz" && <ModoQuiz onVolver={() => setVista("home")} />}
        {vista === "casos" && <ModoCasos onVolver={() => setVista("home")} />}
        {vista === "oral" && <ModoOral onVolver={() => setVista("home")} />}
        {vista === "debate" && <ModoDebate onVolver={() => setVista("home")} />}
      </main>

      <footer className="app-footer">
        Contenido con fines de estudio y práctica. Verifica siempre la normativa vigente antes de usarla en un
        contexto real. Acceso libre, sin registro ni cuentas.
      </footer>
    </div>
  );
}
