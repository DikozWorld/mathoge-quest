const NAV_ITEMS = [
  { id: "profile", icon: "⚔️", label: "Профиль" },
  { id: "map", icon: "🗺️", label: "Карта заданий" },
  { id: "quest", icon: "⚡", label: "Быстрый квест" },
  { id: "arena", icon: "🏟️", label: "Арена дуэлей" },
  { id: "boss", icon: "💀", label: "Логово боссов" },
  { id: "builder", icon: "📋", label: "Конструктор" },
  { id: "news", icon: "📰", label: "Новости" },
];

export default function Sidebar({ current, onNavigate }) {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${current === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {current === item.id && <span className="nav-active-bar" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-tip">💡 Учись 15 минут в день!</div>
      </div>
    </aside>
  );
}
