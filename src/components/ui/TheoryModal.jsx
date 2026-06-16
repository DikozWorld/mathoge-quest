import { useState } from "react";
import { THEORY_SLIDES } from "../../data/mockData";

export default function TheoryModal({ taskId, taskTitle, onClose, onComplete }) {
  const slides = THEORY_SLIDES[taskId] || [];
  const [slideIdx, setSlideIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [allDone, setAllDone] = useState(false);

  if (!slides.length) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <h2>📜 Теория скоро появится!</h2>
          <p className="modal-sub">Раздел в разработке. Пробуй другие задания!</p>
          <button className="btn btn-primary" onClick={onClose}>Закрыть</button>
        </div>
      </div>
    );
  }

  const slide = slides[slideIdx];
  const progress = Math.round(((slideIdx + 1) / slides.length) * 100);

  function handleAnswer(idx) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    setCorrect(idx === slide.correct);
  }

  function handleNext() {
    if (slideIdx + 1 >= slides.length) {
      setAllDone(true);
      onComplete?.();
    } else {
      setSlideIdx((i) => i + 1);
      setSelected(null);
      setAnswered(false);
      setCorrect(null);
    }
  }

  if (allDone) {
    return (
      <div className="modal-overlay">
        <div className="modal completion-modal">
          <div className="completion-icon">🎉</div>
          <h2 className="completion-title">Свиток прочитан!</h2>
          <p className="completion-sub">Ты изучил тему «{taskTitle}»</p>
          <div className="completion-reward">+50 XP получено!</div>
          <button className="btn btn-primary" onClick={onClose}>Продолжить</button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal theory-modal" onClick={(e) => e.stopPropagation()}>
        {/* Progress bar */}
        <div className="theory-progress">
          <div className="progress-track">
            <div className="progress-fill gold-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="theory-progress-label">{slideIdx + 1} / {slides.length}</span>
        </div>

        {slide.type === "theory" ? (
          <div className="theory-slide">
            <div className="slide-icon">📖</div>
            <h3 className="slide-title">{slide.title}</h3>
            <p className="slide-content">{slide.content}</p>
            {slide.formula && (
              <div className="formula-block">
                <code className="formula">{slide.formula}</code>
              </div>
            )}
            <button className="btn btn-primary slide-next" onClick={handleNext}>
              Понятно! Далее →
            </button>
          </div>
        ) : (
          <div className="question-slide">
            <div className="slide-icon">❓</div>
            <h3 className="slide-question">{slide.question}</h3>
            <div className="options-grid">
              {slide.options.map((opt, idx) => {
                let cls = "option";
                if (answered) {
                  if (idx === slide.correct) cls += " correct";
                  else if (idx === selected && !correct) cls += " wrong";
                } else if (idx === selected) cls += " selected";
                return (
                  <button key={idx} className={cls} onClick={() => handleAnswer(idx)}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className={`explanation ${correct ? "exp-correct" : "exp-wrong"}`}>
                {correct ? "✅ Верно! " : "❌ Неверно. "}
                {slide.explanation}
              </div>
            )}
            {answered && (
              <button className="btn btn-primary slide-next" onClick={handleNext}>
                {slideIdx + 1 < slides.length ? "Далее →" : "Завершить"}
              </button>
            )}
          </div>
        )}

        <button className="modal-close" onClick={onClose}>✕</button>
      </div>
    </div>
  );
}
