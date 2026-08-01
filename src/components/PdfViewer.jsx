import { useEffect, useMemo, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

function OutlineTree({ items, onNavigate }) {
  return (
    <ul className="outline-tree">
      {items.map((item, i) => (
        <li key={i}>
          <button className="outline-item" onClick={() => onNavigate(item)}>
            {item.title}
          </button>
          {item.items && item.items.length > 0 && (
            <OutlineTree items={item.items} onNavigate={onNavigate} />
          )}
        </li>
      ))}
    </ul>
  );
}

export default function PdfViewer({ url, sourceLabel }) {
  const canvasRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [scale, setScale] = useState(1.15);
  const [outline, setOutline] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rendering, setRendering] = useState(false);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const searchIdRef = useRef(0);
  const pageTextCache = useRef(new Map());
  const renderTaskRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    setPdfDoc(null);
    pageTextCache.current = new Map();

    pdfjsLib
      .getDocument({ url, useSystemFonts: true })
      .promise.then(async (doc) => {
        if (cancelled) return;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setPageNum(1);
        setPageInput("1");
        try {
          const outlineData = await doc.getOutline();
          if (!cancelled) setOutline(outlineData);
        } catch {
          if (!cancelled) setOutline(null);
        }
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err?.message || "No se pudo cargar el documento.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  useEffect(() => {
    if (!pdfDoc) return;
    let cancelled = false;

    async function renderPage() {
      setRendering(true);
      const page = await pdfDoc.getPage(pageNum);
      if (cancelled) return;
      const viewport = page.getViewport({ scale });
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
      }
      const task = page.render({ canvasContext: ctx, viewport });
      renderTaskRef.current = task;
      try {
        await task.promise;
      } catch (err) {
        if (err?.name !== "RenderingCancelledException") throw err;
      } finally {
        if (!cancelled) setRendering(false);
      }
    }

    renderPage();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, pageNum, scale]);

  const goToPage = (n) => {
    if (!numPages) return;
    const clamped = Math.min(Math.max(1, n), numPages);
    setPageNum(clamped);
    setPageInput(String(clamped));
  };

  const handlePageInputSubmit = (e) => {
    e.preventDefault();
    const n = parseInt(pageInput, 10);
    if (!Number.isNaN(n)) goToPage(n);
  };

  const resolveOutlineDest = async (item) => {
    if (!pdfDoc) return;
    try {
      let dest = item.dest;
      if (typeof dest === "string") {
        dest = await pdfDoc.getDestination(dest);
      }
      if (Array.isArray(dest)) {
        const pageIndex = await pdfDoc.getPageIndex(dest[0]);
        goToPage(pageIndex + 1);
      }
    } catch {
      // Ignore unresolved destinations (some PDFs use non-standard links).
    }
  };

  const getPageText = async (n) => {
    if (pageTextCache.current.has(n)) return pageTextCache.current.get(n);
    const page = await pdfDoc.getPage(n);
    const content = await page.getTextContent();
    const text = content.items.map((it) => it.str).join(" ");
    pageTextCache.current.set(n, text);
    return text;
  };

  const runSearch = async (e) => {
    e.preventDefault();
    if (!pdfDoc || !query.trim()) return;
    const myId = ++searchIdRef.current;
    setSearching(true);
    setResults([]);
    const needle = query.trim().toLowerCase();
    const found = [];
    for (let n = 1; n <= numPages; n++) {
      if (searchIdRef.current !== myId) return;
      const text = await getPageText(n);
      const idx = text.toLowerCase().indexOf(needle);
      if (idx !== -1) {
        const start = Math.max(0, idx - 40);
        const snippet = `${start > 0 ? "…" : ""}${text.slice(start, idx + needle.length + 60)}…`;
        found.push({ page: n, snippet });
        if (found.length >= 40) break;
      }
    }
    if (searchIdRef.current === myId) {
      setResults(found);
      setSearching(false);
    }
  };

  const hasOutline = useMemo(() => outline && outline.length > 0, [outline]);

  if (loadError) {
    return (
      <div className="pdf-error">
        <p>No se pudo cargar el documento oficial para lectura en línea.</p>
        <p className="pdf-error-detail">{loadError}</p>
        <a className="btn" href={url} target="_blank" rel="noopener noreferrer">
          Abrir el PDF oficial en una pestaña nueva
        </a>
      </div>
    );
  }

  return (
    <div className="pdf-viewer">
      <aside className="pdf-sidebar">
        <form className="pdf-search" onSubmit={runSearch}>
          <input
            type="search"
            placeholder="Buscar palabra o artículo…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" disabled={!pdfDoc || searching}>
            {searching ? "Buscando…" : "Buscar"}
          </button>
        </form>

        {results.length > 0 && (
          <ul className="pdf-results">
            {results.map((r, i) => (
              <li key={i}>
                <button onClick={() => goToPage(r.page)}>
                  <strong>Pág. {r.page}</strong>
                  <span>{r.snippet}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {hasOutline && (
          <div className="pdf-outline">
            <h3>Índice del documento</h3>
            <OutlineTree items={outline} onNavigate={resolveOutlineDest} />
          </div>
        )}
        {!loading && !hasOutline && (
          <p className="pdf-outline-empty">
            Este documento no trae un índice incorporado. Usa el buscador o navega por
            página.
          </p>
        )}
      </aside>

      <div className="pdf-main">
        <div className="pdf-toolbar">
          <button onClick={() => goToPage(pageNum - 1)} disabled={pageNum <= 1}>
            ◀
          </button>
          <form onSubmit={handlePageInputSubmit} className="pdf-page-input">
            <input
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              inputMode="numeric"
            />
            <span>/ {numPages || "…"}</span>
          </form>
          <button onClick={() => goToPage(pageNum + 1)} disabled={pageNum >= numPages}>
            ▶
          </button>
          <div className="pdf-zoom">
            <button onClick={() => setScale((s) => Math.max(0.6, s - 0.15))}>−</button>
            <button onClick={() => setScale((s) => Math.min(2.5, s + 0.15))}>+</button>
          </div>
          {sourceLabel && (
            <a className="pdf-source-link" href={url} target="_blank" rel="noopener noreferrer">
              {sourceLabel}
            </a>
          )}
        </div>

        <div className="pdf-canvas-wrap">
          {loading && <p className="pdf-loading">Cargando documento oficial…</p>}
          <canvas ref={canvasRef} className={rendering ? "pdf-canvas rendering" : "pdf-canvas"} />
        </div>
      </div>
    </div>
  );
}
