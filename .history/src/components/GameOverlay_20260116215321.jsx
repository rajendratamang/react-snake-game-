export default function GameOverlay({
  paused,
  gameOver,
  onResume,
  onRestart,
  size,
}) {
  if (!paused && !gameOver) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: size,
        height: size,
        background: "rgba(2,6,23,0.75)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 14,
      }}
    >
      <h2>{gameOver ? "Game Over" : "Paused"}</h2>

      {!gameOver && (
        <button onClick={onResume} style={{ marginBottom: 10 }}>
          ▶ Resume
        </button>
      )}
      <button onClick={onRestart}>🔄 Restart</button>
    </div>
  );
}
