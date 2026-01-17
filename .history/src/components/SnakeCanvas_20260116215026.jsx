export default function SnakeCanvas({
  canvasRef,
  snake,
  food,
  showGrid,
  size,
  cellSize,
}) {
  const gridSize = size / cellSize;

  const draw = () => {
    const ctx = canvasRef.current.getContext("2d");

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, size, size);

    if (showGrid) {
      ctx.strokeStyle = "#1e293b";
      for (let i = 0; i < gridSize; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, size);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(size, i * cellSize);
        ctx.stroke();
      }
    }

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(
      food[0] * cellSize,
      food[1] * cellSize,
      cellSize,
      cellSize
    );

    snake.forEach(([x, y], i) => {
      ctx.fillStyle = i === 0 ? "#22c55e" : "#16a34a";
      ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
    });
  };

  draw();

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{
        border: "3px solid #334155",
        borderRadius: 14,
      }}
    />
  );
}
