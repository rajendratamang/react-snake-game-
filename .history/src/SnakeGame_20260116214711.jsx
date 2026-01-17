import { useRef, useEffect, useState } from "react";

/* ---------------- Constants ---------------- */

const CANVAS_SIZE = 400;
const CELL_SIZE = 20;
const GRID_SIZE = CANVAS_SIZE / CELL_SIZE;

const INITIAL_SNAKE = [
  [8, 7],
  [8, 8],
  [8, 9],
];

const INITIAL_DIRECTION = [0, -1];

const SPEEDS = {
  easy: 260,
  medium: 200,
  hard: 140,
};

const SPEED_STEP = 10;
const MIN_SPEED = 80;

const STORAGE_KEYS = {
  highScore: "snake_high_score",
  gamesPlayed: "snake_games_played",
  foodEaten: "snake_food_eaten",
  settings: "snake_settings",
};

/* ---------------- Component ---------------- */

export default function SnakeGame() {
  const canvasRef = useRef(null);

  /* -------- Settings (Persistent) -------- */

  const savedSettings =
    JSON.parse(localStorage.getItem(STORAGE_KEYS.settings)) || {
      difficulty: "medium",
      showGrid: true,
    };

  const [difficulty, setDifficulty] = useState(savedSettings.difficulty);
  const [showGrid, setShowGrid] = useState(savedSettings.showGrid);

  /* -------- Game State -------- */

  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState([5, 5]);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(SPEEDS[savedSettings.difficulty]);
  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  /* -------- Analytics -------- */

  const [highScore, setHighScore] = useState(
    Number(localStorage.getItem(STORAGE_KEYS.highScore)) || 0
  );

  const [gamesPlayed, setGamesPlayed] = useState(
    Number(localStorage.getItem(STORAGE_KEYS.gamesPlayed)) || 0
  );

  const [foodEaten, setFoodEaten] = useState(
    Number(localStorage.getItem(STORAGE_KEYS.foodEaten)) || 0
  );

  /* ---------------- Food ---------------- */

  const generateFood = (snakeBody) => {
    let pos;
    do {
      pos = [
        Math.floor(Math.random() * GRID_SIZE),
        Math.floor(Math.random() * GRID_SIZE),
      ];
    } while (
      snakeBody.some(([x, y]) => x === pos[0] && y === pos[1])
    );
    return pos;
  };

  /* ---------------- Draw ---------------- */

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    if (showGrid) {
      ctx.strokeStyle = "#1e293b";
      for (let i = 0; i < GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, CANVAS_SIZE);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(CANVAS_SIZE, i * CELL_SIZE);
        ctx.stroke();
      }
    }

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(
      food[0] * CELL_SIZE,
      food[1] * CELL_SIZE,
      CELL_SIZE,
      CELL_SIZE
    );

    snake.forEach(([x, y], i) => {
      ctx.fillStyle = i === 0 ? "#22c55e" : "#16a34a";
      ctx.fillRect(
        x * CELL_SIZE,
        y * CELL_SIZE,
        CELL_SIZE,
        CELL_SIZE
      );
    });
  }, [snake, food, showGrid]);

  /* ---------------- Game Loop ---------------- */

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

        // Wall collision
        if (
          newHead[0] < 0 ||
          newHead[1] < 0 ||
          newHead[0] >= GRID_SIZE ||
          newHead[1] >= GRID_SIZE
        ) {
          handleGameOver();
          return prev;
        }

        // Self collision
        if (body.some(([x, y]) => x === newHead[0] && y === newHead[1])) {
          handleGameOver();
          return prev;
        }

        body.unshift(newHead);

        // Eat food
        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setScore((s) => {
            const next = s + 1;
            setSpeed(Math.max(speed - SPEED_STEP, MIN_SPEED));
            return next;
          });

          setFoodEaten((f) => {
            const next = f + 1;
            localStorage.setItem(STORAGE_KEYS.foodEaten, next);
            return next;
          });

          setFood(generateFood(body));
        } else {
          body.pop();
        }

        return body;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [direction, food, paused, gameOver, speed]);

  /* ---------------- Game Over ---------------- */

  const handleGameOver = () => {
    setGameOver(true);

    const gp = gamesPlayed + 1;
    setGamesPlayed(gp);
    localStorage.setItem(STORAGE_KEYS.gamesPlayed, gp);

    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem(STORAGE_KEYS.highScore, score);
    }
  };

  /* ---------------- Controls ---------------- */

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        setPaused((p) => !p);
        return;
      }

      setDirection((prev) => {
        switch (e.key) {
          case "ArrowUp":
            return prev[1] === 1 ? prev : [0, -1];
          case "ArrowDown":
            return prev[1] === -1 ? prev : [0, 1];
          case "ArrowLeft":
            return prev[0] === 1 ? prev : [-1, 0];
          case "ArrowRight":
            return prev[0] === -1 ? prev : [1, 0];
          default:
            return prev;
        }
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  /* ---------------- Settings ---------------- */

  useEffect(() => {
    const settings = { difficulty, showGrid };
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    setSpeed(SPEEDS[difficulty]);
  }, [difficulty, showGrid]);

  const restartGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood([5, 5]);
    setScore(0);
    setSpeed(SPEEDS[difficulty]);
    setPaused(false);
    setGameOver(false);
  };

  const resetHighScore = () => {
    localStorage.removeItem(STORAGE_KEYS.highScore);
    setHighScore(0);
  };

  /* ---------------- UI ---------------- */

  const buttonStyle = {
    padding: "8px 14px",
    borderRadius: "10px",
    border: "1px solid #334155",
    background: "#020617",
    color: "#e5e7eb",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "#e5e7eb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div style={{ maxWidth: 480 }}>
        <h1>🐍 Snake Game</h1>

        <p>
          Score: <b>{score}</b> • High Score: <b>{highScore}</b>
        </p>

        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          style={{ border: "3px solid #334155", borderRadius: 14 }}
        />

        {/* Settings */}
        <h3>⚙️ Settings</h3>
        <div style={{ display: "flex", gap: 8 }}>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <label>
            <input
              type="checkbox"
              checked={showGrid}
              onChange={() => setShowGrid((g) => !g)}
            />{" "}
            Grid
          </label>
        </div>

        {/* Analytics */}
        <h3>📊 Analytics</h3>
        <p>Games Played: {gamesPlayed}</p>
        <p>Total Food Eaten: {foodEaten}</p>

        <div style={{ marginTop: 10 }}>
          <button style={buttonStyle} onClick={restartGame}>
            🔄 Restart
          </button>{" "}
          <button style={buttonStyle} onClick={resetHighScore}>
            🗑 Reset High Score
          </button>
        </div>

        <p style={{ fontSize: 12, opacity: 0.7, marginTop: 10 }}>
          Arrow keys • Space to pause
        </p>
      </div>
    </div>
  );
}
