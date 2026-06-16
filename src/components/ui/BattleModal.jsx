import { useState } from "react";
import { ARENA_QUESTIONS } from "../../data/mockData";

const BATTLE_QUESTIONS = {
  1: { question: "Вычислите: 125 ÷ 5 + 3 × 7", answer: "46" },
  2: { question: "Округлите 3.567 до десятых", answer: "3.6" },
  3: { question: "Вычислите: 2³ + 3²", answer: "17" },
  4: { question: "Запишите 0.00045 в стандартном виде: 4.5 × 10^?", answer: "-4" },
  5: { question: "Найдите 15% от 200", answer: "30" },
  6: { question: "Вычислите: 2/3 + 1/6", answer: "5/6" },
  9: { question: "Решите: 5x - 3 = 22", answer: "5" },
  default: { question: "Вычислите: 2² + 3² + 4²", answer: "29" },
};

export default function BattleModal({ task, onClose, onComplete, gainXP }) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState(0);

  const q = BATTLE_QUESTIONS[task.id] || {
    ...BATTLE_QUESTIONS.default,
    question: `[Задание №${task.id}] ${task.description}. Ответ: 42`,
    answer: "42",
  };

  function handleSubmit() {
    const userAns = answer.trim().toLowerCase().replace(/\s/g, "");
    const correct = q.answer.toLowerCase().replace(/\s/g, "");
    if (userAns === correct) {
      setResult("correct");
      gainXP(50);
    } else {
      setAttempts((a) => a + 1);
      setResult("wrong");
    }
  }

  function handleComplete() {
    onComplete();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal battle-modal" onClick={(e) => e.stopPropagation()}>
        <div className="battle-header">
          <span className="battle-badge">⚔️ Задание №{task.id}</span>
          <span className="battle-topic">{task.title}</span>
        </div>

        <div className="battle-question">{q.question}</div>

        {result === "correct" ? (
          <div className="battle-result correct">
            <div className="result-icon">🎉</div>
            <div className="result-text">Правильно! +50 XP</div>
            <button className="btn btn-primary" onClick={handleComplete}>Далее</button>
          </div>
        ) : (
          <>
            {result === "wrong" && (
              <div className="battle-wrong">
                ❌ Неверно! Попытка {attempts}/3
                {attempts >= 2 && <div className="hint">💡 Подсказка: {q.answer}</div>}
              </div>
            )}
            <div className="battle-input-row">
              <input
                className="battle-input"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Введи ответ..."
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                autoFocus
              />
              <button className="btn btn-primary" onClick={handleSubmit}>Проверить</button>
            </div>
            {attempts >= 3 && (
              <button className="btn btn-ghost" onClick={handleComplete}>
                Пропустить задание
              </button>
            )}
          </>
        )}

        <button className="modal-close" onClick={onClose}>✕</button>
      </div>
    </div>
  );
}
