import { useState } from "react";
import { BOSSES } from "../../data/mockData";

function BossCard({ boss, completedTasks, defeated, onFight }) {
  const isUnlocked = boss.unlockAfter.every((id) => completedTasks.includes(id));

  return (
    <div className={`boss-card ${defeated ? "defeated" : isUnlocked ? "available" : "locked"}`}>
      <div className="boss-header" style={{ borderColor: boss.color }}>
        <div className="boss-emoji">{boss.emoji}</div>
        <div className="boss-info">
          <div className="boss-name" style={{ color: boss.color }}>{boss.name}</div>
          <div className="boss-topic">{boss.description}</div>
          <div className="boss-topic-tag">Тема: {boss.topic}</div>
        </div>
        <div className={`boss-status-badge ${defeated ? "badge-done" : isUnlocked ? "badge-open" : "badge-lock"}`}>
          {defeated ? "Повержен" : isUnlocked ? "Доступен" : "Закрыт"}
        </div>
      </div>

      {!isUnlocked && (
        <div className="boss-unlock-hint">
          🔒 Пройди задания: {boss.unlockAfter.join(", ")}
        </div>
      )}

      {isUnlocked && !defeated && (
        <div className="boss-preview">
          <div className="boss-hp-label">HP Босса</div>
          <div className="boss-hp-track">
            {Array.from({ length: boss.hp }).map((_, i) => (
              <div key={i} className="boss-hp-segment filled" style={{ background: boss.color }} />
            ))}
          </div>
          <button className="btn btn-danger boss-btn" onClick={onFight}>
            ⚔️ Сразиться!
          </button>
        </div>
      )}

      {defeated && (
        <div className="boss-defeated-msg">
          💀 Этот босс уже повержен! +150 XP получено.
        </div>
      )}
    </div>
  );
}

function BossBattle({ boss, onVictory, onDefeat, onClose }) {
  const [hp, setHp] = useState(boss.hp);
  const [lives, setLives] = useState(3);
  const [qIdx, setQIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [ended, setEnded] = useState(false);
  const [won, setWon] = useState(false);

  const q = boss.questions[qIdx % boss.questions.length];

  function handleAnswer() {
    const userAns = answer.trim().toLowerCase();
    const correct = q.answer.toLowerCase();

    if (userAns === correct) {
      const newHp = hp - 1;
      setHp(newHp);
      setFeedback("correct");
      if (newHp <= 0) {
        setEnded(true);
        setWon(true);
        onVictory(boss.id);
      } else {
        setTimeout(() => { setFeedback(null); setAnswer(""); setQIdx((i) => i + 1); }, 1000);
      }
    } else {
      const newLives = lives - 1;
      setLives(newLives);
      setFeedback("wrong");
      if (newLives <= 0) {
        setEnded(true);
        setWon(false);
        onDefeat();
      } else {
        setTimeout(() => { setFeedback(null); setAnswer(""); }, 800);
      }
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal boss-battle-modal">
        <div className="battle-ui">
          {/* Boss HP */}
          <div className="boss-battle-header">
            <span className="boss-battle-emoji">{boss.emoji}</span>
            <div className="boss-battle-name" style={{ color: boss.color }}>{boss.name}</div>
          </div>
          <div className="hp-row">
            <span className="hp-label">HP:</span>
            {Array.from({ length: boss.hp }).map((_, i) => (
              <div key={i} className={`hp-seg ${i < hp ? "hp-alive" : "hp-dead"}`}
                style={i < hp ? { background: boss.color } : {}} />
            ))}
          </div>

          {/* Player lives */}
          <div className="lives-row">
            <span className="lives-label">Жизни:</span>
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className="life-icon">{i < lives ? "❤️" : "🖤"}</span>
            ))}
          </div>

          {ended ? (
            <div className="battle-end">
              {won ? (
                <>
                  <div className="win-icon">🏆</div>
                  <div className="win-text">Победа! +150 XP</div>
                </>
              ) : (
                <>
                  <div className="lose-icon">💔</div>
                  <div className="lose-text">Поражение... Попробуй ещё!</div>
                </>
              )}
              <button className="btn btn-primary" onClick={onClose}>Выйти из логова</button>
            </div>
          ) : (
            <>
              <div className="boss-question">{q.question}</div>
              {feedback === "correct" && <div className="battle-feedback correct">✅ Удар по боссу!</div>}
              {feedback === "wrong" && <div className="battle-feedback wrong">💥 Босс атакует!</div>}
              <div className="battle-input-row">
                <input
                  className="battle-input"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Твой ответ..."
                  onKeyDown={(e) => e.key === "Enter" && handleAnswer()}
                  disabled={!!feedback}
                />
                <button className="btn btn-danger" onClick={handleAnswer} disabled={!!feedback}>
                  Атака!
                </button>
              </div>
            </>
          )}
        </div>
        <button className="modal-close" onClick={onClose}>✕</button>
      </div>
    </div>
  );
}

export default function BossScreen({ completedTasks, bossProgress, defeatBoss, loseLife }) {
  const [fightingBoss, setFightingBoss] = useState(null);

  return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">💀 Логово Боссов</h1>
        <p className="screen-sub">Победи боссов, чтобы доказать свои навыки</p>
      </div>

      <div className="bosses-grid">
        {BOSSES.map((boss) => (
          <BossCard
            key={boss.id}
            boss={boss}
            completedTasks={completedTasks}
            defeated={bossProgress[boss.id]?.defeated}
            onFight={() => setFightingBoss(boss)}
          />
        ))}
      </div>

      {fightingBoss && (
        <BossBattle
          boss={fightingBoss}
          onVictory={(id) => defeatBoss(id)}
          onDefeat={loseLife}
          onClose={() => setFightingBoss(null)}
        />
      )}
    </div>
  );
}
