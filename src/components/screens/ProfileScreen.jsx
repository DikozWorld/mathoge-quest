import { TASKS } from "../../data/mockData";

const STAT_CONFIG = {
  algebra: {
    label: "Алгебра",
    icon: "🔮",
    color: "#7C3AED",
    tasks: TASKS.filter((t) => t.category === "algebra").map((t) => t.id),
  },
  geometry: {
    label: "Геометрия",
    icon: "📐",
    color: "#0EA5E9",
    tasks: TASKS.filter((t) => t.category === "geometry").map((t) => t.id),
  },
  apply: {
    label: "Применение",
    icon: "⚙️",
    color: "#10B981",
    tasks: TASKS.filter((t) => t.category === "apply").map((t) => t.id),
  },
};

function StatBar({ statKey, stat, completedTasks }) {
  const cfg = STAT_CONFIG[statKey];
  const doneCount = cfg.tasks.filter((id) => completedTasks.includes(id)).length;
  const totalCount = cfg.tasks.length;
  const pct = Math.round((doneCount / totalCount) * 100);
  const xpPct = Math.min(100, Math.round((stat.xp / ((stat.level + 1) * 50)) * 100));

  return (
    <div className="stat-row">
      <div className="stat-row-header">
        <span className="stat-row-icon">{cfg.icon}</span>
        <div className="stat-row-info">
          <span className="stat-row-label">{cfg.label}</span>
          <span className="stat-row-tasks">{doneCount}/{totalCount} задач</span>
        </div>
        <div className="stat-row-level" style={{ background: cfg.color }}>
          Ур. {stat.level}
        </div>
      </div>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${xpPct}%`, background: cfg.color }}
        />
      </div>
      <div className="stat-row-xp">{stat.xp} XP · {xpPct}% до следующего уровня</div>
    </div>
  );
}

export default function ProfileScreen({ state }) {
  const { player, stats, achievements, completedTasks } = state;
  const xpPct = Math.round((player.xp / player.xpToNext) * 100);

  return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">⚔️ Профиль героя</h1>
        <p className="screen-sub">Прокачивай характеристики, решая задачи ОГЭ</p>
      </div>

      <div className="profile-grid">
        {/* Character card */}
        <div className="card hero-card">
          <div className="hero-avatar">🧙</div>
          <div className="hero-name">{player.name}</div>
          <div className="hero-level-badge">УРОВЕНЬ {player.level}</div>
          <div className="hero-xp-label">{player.xp} / {player.xpToNext} XP</div>
          <div className="progress-track hero-track">
            <div className="progress-fill gold-fill" style={{ width: `${xpPct}%` }} />
          </div>
          <div className="hero-vitals">
            <div className="vital">
              <span>🔥</span>
              <span>{player.streak} дней стрик</span>
            </div>
            <div className="vital">
              <span>❤️</span>
              <span>{player.lives} жизни</span>
            </div>
            <div className="vital">
              <span>✅</span>
              <span>{completedTasks.length} задач решено</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="card">
          <h2 className="card-title">📊 Характеристики</h2>
          <div className="stats-list">
            {Object.entries(stats).map(([key, val]) => (
              <StatBar key={key} statKey={key} stat={val} completedTasks={completedTasks} />
            ))}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="card achievements-card">
        <h2 className="card-title">🏅 Достижения</h2>
        <div className="achievements-grid">
          {achievements.map((ach) => (
            <div key={ach.id} className={`achievement ${ach.unlocked ? "unlocked" : "locked"}`}>
              <div className="ach-icon">{ach.unlocked ? ach.icon : "🔒"}</div>
              <div className="ach-name">{ach.name}</div>
              <div className="ach-desc">{ach.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
