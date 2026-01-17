import { useRef, useEffect } from "react";

export default function SnakeGame() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = "#f5f5f5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Snake Game</h2>

      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        style={{ border: "2px solid black" }}
      />
    </div>
  );
}
