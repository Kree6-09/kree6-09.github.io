import { useEffect, useState } from "react";

function readHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  return raw.length > 0 ? raw : "inicio";
}

/** Minimal hash router: keeps the current view in the URL so it survives
 * reloads and works as a PWA start_url without pulling in a router dep. */
export function useHashRoute() {
  const [route, setRoute] = useState(readHash);

  useEffect(() => {
    const onHashChange = () => setRoute(readHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (next) => {
    if (window.location.hash !== `#/${next}`) {
      window.location.hash = `/${next}`;
    } else {
      setRoute(next);
    }
  };

  return [route, navigate];
}
