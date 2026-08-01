import { Suspense, lazy } from "react";
import { useHashRoute } from "./router/useHashRoute.js";
import NavBar from "./components/NavBar.jsx";
import Home from "./components/Home.jsx";
import ReformasView from "./components/ReformasView.jsx";
import ReglamentosView from "./components/ReglamentosView.jsx";
import InstallButton from "./components/InstallButton.jsx";
import OfflineBadge from "./components/OfflineBadge.jsx";

const ConstitucionView = lazy(() => import("./components/ConstitucionView.jsx"));

export default function App() {
  const [route, navigate] = useHashRoute();

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <img src="/estrado-icon.svg" alt="" width="32" height="32" />
          <span>Constitución de Chile</span>
        </div>
        <div className="header-actions">
          <OfflineBadge />
          <InstallButton />
        </div>
      </header>

      <NavBar route={route} onNavigate={navigate} />

      <main className="app-main">
        {route === "constitucion" && (
          <Suspense fallback={<p className="pdf-loading">Cargando lector…</p>}>
            <ConstitucionView />
          </Suspense>
        )}
        {route === "reformas" && <ReformasView />}
        {route === "reglamentos" && <ReglamentosView />}
        {route !== "constitucion" && route !== "reformas" && route !== "reglamentos" && (
          <Home onNavigate={navigate} />
        )}
      </main>

      <footer className="app-footer">
        <p>Estrado · Recurso educativo, no reemplaza el texto oficial.</p>
      </footer>
    </div>
  );
}
