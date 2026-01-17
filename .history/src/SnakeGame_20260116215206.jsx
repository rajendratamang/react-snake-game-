import { useRef, useEffect, useState } from "react";
import SnakeCanvas from "./components/SnakeCanvas";
import GameOverlay from "./components/GameOverlay";
import SettingsPanel from "./components/SettingsPanel";

const CANVAS_SIZE = 400;
const CELL_SIZE = 20;
const GRID_SIZE = CANVAS_SIZE / CELL_SIZE;

const INITIAL_SNAKE = [
  [8, 7],
  [8, 8],
  [8, 9],
];

const SPEEDS = {
  easy: 260,
  medium: 200,
  hard: 140,
};

export default function SnakeGame() {
  const canvasRef = useRef(null);

  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState([0, -1]);
  const [food, setFood] = useState([5, 5]);
  const [score, setScore] = useState(0);

  const [difficulty, setDifficulty] = useState("medium");
  const [showGrid, setShowGrid] = useState(true);

  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [speed, setSpeed] = useState(SPEEDS.medium);

  const [highScore, setHighScore] = useState(0);
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [foodEaten, setFoodEaten] = useState(0);

  const generateFood = (body) => {
    let pos;
    do {
      pos = [
        Math.floor(Math.random() * GRID_SIZE),
        Math.floor(Math.random() * GRID_SIZE),
      ];
    } while (body.some(([x, y]) => x === pos[0] && y === pos[1]));
    return pos;
  };

  /* Game Loop */
  useEffect(() => {
    if (paused || gameOver) return;

    const interval = setInterval(() => {
      setSnake((prev) => {
        const body = [...prev];
        const head = body[0];
        const newHead = [
          head[0] + direction[0],
          head[1] + direction[1],
        ];

        const hitWall =
          newHead[0] < 0 ||
          newHead[1] < 0 ||
          newHead[0] >= GRID_SIZE ||
          newHead[1] >= GRID_SIZE;

        const hitSelf = body.some(
          ([x, y]) => x === newHead[0] && y === newHead[1]
        );

        if (hitWall || hitSelf) {
          setGameOver(true);
          setGamesPlayed((g) => g + 1);
          setHighScore((h) => Math.max(h, score));
          return prev;
        }

        body.unshift(newHead);

        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setScore((s) => s + 1);
          setFoodEaten((f) => f + 1);
          setFood(generateFood(body));
        } else {
          body.pop();
        }

        return body;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [direction, food, paused, gameOver, speed, score]);

  const restartGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection([0, -1]);
    setFood([5, 5]);
    setScore(0);
    setPaused(false);
    setGameOver(false);
    setSpeed(SPEEDS[difficulty]);
  };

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
        setDifficulty={(d) => {
          setDifficulty(d);
          setSpeed(SPEEDS[d]);
        }}
        showGrid={showGrid}
        setShowGrid={setShowGrid}
        highScore={highScore}
        gamesPlayed={gamesPlayed}
        foodEaten={foodEaten}
      />
    </div>
  );
}
