import { getTravelData } from "../data/travelData";

export default function TravelCommandCenter() {

  const data = getTravelData() || {};

  const xp = data.xp || 0;
  const totalTrips = data.totalTrips || 0;
  const totalKm = data.totalKm || 0;

  let rank = "Beginner";
  let nextXP = 500;

  if (xp >= 500) {
    rank = "Rider";
    nextXP = 1000;
  }

  if (xp >= 1000) {
    rank = "Adventurer";
    nextXP = 5000;
  }

  if (xp >= 5000) {
    rank = "Nomad";
    nextXP = 10000;
  }

  if (xp >= 10000) {
    rank = "Legend";
    nextXP = xp;
  }

  const progress =
    nextXP === xp
      ? 100
      : Math.min(
          100,
          Math.floor((xp / nextXP) * 100)
        );

  const travelScore =
    Math.floor(totalKm / 10) +
    totalTrips * 20 +
    xp;

  return (
    <section className="glass-card">

      <h2>🚀 Travel Command Center</h2>

      <div className="command-grid">

        <div>
          <h3>{totalTrips}</h3>
          <p>Total Trips</p>
        </div>

        <div>
          <h3>{xp}</h3>
          <p>Travel XP</p>
        </div>

        <div>
          <h3>{rank}</h3>
          <p>Current Rank</p>
        </div>

        <div>
          <h3>{totalKm}</h3>
          <p>KM Tracked</p>
        </div>

        <div>
          <h3>{travelScore}</h3>
          <p>Travel Score</p>
        </div>

        <div>
          <h3>{progress}%</h3>
          <p>Rank Progress</p>
        </div>

      </div>

    </section>
  );
}