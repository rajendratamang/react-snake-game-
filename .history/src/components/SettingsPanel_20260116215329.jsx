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
    <div>
      <h3>⚙️ Settings</h3>

      <div style={{ marginBottom: 10 }}>
        <label>
          Difficulty:
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            style={{ marginLeft: 8 }}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
      </div>

      <label>
        <input
          type="checkbox"
          checked={showGrid}
          onChange={() => setShowGrid((g) => !g)}
        />{" "}
        Show Grid
      </label>

      <h3 style={{ marginTop: 20 }}>📊 Analytics</h3>
      <p>High Score: {highScore}</p>
      <p>Games Played: {gamesPlayed}</p>
      <p>Total Food Eaten: {foodEaten}</p>
    </div>
  );
}
