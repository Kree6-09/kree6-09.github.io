import { useMemo } from "react";
import { obtenerResumen } from "../utils/storage.js";

const MODOS = [
  {
    id: "quiz",
    titulo: "Test rápido",
    descripcion: "Preguntas de opción múltiple por área, con retroalimentación inmediata.",
    icono: "📝",
  },
  {
    id: "casos",
    titulo: "Simulador de casos",
    descripcion: "Analiza un caso por escrito y recibe una evaluación por rúbrica jurídica.",
    icono: "⚖️",
  },
  {
    id: "oral",
    titulo: "Práctica oral",
    descripcion: "Responde en voz alta usando el micrófono y recibe corrección hablada.",
    icono: "🎙️",
  },
  {
    id: "debate",
    titulo: "Modo debate",
    descripcion: "Defiende una postura frente a contraargumentos sucesivos.",
    icono: "🗣️",
  },
];

export default function Home({ onSeleccionar }) {
  const resumen = useMemo(() => obtenerResumen(), []);

  return (
    <div className="home">
      <section className="hero">
        <h1>Practica exámenes de derecho, sin barreras</h1>
        <p>
          Estrado es de acceso libre para todo público: no necesitas crear una cuenta ni iniciar sesión.
          Elige un modo para empezar a practicar derecho chileno.
        </p>
      </section>

      <section className="modos-grid">
        {MODOS.map((modo) => (
          <button key={modo.id} className="modo-card" onClick={() => onSeleccionar(modo.id)}>
            <span className="modo-icono" aria-hidden="true">
              {modo.icono}
            </span>
            <h2>{modo.titulo}</h2>
            <p>{modo.descripcion}</p>
          </button>
        ))}
      </section>

      {(resumen.quizzesRealizados > 0 || resumen.casosRealizados > 0 || resumen.practicasOrales > 0) && (
        <section className="resumen">
          <h3>Tu progreso en este navegador</h3>
          <div className="resumen-grid">
            {resumen.quizzesRealizados > 0 && (
              <div className="resumen-item">
                <strong>{resumen.aciertosQuiz}</strong> / {resumen.totalQuizPreguntas} respuestas correctas en tests
              </div>
            )}
            {resumen.promedioCasos !== null && (
              <div className="resumen-item">
                <strong>{resumen.promedioCasos}%</strong> promedio en casos analizados
              </div>
            )}
            {resumen.promedioOral !== null && (
              <div className="resumen-item">
                <strong>{resumen.promedioOral}%</strong> promedio en práctica oral
              </div>
            )}
            {resumen.debatesRealizados > 0 && (
              <div className="resumen-item">
                <strong>{resumen.debatesRealizados}</strong> debates completados
              </div>
            )}
          </div>
          <p className="resumen-nota">
            Este progreso se guarda solo en este navegador (sin cuentas). Si limpias los datos del sitio o
            cambias de dispositivo, se pierde.
          </p>
        </section>
      )}
    </div>
  );
}
