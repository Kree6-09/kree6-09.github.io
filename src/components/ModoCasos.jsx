import { useState } from "react";
import { CASOS } from "../data/casos.js";
import { evaluarConRubrica } from "../utils/grading.js";
import { registrarCaso } from "../utils/storage.js";

export default function ModoCasos({ onVolver }) {
  const [casoId, setCasoId] = useState(null);
  const [texto, setTexto] = useState("");
  const [evaluacion, setEvaluacion] = useState(null);

  const caso = CASOS.find((c) => c.id === casoId);

  function evaluar() {
    if (texto.trim().length === 0) return;
    const resultado = evaluarConRubrica(texto, caso.palabrasClave);
    setEvaluacion(resultado);
    registrarCaso({ casoId: caso.id, porcentaje: resultado.porcentaje });
  }

  function elegirOtroCaso() {
    setCasoId(null);
    setTexto("");
    setEvaluacion(null);
  }

  if (!caso) {
    return (
      <div className="pantalla">
        <button className="link-volver" onClick={onVolver}>
          ← Volver
        </button>
        <h2>Simulador de casos: elige un caso</h2>
        <div className="lista-casos">
          {CASOS.map((c) => (
            <button key={c.id} className="caso-card" onClick={() => setCasoId(c.id)}>
              <strong>{c.titulo}</strong>
              <span>{c.area}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pantalla">
      <button className="link-volver" onClick={elegirOtroCaso}>
        ← Elegir otro caso
      </button>
      <h2>{caso.titulo}</h2>
      <p className="caso-hechos">{caso.hechos}</p>
      <p className="caso-pregunta">
        <strong>Pregunta:</strong> {caso.pregunta}
      </p>

      <textarea
        className="textarea-analisis"
        rows={8}
        placeholder="Escribe aquí tu análisis jurídico..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        disabled={!!evaluacion}
      />

      {!evaluacion ? (
        <button className="btn-primario" onClick={evaluar} disabled={texto.trim().length === 0}>
          Evaluar mi análisis
        </button>
      ) : (
        <div className="evaluacion-box">
          <h3>
            {evaluacion.porcentaje}% — {evaluacion.nivel}
          </h3>
          {evaluacion.encontradas.length > 0 && (
            <p>
              <strong>Conceptos que mencionaste:</strong> {evaluacion.encontradas.join(", ")}
            </p>
          )}
          {evaluacion.sugerencias.length > 0 && (
            <ul className="sugerencias-lista">
              {evaluacion.sugerencias.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          )}
          <details className="modelo-respuesta">
            <summary>Ver respuesta modelo</summary>
            <p>{caso.modelo}</p>
          </details>
          <button className="btn-secundario" onClick={elegirOtroCaso}>
            Practicar otro caso
          </button>
        </div>
      )}
    </div>
  );
}
