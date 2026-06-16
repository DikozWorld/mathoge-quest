export default function Header({ player }) {
  const xpPercent = Math.round((player.xp / player.xpToNext) * 100);

  return (
    <header className="header">
      <div className="header-logo">
        <span className="logo-icon">⚔️</span>
        <span className="logo-text">MathOGE<span className="logo-accent"> Quest</span></span>
      </div>

      <div className="header-stats">
        <div className="stat-chip streak">
          <span className="stat-icon">🔥</span>
          <span className="stat-val">{player.streak}</span>
          <span className="stat-label">стрик</span>
        </div>

        <div className="stat-chip xp-chip">
          <div className="xp-info">
            <span className="stat-icon">💎</span>
            <span className="stat-val">{player.xp}</span>
            <span className="stat-label">/ {player.xpToNext} XP</span>
          </div>
          <div className="xp-bar">
            <div className="xp-fill" style={{ width: `${xpPercent}%` }} />
          </div>
        </div>

        <div className="stat-chip player-chip">
          <div className="player-avatar">{player.name[0]}</div>
          <div>
            <div className="player-name">{player.name}</div>
            <div className="player-level">Уровень {player.level}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
