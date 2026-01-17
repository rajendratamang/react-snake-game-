import { useRef, useEffect, useState } from "react";

const CANVAS_SIZE = 400;
const CELL_SIZE = 20;
const GRID_SIZE = CANVAS_SIZE / CELL_SIZE;
const MOVE_INTERVAL = 200;

const INITIAL_SNAKE = [
  [8, 7],
  [8, 8],
  [8, 9],
];

const INITIAL_DIRECTION = [0, -1];

export default function SnakeGame() {
  const canvasRef = useRef(null);

  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState([5, 5]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Generate food safely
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

  // Draw game
  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    // Background
    ctx.fillStyle = "#f5f5f5";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Food
    ctx.fillStyle = "red";
    ctx.fillRect(
      food[0] * CELL_SIZE,
      food[1] * CELL_SIZE,
      CELL_SIZE,
      CELL_SIZE
    );

    // Snake
    ctx.fillStyle = "green";
    snake.forEach(([x, y]) => {
      ctx.fillRect(
        x * CELL_SIZE,
        y * CELL_SIZE,
        CELL_SIZE,
        CELL_SIZE
      );
    });
  }, [snake, food]);

  // Game loop
  useEffect(() => {
    if (gameOver) return;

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
          setScore((prev) => prev + 1);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, MOVE_INTERVAL);

    return () => clearInterval(interval);
  }, [direction, food, gameOver]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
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

  const restartGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood([5, 5]);
    setScore(0);
    setGameOver(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Snake Game</h2>
      <h3>Score: {score}</h3>

      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        style={{ border: "2px solid black" }}
      />

      {gameOver && (
        <div style={{ marginTop: "20px" }}>
          <h3>Game Over</h3>
          <button onClick={restartGame}>Restart</button>
        </div>
      )}
    </div>
  );
}
