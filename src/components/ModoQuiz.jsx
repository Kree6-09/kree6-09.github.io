import { useMemo, useState } from "react";
import { AREAS, preguntasPorArea } from "../data/preguntas.js";
import { registrarQuiz } from "../utils/storage.js";

function barajar(arr) {
  const copia = [...arr];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export default function ModoQuiz({ onVolver }) {
  const [area, setArea] = useState(null);
  const [preguntas, setPreguntas] = useState([]);
  const [indice, setIndice] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [confirmada, setConfirmada] = useState(false);
  const [correctas, setCorrectas] = useState(0);
  const [terminado, setTerminado] = useState(false);

  function empezar(areaId) {
    const set = barajar(preguntasPorArea(areaId)).slice(0, 8);
    setArea(areaId);
    setPreguntas(set);
    setIndice(0);
    setSeleccion(null);
    setConfirmada(false);
    setCorrectas(0);
    setTerminado(false);
  }

  const preguntaActual = preguntas[indice];

  function confirmar() {
    if (seleccion === null) return;
    setConfirmada(true);
    if (seleccion === preguntaActual.correcta) setCorrectas((c) => c + 1);
  }

  function siguiente() {
    if (indice + 1 >= preguntas.length) {
      registrarQuiz({ area, correctas, total: preguntas.length });
      setTerminado(true);
      return;
    }
    setIndice((i) => i + 1);
    setSeleccion(null);
    setConfirmada(false);
  }

  if (!area) {
    return (
      <div className="pantalla">
        <button className="link-volver" onClick={onVolver}>
          ← Volver
        </button>
        <h2>Test rápido: elige un área</h2>
        <div className="lista-areas">
          {AREAS.map((a) => (
            <button key={a.id} className="area-card" onClick={() => empezar(a.id)}>
              {a.nombre}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (terminado) {
    const porcentaje = Math.round((correctas / preguntas.length) * 100);
    return (
      <div className="pantalla">
        <button className="link-volver" onClick={onVolver}>
          ← Volver al inicio
        </button>
        <h2>Resultado del test</h2>
        <p className="resultado-grande">
          {correctas} / {preguntas.length} correctas ({porcentaje}%)
        </p>
        <button className="btn-primario" onClick={() => empezar(area)}>
          Reintentar en esta área
        </button>
        <button className="btn-secundario" onClick={() => setArea(null)}>
          Elegir otra área
        </button>
      </div>
    );
  }

  return (
    <div className="pantalla">
      <button className="link-volver" onClick={onVolver}>
        ← Salir del test
      </button>
      <p className="progreso-texto">
        Pregunta {indice + 1} de {preguntas.length}
      </p>
      <h2>{preguntaActual.enunciado}</h2>
      <div className="lista-opciones">
        {preguntaActual.opciones.map((opcion, i) => {
          let clase = "opcion";
          if (confirmada) {
            if (i === preguntaActual.correcta) clase += " opcion-correcta";
            else if (i === seleccion) clase += " opcion-incorrecta";
          } else if (i === seleccion) {
            clase += " opcion-seleccionada";
          }
          return (
            <button key={i} className={clase} disabled={confirmada} onClick={() => setSeleccion(i)}>
              {opcion}
            </button>
          );
        })}
      </div>

      {confirmada && (
        <div className="explicacion-box">
          <strong>{seleccion === preguntaActual.correcta ? "¡Correcto!" : "No es correcta."}</strong>
          <p>{preguntaActual.explicacion}</p>
        </div>
      )}

      {!confirmada ? (
        <button className="btn-primario" disabled={seleccion === null} onClick={confirmar}>
          Confirmar respuesta
        </button>
      ) : (
        <button className="btn-primario" onClick={siguiente}>
          {indice + 1 >= preguntas.length ? "Ver resultado" : "Siguiente pregunta"}
        </button>
      )}
    </div>
  );
}
