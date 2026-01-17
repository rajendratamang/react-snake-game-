export default function SettingsPanel({
  difficulty,
  setDifficulty,
  showGrid,
  setShowGrid,
  highScore,
  gamesPlayed,
  foodEaten,
}) {
  return (
    <div style={{ marginTop: 20 }}>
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
        Grid
      </label>

      <h3>📊 Analytics</h3>
      <p>High Score: {highScore}</p>
      <p>Games Played: {gamesPlayed}</p>
      <p>Total Food Eaten: {foodEaten}</p>
    </div>
  );
}
