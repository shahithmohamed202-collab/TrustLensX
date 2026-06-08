import { getTravelData } from "../data/travelData";

export default function CarbonTracker() {
  const data = getTravelData();
  const totalKm = data.totalKm || 0;
  const fuelConsumed = Math.round(totalKm / 15);
  const co2Emissions = Math.round(totalKm * 0.24);
  const greenScore = Math.max(0, 100 - Math.round(totalKm / 20));

  return (
    <section className="glass-card carbon-tracker-section">
      <h2>🌿 Carbon & Fuel Tracker</h2>
      <div className="carbon-grid">
        <div className="carbon-card">
          <h3>{totalKm} KM</h3>
          <p>Total distance tracked</p>
        </div>
        <div className="carbon-card">
          <h3>{fuelConsumed} L</h3>
          <p>Estimated fuel used</p>
        </div>
        <div className="carbon-card">
          <h3>{co2Emissions} kg</h3>
          <p>Approx. CO₂ emissions</p>
        </div>
        <div className="carbon-card">
          <h3>{greenScore}%</h3>
          <p>Green travel rating</p>
        </div>
      </div>
      <p className="carbon-note">Use it as a guide to choose cleaner routes, share mileage-based sustainability goals, and level up your travel intelligence.</p>
    </section>
  );
}
