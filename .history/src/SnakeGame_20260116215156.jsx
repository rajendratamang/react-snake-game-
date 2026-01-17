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

    return () =>
