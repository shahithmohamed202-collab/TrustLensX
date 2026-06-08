import { getTravelData } from "../data/travelData";

export default function TravelDNA() {

  const data = getTravelData();

  const citiesVisited =
    data.citiesVisited || [];

  const countriesVisited =
    data.countriesVisited || [];

  const explorerScore = Math.min(
    100,
    Math.floor(
      (data.totalKm || 0) / 100 +
      citiesVisited.length * 2 +
      countriesVisited.length * 10
    )
  );

  const natureLove = Math.min(
    100,
    Math.floor(
      20 + citiesVisited.length * 3
    )
  );

  const foodieScore = Math.min(
    100,
    Math.floor(
      30 + (data.totalTrips || 0) * 5
    )
  );

  const adventureLevel =
    explorerScore > 80
      ? "Extreme"
      : explorerScore > 50
      ? "High"
      : explorerScore > 25
      ? "Medium"
      : "Beginner";

  const nightRider =
    (data.xp || 0) > 500
      ? "Yes"
      : "Not Yet";

  const budgetStyle =
    (data.totalKm || 0) > 5000
      ? "Pro Traveler"
      : (data.totalKm || 0) > 1000
      ? "Smart Traveler"
      : "New Explorer";

  return (
    <section className="travel-dna">

      <h2>🧬 Travel DNA</h2>

      <div className="dna-grid">

        <div className="glass-card">
          <h3>Explorer Score</h3>
          <p>{explorerScore}%</p>
        </div>

        <div className="glass-card">
          <h3>Adventure Level</h3>
          <p>{adventureLevel}</p>
        </div>

        <div className="glass-card">
          <h3>Nature Love</h3>
          <p>{natureLove}%</p>
        </div>

        <div className="glass-card">
          <h3>Foodie Score</h3>
          <p>{foodieScore}%</p>
        </div>

        <div className="glass-card">
          <h3>Night Rider</h3>
          <p>{nightRider}</p>
        </div>

        <div className="glass-card">
          <h3>Budget Style</h3>
          <p>{budgetStyle}</p>
        </div>

      </div>

    </section>
  );
}