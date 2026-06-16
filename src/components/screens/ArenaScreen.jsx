import { useState, useEffect, useRef } from "react";
import { ARENA_QUESTIONS } from "../../data/mockData";

const DUEL_TIME = 180;

function pickRandom(n) {
  const shuffled = [...ARENA_QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

export default function ArenaScreen({ gainXP }) {
  const [phase, setPhase] = useState("lobby"); // lobby | finding | battle | result
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(DUEL_TIME);
  const [opponentProgress, setOpponentProgress] = useState(0);
  const [score, setScore] = useState({ me: 0, opponent: 0 });
  const [feedback, setFeedback] = useState(null);
  const timerRef = useRef(null);
  const opponentRef = useRef(null);

  function startSearch() {
    setPhase("finding");
    setTimeout(() => {
      const qs = pickRandom(3);
      setQuestions(qs);
      setAnswers([]);
      setCurrent(0);
      setTimeLeft(DUEL_TIME);
      setOpponentProgress(0);
      setScore({ me: 0, opponent: 0 });
      setFeedback(null);
      setInput("");
      setPhase("battle");
    }, 2000);
  }

  useEffect(() => {
    if (phase !== "battle") return;

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(timerRef.current); endDuel(); return 0; }
        return t - 1;
      });
    }, 1000);

    opponentRef.current = setInterval(() => {
      setOpponentProgress((p) => {
        const next = Math.min(questions.length, p + (Math.random() > 0.6 ? 1 : 0));
        return next;
      });
    }, 3000);

    return () => {
      clearInterval(timerRef.current);
      clearInterval(opponentRef.current);
    };
  }, [phase]);

  function handleSubmit() {
    if (!questions[current]) return;
    const q = questions[current];
    const userAns = input.trim().toLowerCase().replace(/\s/g, "");
    const correct = q.answer.toLowerCase().replace(/\s/g, "");
    const isCorrect = userAns === correct;

    setFeedback(isCorrect ? "correct" : "wrong");
    if (isCorrect) setScore((s) => ({ ...s, me: s.me + 1 }));

    setTimeout(() => {
      setFeedback(null);
      setInput("");
      if (current + 1 >= questions.length) {
        clearInterval(timerRef.current);
        clearInterval(opponentRef.current);
        endDuel();
      } else {
        setCurrent((c) => c + 1);
      }
    }, 800);
  }

  function endDuel() {
    const oppFinal = Math.floor(Math.random() * (questions.length + 1));
    setOpponentProgress(oppFinal);
    setScore((s) => ({ ...s, opponent: oppFinal }));
    setPhase("result");
  }

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  if (phase === "lobby") return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">🏟️ Арена дуэлей</h1>
        <p className="screen-sub">Сразись с соперником в математическом поединке</p>
      </div>
      <div className="arena-lobby">
        <div className="lobby-card">
          <div className="lobby-icon">⚔️</div>
          <h2 className="lobby-title">Быстрый матч</h2>
          <p className="lobby-desc">3 задачи · 3 минуты · Кто быстрее?</p>
          <div className="lobby-rules">
            <div className="rule-item">⚡ Отвечай как можно быстрее</div>
            <div className="rule-item">🎯 За каждый верный ответ +1 очко</div>
            <div className="rule-item">🏆 Победитель получает XP</div>
          </div>
          <button className="btn btn-primary btn-lg arena-btn" onClick={startSearch}>
            🔍 Найти соперника
          </button>
        </div>
      </div>
    </div>
  );

  if (phase === "finding") return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">🏟️ Арена дуэлей</h1>
      </div>
      <div className="finding-screen">
        <div className="finding-spinner">⚔️</div>
        <div className="finding-text">Ищем соперника...</div>
        <div className="finding-dots"><span />  <span />  <span /></div>
      </div>
    </div>
  );

  if (phase === "result") {
    const won = score.me > score.opponent;
    const tie = score.me === score.opponent;
    return (
      <div className="screen">
        <div className="screen-header">
          <h1 className="screen-title">🏟️ Результаты дуэли</h1>
        </div>
        <div className="result-screen">
          <div className={`result-banner ${won ? "win" : tie ? "tie" : "loss"}`}>
            {won ? "🏆 Победа!" : tie ? "🤝 Ничья!" : "💔 Поражение"}
          </div>
          <div className="scoreboard">
            <div className="score-col">
              <div className="score-name">Ты</div>
              <div className="score-val">{score.me}</div>
            </div>
            <div className="score-sep">VS</div>
            <div className="score-col">
              <div className="score-name">Соперник</div>
              <div className="score-val">{score.opponent}</div>
            </div>
          </div>
          {won && <div className="xp-reward">+{score.me * 30} XP за победу!</div>}
          <button className="btn btn-primary" onClick={() => { gainXP(won ? score.me * 30 : 10); setPhase("lobby"); }}>
            Играть снова
          </button>
        </div>
      </div>
    );
  }

  const q = questions[current];
  const timeColor = timeLeft < 30 ? "#EF4444" : timeLeft < 60 ? "#F59E0B" : "#10B981";

  return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">🏟️ Дуэль!</h1>
      </div>

      <div className="battle-layout">
        <div className="timer-bar">
          <span className="timer-label">⏱</span>
          <div className="timer-track">
            <div className="timer-fill" style={{ width: `${(timeLeft / DUEL_TIME) * 100}%`, background: timeColor }} />
          </div>
          <span className="timer-val" style={{ color: timeColor }}>{fmt(timeLeft)}</span>
        </div>

        <div className="progress-bars">
          <div className="player-progress">
            <span>Ты ({score.me}/3)</span>
            <div className="mini-track">
              {questions.map((_, i) => (
                <div key={i} className={`mini-seg ${i < current ? "done" : i === current ? "active" : ""}`} />
              ))}
            </div>
          </div>
          <div className="player-progress opp">
            <span>Соперник ({opponentProgress}/3)</span>
            <div className="mini-track">
              {questions.map((_, i) => (
                <div key={i} className={`mini-seg ${i < opponentProgress ? "done opp-done" : ""}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="arena-question-card">
          <div className="arena-q-num">Задача {current + 1} / {questions.length}</div>
          <div className="arena-question">{q?.question}</div>
          {feedback === "correct" && <div className="feedback-msg correct">✅ Верно!</div>}
          {feedback === "wrong" && <div className="feedback-msg wrong">❌ Неверно</div>}
          <div className="battle-input-row">
            <input
              className="battle-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="Ответ..."
              disabled={!!feedback}
              autoFocus
            />
            <button className="btn btn-primary" onClick={handleSubmit} disabled={!!feedback}>
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
