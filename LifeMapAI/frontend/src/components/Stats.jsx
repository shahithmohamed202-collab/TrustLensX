import { getTravelData } from "../data/travelData";

export default function Stats() {

  const travelData = getTravelData();

  return (
    <section className="stats">

      <div className="glass-card">
        <h2>{travelData.totalKm || 0}</h2>
        <p>KM Travelled</p>
      </div>

      <div className="glass-card">
        <h2>
          {(travelData.countriesVisited || []).length}
        </h2>
        <p>Countries</p>
      </div>

      <div className="glass-card">
        <h2>
          {(travelData.citiesVisited || []).length}
        </h2>
        <p>Cities</p>
      </div>

      <div className="glass-card">
        <h2>{travelData.totalDays || 0}</h2>
        <p>Travel Days</p>
      </div>

    </section>
  );
}