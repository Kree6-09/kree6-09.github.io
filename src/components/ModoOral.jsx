import { useEffect, useRef, useState } from "react";
import { CASOS } from "../data/casos.js";
import { evaluarConRubrica } from "../utils/grading.js";
import { registrarOral } from "../utils/storage.js";
import { crearReconocedor, hablar, soportaReconocimiento, soportaSintesis } from "../utils/speech.js";

export default function ModoOral({ onVolver }) {
  const [casoId, setCasoId] = useState(null);
  const [transcripcion, setTranscripcion] = useState("");
  const [escuchando, setEscuchando] = useState(false);
  const [errorMic, setErrorMic] = useState(null);
  const [evaluacion, setEvaluacion] = useState(null);
  const reconocedorRef = useRef(null);

  const caso = CASOS.find((c) => c.id === casoId);
  const hayReconocimiento = soportaReconocimiento();
  const haySintesis = soportaSintesis();

  useEffect(() => {
    return () => reconocedorRef.current?.stop();
  }, []);

  function escucharPregunta() {
    if (!caso) return;
    hablar(`${caso.hechos} ${caso.pregunta}`);
  }

  function iniciarGrabacion() {
    setErrorMic(null);
    const reconocedor = crearReconocedor({
      onResultado: (texto) => setTranscripcion((prev) => (prev ? `${prev} ${texto}` : texto)),
      onError: (err) => setErrorMic(err),
      onFin: () => setEscuchando(false),
    });
    if (!reconocedor) {
      setErrorMic("no-soportado");
      return;
    }
    reconocedorRef.current = reconocedor;
    setEscuchando(true);
    reconocedor.start();
  }

  function detenerGrabacion() {
    reconocedorRef.current?.stop();
    setEscuchando(false);
  }

  function evaluar() {
    if (!transcripcion.trim()) return;
    const resultado = evaluarConRubrica(transcripcion, caso.palabrasClave);
    setEvaluacion(resultado);
    registrarOral({ preguntaId: caso.id, porcentaje: resultado.porcentaje });
    if (haySintesis) {
      hablar(`Obtuviste ${resultado.porcentaje} por ciento. ${resultado.nivel}.`);
    }
  }

  function elegirOtro() {
    setCasoId(null);
    setTranscripcion("");
    setEvaluacion(null);
    setErrorMic(null);
  }

  if (!caso) {
    return (
      <div className="pantalla">
        <button className="link-volver" onClick={onVolver}>
          ← Volver
        </button>
        <h2>Práctica oral: elige una pregunta</h2>
        {!hayReconocimiento && (
          <p className="aviso-compatibilidad">
            Tu navegador no soporta reconocimiento de voz. Podrás escribir tu respuesta como alternativa.
          </p>
        )}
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
      <button className="link-volver" onClick={elegirOtro}>
        ← Elegir otra pregunta
      </button>
      <h2>{caso.titulo}</h2>
      <p className="caso-hechos">{caso.hechos}</p>
      <p className="caso-pregunta">
        <strong>Pregunta:</strong> {caso.pregunta}
      </p>

      {haySintesis && (
        <button className="btn-secundario" onClick={escucharPregunta}>
          🔊 Escuchar pregunta
        </button>
      )}

      <div className="grabacion-controles">
        {hayReconocimiento ? (
          !escuchando ? (
            <button className="btn-primario" onClick={iniciarGrabacion} disabled={!!evaluacion}>
              🎙️ Grabar respuesta
            </button>
          ) : (
            <button className="btn-primario btn-grabando" onClick={detenerGrabacion}>
              ⏹ Detener grabación
            </button>
          )
        ) : (
          <p className="aviso-compatibilidad">Reconocimiento de voz no disponible: escribe tu respuesta abajo.</p>
        )}
      </div>

      {errorMic && errorMic !== "no-soportado" && (
        <p className="aviso-error">No se pudo usar el micrófono ({errorMic}). Puedes escribir tu respuesta.</p>
      )}

      <textarea
        className="textarea-analisis"
        rows={6}
        placeholder="Tu respuesta transcrita aparecerá aquí. También puedes escribirla directamente."
        value={transcripcion}
        onChange={(e) => setTranscripcion(e.target.value)}
        disabled={!!evaluacion}
      />

      {!evaluacion ? (
        <button className="btn-primario" onClick={evaluar} disabled={!transcripcion.trim()}>
          Evaluar mi respuesta
        </button>
      ) : (
        <div className="evaluacion-box">
          <h3>
            {evaluacion.porcentaje}% — {evaluacion.nivel}
          </h3>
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
          <button className="btn-secundario" onClick={elegirOtro}>
            Practicar otra pregunta
          </button>
        </div>
      )}
    </div>
  );
}
