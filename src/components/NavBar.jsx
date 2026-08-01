const TABS = [
  { id: "inicio", label: "Inicio" },
  { id: "constitucion", label: "Constitución" },
  { id: "reformas", label: "Reformas" },
  { id: "reglamentos", label: "Reglamentos" },
];

export default function NavBar({ route, onNavigate }) {
  return (
    <nav className="navbar">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={route === tab.id ? "nav-tab active" : "nav-tab"}
          onClick={() => onNavigate(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
