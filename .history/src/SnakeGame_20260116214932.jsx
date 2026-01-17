import { useRef, useEffect, useState } from "react";
import SnakeCanvas from "./components/SnakeCanvas";
import GameOverlay from "./components/GameOverlay";
import SettingsPanel from "./components/SettingsPanel";

/* constants unchanged — reuse from your last version */

export default function SnakeGame() {
  const canvasRef = useRef(null);

  // 👉 reuse your existing state + logic here
  // (snake, food, score, settings, analytics, game loop)

  useEffect(() => {
    SnakeCanvas({
      canvasRef,
      snake,
      food,
      showGrid,
      size: CANVAS_SIZE,
      cellSize: CELL_SIZE,
    });
  }, [snake, food, showGrid]);

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      <h1>🐍 Snake Game</h1>
      <p>Score: {score} • High Score: {highScore}</p>

      <div style={{ position: "relative", width: CANVAS_SIZE }}>
        <SnakeCanvas
          canvasRef={canvasRef}
          snake={snake}
          food={food}
          showGrid={showGrid}
          size={CANVAS_SIZE}
          cellSize={CELL_SIZE}
        />

        <GameOverlay
          paused={paused}
          gameOver={gameOver}
          onResume={() => setPaused(false)}
          onRestart={restartGame}
          size={CANVAS_SIZE}
        />
      </div>

      <SettingsPanel
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        showGrid={showGrid}
        setShowGrid={setShowGrid}
        highScore={highScore}
        gamesPlayed={gamesPlayed}
        foodEaten={foodEaten}
        resetHighScore={resetHighScore}
      />
    </div>
  );
}
