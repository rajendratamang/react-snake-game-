import { useRef, useEffect, useState } from "react";

const CANVAS_SIZE = 400;
const CELL_SIZE = 20;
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

  // Draw game
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#f5f5f5";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.fillStyle = "green";
    snake.forEach(([x, y]) => {
      ctx.fillRect(
        x * CELL_SIZE,
        y * CELL_SIZE,
        CELL_SIZE,
        CELL_SIZE
      );
    });
  }, [snake]);

  // Game loop
  useEffect(() => {
    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const newSnake = [...prevSnake];
        const head = newSnake[0];

        const newHead = [
          head[0] + direction[0],
          head[1] + direction[1],
        ];

        newSnake.unshift(newHead);
        newSnake.pop();

        return newSnake;
      });
    }, MOVE_INTERVAL);

    return () => clearInterval(interval);
  }, [direction]);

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

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Snake Game</h2>

      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        style={{ border: "2px solid black" }}
      />
    </div>
  );
}
