import { useState } from "react";
import { TASKS } from "../../data/mockData";
import TheoryModal from "../ui/TheoryModal";
import BattleModal from "../ui/BattleModal";

const CATEGORY_COLOR = {
  apply: "#10B981",
  algebra: "#7C3AED",
  geometry: "#0EA5E9",
};

const CATEGORY_LABEL = {
  apply: "Применение",
  algebra: "Алгебра",
  geometry: "Геометрия",
};

function TaskNode({ task, completed, unlocked, onClick }) {
  const color = CATEGORY_COLOR[task.category];
  const status = completed ? "done" : unlocked ? "open" : "locked";

  return (
    <div className={`task-node ${status}`} onClick={unlocked ? onClick : undefined}>
      <div className="node-circle" style={completed ? { background: color, borderColor: color } : {}}>
        {completed ? "✓" : unlocked ? task.id : "🔒"}
      </div>
      <div className="node-label">
        <span className="node-category" style={{ color }}>{CATEGORY_LABEL[task.category]}</span>
        <span className="node-title">{task.title}</span>
      </div>
    </div>
  );
}

function TaskModal({ task, onClose, onTheory, onBattle }) {
  const color = CATEGORY_COLOR[task.category];
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal task-modal" onClick={(e) => e.stopPropagation()}>
        <div className="task-modal-badge" style={{ background: color }}>
          Задание №{task.id} · {CATEGORY_LABEL[task.category]}
        </div>
        <h2 className="task-modal-title">{task.title}</h2>
        <p className="task-modal-desc">{task.description}</p>
        <p className="task-modal-choose">Выберите путь:</p>
        <div className="task-modal-actions">
          <button className="path-btn theory-btn" onClick={onTheory}>
            <span className="path-icon">📜</span>
            <span className="path-title">Свиток теории</span>
            <span className="path-sub">Изучи материал</span>
          </button>
          <button className="path-btn battle-btn" onClick={onBattle}>
            <span className="path-icon">⚔️</span>
            <span className="path-title">Ринуться в бой</span>
            <span className="path-sub">Реши задачи сразу</span>
          </button>
        </div>
        <button className="modal-close" onClick={onClose}>✕</button>
      </div>
    </div>
  );
}

export default function MapScreen({ completedTasks, onTaskComplete, gainXP }) {
  const [selectedTask, setSelectedTask] = useState(null);
  const [mode, setMode] = useState(null); // "theory" | "battle" | null

  const isUnlocked = (task) => {
    if (task.id === 1) return true;
    return completedTasks.includes(task.id - 1) || completedTasks.includes(task.id);
  };

  function handleComplete(taskId) {
    onTaskComplete(taskId);
    setMode(null);
    setSelectedTask(null);
  }

  const rows = [];
  for (let i = 0; i < TASKS.length; i += 5) {
    rows.push(TASKS.slice(i, i + 5));
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <h1 className="screen-title">🗺️ Карта заданий ОГЭ</h1>
        <p className="screen-sub">25 испытаний на пути к победе · {completedTasks.length}/25 пройдено</p>
      </div>

      <div className="map-legend">
        {Object.entries(CATEGORY_COLOR).map(([key, color]) => (
          <div key={key} className="legend-item">
            <div className="legend-dot" style={{ background: color }} />
            <span>{CATEGORY_LABEL[key]}</span>
          </div>
        ))}
      </div>

      <div className="task-map">
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className={`map-row ${rowIdx % 2 === 1 ? "row-reverse" : ""}`}>
            {row.map((task, idx) => {
              const isLast = idx === row.length - 1;
              return (
                <div key={task.id} className="node-wrapper">
                  <TaskNode
                    task={task}
                    completed={completedTasks.includes(task.id)}
                    unlocked={isUnlocked(task)}
                    onClick={() => setSelectedTask(task)}
                  />
                  {!isLast && <div className="node-connector" />}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {selectedTask && !mode && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onTheory={() => setMode("theory")}
          onBattle={() => setMode("battle")}
        />
      )}

      {selectedTask && mode === "theory" && (
        <TheoryModal
          taskId={selectedTask.id}
          taskTitle={selectedTask.title}
          onClose={() => { setMode(null); setSelectedTask(null); }}
          onComplete={() => handleComplete(selectedTask.id)}
        />
      )}

      {selectedTask && mode === "battle" && (
        <BattleModal
          task={selectedTask}
          onClose={() => { setMode(null); setSelectedTask(null); }}
          onComplete={() => handleComplete(selectedTask.id)}
          gainXP={gainXP}
        />
      )}
    </div>
  );
}
