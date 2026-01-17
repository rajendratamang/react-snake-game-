import { useRef, useEffect, useState } from "react";

const CANVAS_SIZE = 400;
const CELL_SIZE = 20;
const GRID_SIZE = CANVAS_SIZE / CELL_SIZE;

const INITIAL_SNAKE = [
  [8, 7],
  [8, 8],
  [8, 9],
];

const INITIAL_DIRECTION = [0, -1];
const BASE_SPEED = 220;
const SPEED_STEP = 10;
const MIN_SPEED = 80;

export default function SnakeGame() {
  const canvasRef = useRef(null);

  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState([5, 5]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(BASE_SPEED);

  /* ------------------ Helpers ------------------ */

  const generateFood = (snakeBody) => {
    let newFood;
    do {
      newFood = [
        Math.floor(Math.random() * GRID_SIZE),
        Math.floor(Math.random() * GRID_SIZE),
      ];
    } while (
      snakeBody.some(
        ([x, y]) => x === newFood[0] && y === newFood[1]
      )
    );
    return newFood;
  };

  /* ------------------ Draw ------------------ */

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    // Background
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Grid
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

    // Food
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(
      food[0] * CELL_SIZE,
      food[1] * CELL_SIZE,
      CELL_SIZE,
      CELL_SIZE
    );

    // Snake
    snake.forEach(([x, y], index) => {
      ctx.fillStyle = index === 0 ? "#22c55e" : "#16a34a";
      ctx.fillRect(
        x * CELL_SIZE,
        y * CELL_SIZE,
        CELL_SIZE,
        CELL_SIZE
      );
    });
  }, [snake, food]);

  /* ------------------ Game Loop ------------------ */

  useEffect(() => {
    if (gameOver || paused) return;

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const newSnake = [...prevSnake];
        const head = newSnake[0];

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
          setGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (
          newSnake.some(
            ([x, y]) => x === newHead[0] && y === newHead[1]
          )
        ) {
          setGameOver(true);
          return prevSnake;
        }

        newSnake.unshift(newHead);

        // Eat food
        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setScore((prev) => {
            const next = prev + 1;
            setSpeed(
              Math.max(BASE_SPEED - next * SPEED_STEP, MIN_SPEED)
            );
            return next;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [direction, food, gameOver, paused, speed]);

  /* ------------------ Controls ------------------ */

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

  /* ------------------ Restart ------------------ */

  const restartGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood([5, 5]);
    setScore(0);
    setSpeed(BASE_SPEED);
    setGameOver(false);
    setPaused(false);
  };

  /* ------------------ UI ------------------ */

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "#e5e7eb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h2>🐍 Snake Game</h2>
        <p>Score: {score} | Speed: {speed}ms</p>

        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          style={{
            border: "3px solid #334155",
            borderRadius: "8px",
          }}
        />

        <div style={{ marginTop: "16px" }}>
          <button onClick={() => setPaused((p) => !p)}>
            {paused ? "Resume" : "Pause"}
          </button>{" "}
          <button onClick={restartGame}>Restart</button>
        </div>

        {gameOver && <h3 style={{ color: "#ef4444" }}>Game Over</h3>}

        <p style={{ fontSize: "12px", opacity: 0.7 }}>
          Arrow keys to move • Space to pause
        </p>
      </div>
    </div>
  );
}
