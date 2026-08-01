import { useState } from "react";
import { DEBATES } from "../data/debates.js";
import { evaluarArgumento } from "../utils/grading.js";
import { registrarDebate } from "../utils/storage.js";

export default function ModoDebate({ onVolver }) {
  const [debateId, setDebateId] = useState(null);
  const [postura, setPostura] = useState(null); // "a" | "b"
  const [ronda, setRonda] = useState(0);
  const [respuesta, setRespuesta] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [finalizado, setFinalizado] = useState(false);

  const debate = DEBATES.find((d) => d.id === debateId);
  const contraargumentos = debate
    ? postura === "a"
      ? debate.contraargumentos_para_a
      : debate.contraargumentos_para_b
    : [];

  function elegirDebate(id) {
    setDebateId(id);
    setPostura(null);
    setRonda(0);
    setRespuesta("");
    setFeedback(null);
    setHistorial([]);
    setFinalizado(false);
  }

  function responder() {
    if (!respuesta.trim()) return;
    const resultado = evaluarArgumento(respuesta);
    setFeedback(resultado);
    setHistorial((h) => [...h, { contraargumento: contraargumentos[ronda], respuesta, resultado }]);
  }

  function siguienteRonda() {
    if (ronda + 1 >= contraargumentos.length) {
      registrarDebate({ debateId, rondas: contraargumentos.length });
      setFinalizado(true);
      return;
    }
    setRonda((r) => r + 1);
    setRespuesta("");
    setFeedback(null);
  }

  function reiniciar() {
    setDebateId(null);
    setPostura(null);
    setRonda(0);
    setRespuesta("");
    setFeedback(null);
    setHistorial([]);
    setFinalizado(false);
  }

  if (!debate) {
    return (
      <div className="pantalla">
        <button className="link-volver" onClick={onVolver}>
          ← Volver
        </button>
        <h2>Modo debate: elige un tema</h2>
        <div className="lista-casos">
          {DEBATES.map((d) => (
            <button key={d.id} className="caso-card" onClick={() => elegirDebate(d.id)}>
              <strong>{d.tema}</strong>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (!postura) {
    return (
      <div className="pantalla">
        <button className="link-volver" onClick={reiniciar}>
          ← Elegir otro tema
        </button>
        <h2>{debate.tema}</h2>
        <p>Elige la postura que vas a defender:</p>
        <div className="lista-areas">
          <button className="area-card" onClick={() => setPostura("a")}>
            {debate.postura_a}
          </button>
          <button className="area-card" onClick={() => setPostura("b")}>
            {debate.postura_b}
          </button>
        </div>
      </div>
    );
  }

  if (finalizado) {
    return (
      <div className="pantalla">
        <button className="link-volver" onClick={onVolver}>
          ← Volver al inicio
        </button>
        <h2>Debate completado</h2>
        <p>
          Defendiste: <strong>{postura === "a" ? debate.postura_a : debate.postura_b}</strong>
        </p>
        <p>Respondiste {historial.length} contraargumentos.</p>
        <button className="btn-primario" onClick={() => elegirDebate(debateId)}>
          Repetir este debate
        </button>
        <button className="btn-secundario" onClick={reiniciar}>
          Elegir otro tema
        </button>
      </div>
    );
  }

  return (
    <div className="pantalla">
      <button className="link-volver" onClick={reiniciar}>
        ← Salir del debate
      </button>
      <p className="progreso-texto">
        Ronda {ronda + 1} de {contraargumentos.length} · Defendiendo: {postura === "a" ? debate.postura_a : debate.postura_b}
      </p>
      <div className="contraargumento-box">
        <strong>La contraparte plantea:</strong>
        <p>{contraargumentos[ronda]}</p>
      </div>

      <textarea
        className="textarea-analisis"
        rows={5}
        placeholder="Escribe tu réplica..."
        value={respuesta}
        onChange={(e) => setRespuesta(e.target.value)}
        disabled={!!feedback}
      />

      {!feedback ? (
        <button className="btn-primario" onClick={responder} disabled={!respuesta.trim()}>
          Responder
        </button>
      ) : (
        <div className="evaluacion-box">
          <h3>{feedback.valoracion}</h3>
          {feedback.comentarios.length > 0 && (
            <ul className="sugerencias-lista">
              {feedback.comentarios.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          )}
          <button className="btn-primario" onClick={siguienteRonda}>
            {ronda + 1 >= contraargumentos.length ? "Ver resumen" : "Siguiente contraargumento"}
          </button>
        </div>
      )}
    </div>
  );
}
