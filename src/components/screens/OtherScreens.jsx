import { useState } from "react";
import { ARENA_QUESTIONS } from "../../data/mockData";

export function QuickQuestScreen({ gainXP, completeTask }) {
  const [phase, setPhase] = useState("idle");
  const [qIdx, setQIdx] = useState(0);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const questions = ARENA_QUESTIONS.slice(0, 3);

  function start() { setPhase("playing"); setQIdx(0); setScore(0); setInput(""); setFeedback(null); }

  function submit() {
    const q = questions[qIdx];
    const correct = input.trim().toLowerCase() === q.answer.toLowerCase();
    setFeedback(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);
    setTimeout(() => {
      setFeedback(null);
      setInput("");
      if (qIdx + 1 >= questions.length) { gainXP(score * 20 + 20); setPhase("done"); }
      else setQIdx((i) => i + 1);
    }, 900);
  }

  if (phase === "idle") return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">⚡ Быстрый квест</h1>
        <p className="screen-sub">3 задачи, без таймера, просто потренируйся</p>
      </div>
      <div className="quick-idle">
        <div className="quick-icon">⚡</div>
        <p>Разминка для мозга — 3 случайные задачи ОГЭ</p>
        <button className="btn btn-primary btn-lg" onClick={start}>Начать квест</button>
      </div>
    </div>
  );

  if (phase === "done") return (
    <div className="screen">
      <div className="screen-header"><h1 className="screen-title">⚡ Квест завершён!</h1></div>
      <div className="quick-done">
        <div className="quick-score-icon">🎯</div>
        <div className="quick-score">{score} / {questions.length} верных</div>
        <div className="quick-xp">+{score * 20 + 20} XP</div>
        <button className="btn btn-primary" onClick={() => setPhase("idle")}>Ещё раз</button>
      </div>
    </div>
  );

  const q = questions[qIdx];
  return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">⚡ Быстрый квест</h1>
        <p className="screen-sub">Задача {qIdx + 1} из {questions.length}</p>
      </div>
      <div className="quick-question-card">
        <div className="arena-question">{q.question}</div>
        {q.hint && <div className="quest-hint">💡 Подсказка: {q.hint}</div>}
        {feedback === "correct" && <div className="feedback-msg correct">✅ Верно!</div>}
        {feedback === "wrong" && <div className="feedback-msg wrong">❌ Неверно. Правильный ответ: {q.answer}</div>}
        <div className="battle-input-row">
          <input className="battle-input" value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()} placeholder="Твой ответ..." disabled={!!feedback} autoFocus />
          <button className="btn btn-primary" onClick={submit} disabled={!!feedback}>✓</button>
        </div>
      </div>
    </div>
  );
}

export function BuilderScreen() {
  return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">📋 Конструктор вариантов</h1>
        <p className="screen-sub">Создай свой вариант ОГЭ для тренировки</p>
      </div>
      <div className="coming-soon">
        <div className="cs-icon">🔨</div>
        <h2 className="cs-title">В разработке</h2>
        <p className="cs-desc">Скоро ты сможешь собирать собственные варианты из любых заданий ОГЭ</p>
        <div className="cs-features">
          <div className="cs-feat">📝 Выбирай задания из 25 тем</div>
          <div className="cs-feat">⏱️ Устанавливай ограничение времени</div>
          <div className="cs-feat">🔗 Делись с друзьями</div>
        </div>
      </div>
    </div>
  );
}

export function NewsScreen() {
  const NEWS = [
    { date: "15 июня", icon: "🆕", title: "Добавлено Логово Боссов!", body: "Теперь можно сразиться с боссами после прохождения ключевых тем." },
    { date: "10 июня", icon: "⚔️", title: "Арена дуэлей запущена", body: "Соревнуйся с другими учениками в режиме реального времени." },
    { date: "5 июня", icon: "📚", title: "Добавлена теория по дробям", body: "Интерактивные слайды с объяснением и мини-тестами для задания №6." },
  ];
  return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">📰 Новости</h1>
        <p className="screen-sub">Обновления платформы MathOGE Quest</p>
      </div>
      <div className="news-list">
        {NEWS.map((n, i) => (
          <div key={i} className="news-card">
            <div className="news-icon">{n.icon}</div>
            <div className="news-content">
              <div className="news-meta">{n.date}</div>
              <div className="news-title">{n.title}</div>
              <div className="news-body">{n.body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
