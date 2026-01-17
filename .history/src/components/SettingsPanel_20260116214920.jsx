export default function SettingsPanel({
  difficulty,
  setDifficulty,
  showGrid,
  setShowGrid,
  highScore,
  gamesPlayed,
  foodEaten,
  resetHighScore,
}) {
  return (
    <div style={{ marginTop: 24 }}>
      <h3>⚙️ Settings</h3>

      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <label style={{ marginLeft: 12 }}>
        <input
          type="checkbox"
          checked={showGrid}
          onChange={() => setShowGrid((g) => !g)}
        />{" "}
        Show Grid
      </label>

      <h3 style={{ marginTop: 16 }}>📊 Analytics</h3>
      <p>High Score: {highScore}</p>
      <p>Games Played: {gamesPlayed}</p>
      <p>Total Food Eaten: {foodEaten}</p>

      <button onClick={resetHighScore}>🗑 Reset High Score</button>
    </div>
  );
}
