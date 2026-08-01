import PdfViewer from "./PdfViewer.jsx";
import { BCN_LEYCHILE_URL, PDF_CONSTITUCION_URL } from "../data/fuentesOficiales.js";

export default function ConstitucionView() {
  return (
    <section className="view">
      <header className="view-header">
        <h2>Constitución Política de la República</h2>
        <p>
          Texto oficial servido directamente desde el documento publicado por el Congreso
          Nacional, para evitar errores de transcripción. Usa el buscador o el índice para
          encontrar un capítulo o artículo.
        </p>
        <p className="fuente-oficial">
          Fuente:{" "}
          <a href={PDF_CONSTITUCION_URL} target="_blank" rel="noopener noreferrer">
            camara.cl
          </a>{" "}
          · Texto refundido en{" "}
          <a href={BCN_LEYCHILE_URL} target="_blank" rel="noopener noreferrer">
            Ley Chile (BCN)
          </a>
        </p>
      </header>
      <PdfViewer url={PDF_CONSTITUCION_URL} sourceLabel="Abrir PDF oficial ↗" />
    </section>
  );
}
