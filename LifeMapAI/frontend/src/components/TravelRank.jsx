import { getTravelData, getRankData } from "../data/travelData";

export default function TravelRank() {
  const data = getTravelData();
  const rank = getRankData(data.xp || 0);

  return (
    <div className="glass-card rank-card">
      <h2>🏆 {rank.label}</h2>
      <p>Your Travel Rank</p>
      <h3>XP: {data.xp || 0}</h3>
      <h3>Progress: {rank.progress}%</h3>
      <h3>Next Rank: {rank.nextLabel}</h3>
      <progress value={rank.progress} max="100" style={{ width: "100%", marginTop: "10px" }} />
      <p style={{ marginTop: "14px", color: "#cbd5e1" }}>
        {rank.xpToNext} XP to {rank.nextLabel}
      </p>
    </div>
  );
}
