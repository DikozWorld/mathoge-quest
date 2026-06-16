import { useState } from "react";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import ProfileScreen from "./components/screens/ProfileScreen";
import MapScreen from "./components/screens/MapScreen";
import BossScreen from "./components/screens/BossScreen";
import ArenaScreen from "./components/screens/ArenaScreen";
import { QuickQuestScreen, BuilderScreen, NewsScreen } from "./components/screens/OtherScreens";
import { useGameState } from "./hooks/useGameState";
import "./styles.css";

export default function App() {
  const [screen, setScreen] = useState("map");
  const { state, gainXP, completeTask, unlockAchievement, defeatBoss, loseLife, resetLives } = useGameState();

  const renderScreen = () => {
    switch (screen) {
      case "profile": return <ProfileScreen state={state} />;
      case "map": return <MapScreen completedTasks={state.completedTasks} onTaskComplete={completeTask} gainXP={gainXP} />;
      case "boss": return <BossScreen completedTasks={state.completedTasks} bossProgress={state.bossProgress} defeatBoss={defeatBoss} loseLife={loseLife} />;
      case "arena": return <ArenaScreen gainXP={gainXP} />;
      case "quest": return <QuickQuestScreen gainXP={gainXP} completeTask={completeTask} />;
      case "builder": return <BuilderScreen />;
      case "news": return <NewsScreen />;
      default: return <MapScreen completedTasks={state.completedTasks} onTaskComplete={completeTask} gainXP={gainXP} />;
    }
  };

  return (
    <div className="app">
      <Header player={state.player} />
      <div className="app-body">
        <Sidebar current={screen} onNavigate={setScreen} />
        <main className="main-content">
          {renderScreen()}
        </main>
      </div>
    </div>
  );
}
