import { getTravelData } from "../data/travelData";

export default function XPSystem() {

  const data = getTravelData();

  const badges = [
    {
      name: "First Ride 🏍",
      unlocked: data.totalTrips >= 1,
    },
    {
      name: "100 KM Explorer 🚀",
      unlocked: data.totalKm >= 100,
    },
    {
      name: "1000 KM Club 🔥",
      unlocked: data.totalKm >= 1000,
    },
    {
      name: "Weekend Traveler 🌄",
      unlocked: data.totalTrips >= 5,
    },
    {
      name: "City Hunter 🏙",
      unlocked:
        (data.citiesVisited?.length || 0) >= 10,
    },
    {
      name: "State Explorer 🗺",
      unlocked:
        (data.countriesVisited?.length || 0) >= 5,
    },
    {
      name: "Travel Addict 🌍",
      unlocked: data.xp >= 1000,
    },
    {
      name: "Adventure Master ⚡",
      unlocked: data.xp >= 5000,
    },
    {
      name: "Night Rider 🌙",
      unlocked: data.xp >= 8000,
    },
    {
      name: "LifeMap Legend 👑",
      unlocked: data.xp >= 10000,
    },
  ];

  const unlockedCount =
    badges.filter(
      (badge) => badge.unlocked
    ).length;

  return (
    <section
      id="xp"
      className="glass-section"
    >

      <h2>🏆 Travel XP System</h2>

      <div className="glass-card">

        <h3>
          Total XP: {data.xp}
        </h3>

        <h3>
          Badges Unlocked:
          {" "}
          {unlockedCount}
          {" / "}
          {badges.length}
        </h3>

      </div>

      <div className="dna-grid">

        {badges.map((badge, index) => (

          <div
            key={index}
            className="glass-card"
            style={{
              opacity:
                badge.unlocked
                  ? 1
                  : 0.4,
            }}
          >

            <h3>
              {badge.unlocked
                ? "✅"
                : "🔒"}
            </h3>

            <p>{badge.name}</p>

          </div>

        ))}

      </div>

    </section>
  );
}