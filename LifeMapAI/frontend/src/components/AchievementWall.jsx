import { getTravelData } from "../data/travelData";

export default function AchievementWall() {

  const data = getTravelData();

  const badges = [];

  if (data.totalKm > 50)
    badges.push("🏍 First Ride");

  if (data.totalKm > 500)
    badges.push("🛣 Road Warrior");

  if (data.totalKm > 1000)
    badges.push("🌍 Explorer");

  if (data.xp > 2000)
    badges.push("⚡ Adventure Pro");

  return (
    <section id="achievements">
      <h2 className="section-title">
        🏆 Achievement Wall
      </h2>

      <div className="dna-grid">

        {badges.length === 0 ? (
          <div className="glass-card">
            Start your first journey
          </div>
        ) : (
          badges.map((badge,index)=>(
            <div
              key={index}
              className="glass-card"
            >
              {badge}
            </div>
          ))
        )}

      </div>

    </section>
  );
}