import { useState, useCallback } from "react";
import { TASKS, ACHIEVEMENTS } from "../data/mockData";

const INITIAL_STATE = {
  player: {
    name: "Герой Математики",
    level: 3,
    xp: 340,
    xpToNext: 500,
    streak: 7,
    lives: 3,
  },
  stats: {
    algebra: { level: 2, xp: 60, tasks: [] },
    geometry: { level: 1, xp: 20, tasks: [] },
    apply: { level: 2, xp: 45, tasks: [] },
  },
  completedTasks: [1, 2, 3, 6],
  achievements: ACHIEVEMENTS,
  bossProgress: { 1: { defeated: false }, 2: { defeated: false } },
};

export function useGameState() {
  const [state, setState] = useState(INITIAL_STATE);

  const gainXP = useCallback((amount) => {
    setState((prev) => {
      const newXP = prev.player.xp + amount;
      const levelUp = newXP >= prev.player.xpToNext;
      return {
        ...prev,
        player: {
          ...prev.player,
          xp: levelUp ? newXP - prev.player.xpToNext : newXP,
          level: levelUp ? prev.player.level + 1 : prev.player.level,
          xpToNext: levelUp ? prev.player.xpToNext + 100 : prev.player.xpToNext,
        },
      };
    });
  }, []);

  const completeTask = useCallback((taskId) => {
    setState((prev) => {
      if (prev.completedTasks.includes(taskId)) return prev;
      const task = TASKS.find((t) => t.id === taskId);
      const statKey = task?.category;
      return {
        ...prev,
        completedTasks: [...prev.completedTasks, taskId],
        stats: statKey
          ? {
              ...prev.stats,
              [statKey]: {
                ...prev.stats[statKey],
                xp: prev.stats[statKey].xp + 10,
                level: prev.stats[statKey].xp + 10 >= (prev.stats[statKey].level + 1) * 50
                  ? prev.stats[statKey].level + 1
                  : prev.stats[statKey].level,
              },
            }
          : prev.stats,
      };
    });
    gainXP(50);
  }, [gainXP]);

  const unlockAchievement = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      achievements: prev.achievements.map((a) =>
        a.id === id ? { ...a, unlocked: true } : a
      ),
    }));
  }, []);

  const defeatBoss = useCallback((bossId) => {
    setState((prev) => ({
      ...prev,
      bossProgress: {
        ...prev.bossProgress,
        [bossId]: { defeated: true },
      },
    }));
    gainXP(150);
  }, [gainXP]);

  const loseLife = useCallback(() => {
    setState((prev) => ({
      ...prev,
      player: {
        ...prev.player,
        lives: Math.max(0, prev.player.lives - 1),
      },
    }));
  }, []);

  const resetLives = useCallback(() => {
    setState((prev) => ({
      ...prev,
      player: { ...prev.player, lives: 3 },
    }));
  }, []);

  return {
    state,
    gainXP,
    completeTask,
    unlockAchievement,
    defeatBoss,
    loseLife,
    resetLives,
  };
}
