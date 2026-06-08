import { getTravelData, getRankData } from "../data/travelData";

export default function TravelInsights() {
  const data = getTravelData();
  const totalTrips = data.totalTrips || 0;
  const totalKm = data.totalKm || 0;
  const totalDays = data.totalDays || 0;
  const totalXP = data.xp || 0;
  const citiesVisited = data.citiesVisited?.length || 0;
  const statesVisited = data.statesVisited?.length || 0;
  const countriesVisited = data.countriesVisited?.length || 0;
  const fuelSaved = data.fuelSaved || 0;
  const moneySaved = data.moneySaved || 0;
  const tripHistory = data.tripHistory || [];
  const recentTrip = tripHistory[0] || null;
  const avgTripDistance = totalTrips > 0 ? Math.round(totalKm / totalTrips) : 0;
  const avgDaysPerTrip = totalTrips > 0 ? Math.round(totalDays / totalTrips) : 0;
  const travelMomentum = totalDays > 0 ? Math.round(totalKm / totalDays) : 0;
  const completion = Math.min(100, Math.round((citiesVisited / 50) * 100));
  const rank = getRankData(totalXP);
  const xpToNext = Math.max(0, rank.nextXP - totalXP);
  const fuelSavedPerTrip = totalTrips > 0 ? Math.round((fuelSaved / totalTrips) * 10) / 10 : 0;
  const moneySavedPerTrip = totalTrips > 0 ? Math.round((moneySaved / totalTrips) * 100) / 100 : 0;
  const travelStyle = totalTrips === 0 ? "No trips yet" : avgTripDistance >= 800 ? "Long-haul explorer" : avgTripDistance >= 300 ? "Weekend wanderer" : "City cruiser";

  const advice = totalXP < 500
    ? "Start short local trips to quickly build your Travel XP and unlock your next rank."
    : totalXP < 1000
      ? "Add a mid-distance ride to keep momentum and unlock Nomad status."
      : totalXP < 5000
        ? "You're doing great — a longer route or a new place can get you closer to Legend."
        : totalXP < 10000
          ? "Legend is within reach. Explore another state or batch more trips for a big boost."
          : "You're a Legend! Keep exploring to maintain your streak.";

  return (
    <section className="glass-card travel-insights">
      <div className="insight-header">
        <div>
          <h2>🧠 AI Travel Insights</h2>
          <p>{totalTrips === 0 ? "Log your first journey to instantly populate this intelligence dashboard." : `You have traveled ${totalKm} KM across ${countriesVisited} countries, ${statesVisited} states, and ${citiesVisited} cities.`}</p>
        </div>
        <div className="rank-pill">{rank.label}</div>
      </div>

      <div className="insight-grid">
        <div className="glass-card insight-card"><h3>{totalTrips}</h3><p>Total Trips</p></div>
        <div className="glass-card insight-card"><h3>{totalKm}</h3><p>Total KM Traveled</p></div>
        <div className="glass-card insight-card"><h3>{totalDays}</h3><p>Total Travel Days</p></div>
        <div className="glass-card insight-card"><h3>{citiesVisited}</h3><p>Cities Visited</p></div>
        <div className="glass-card insight-card"><h3>{statesVisited}</h3><p>States Visited</p></div>
        <div className="glass-card insight-card"><h3>{countriesVisited}</h3><p>Countries Visited</p></div>
        <div className="glass-card insight-card"><h3>{totalXP}</h3><p>Travel XP</p></div>
        <div className="glass-card insight-card"><h3>{avgTripDistance}</h3><p>Avg KM / Trip</p></div>
        <div className="glass-card insight-card"><h3>{avgDaysPerTrip}</h3><p>Avg Days / Trip</p></div>
        <div className="glass-card insight-card"><h3>{travelMomentum}</h3><p>KM per Travel Day</p></div>
        <div className="glass-card insight-card"><h3>{recentTrip?.destination || "No trip yet"}</h3><p>Last Trip {recentTrip ? `(${recentTrip.date})` : ""}</p></div>
      </div>

      <div className="insight-footer">
        <div className="glass-card insight-summary">
          <h3>Journey Snapshot</h3>
          <p>Trips logged: {tripHistory.length}</p>
          <p>Top route style: {travelStyle}</p>
          <p>Fuel saved: {fuelSaved} L • Money saved: ₹{moneySaved}</p>
          <div className="insight-boost">
            <h4>Smart Travel Advice</h4>
            <p>{advice}</p>
            <p>XP to next rank: {xpToNext}</p>
            <p>Fuel per trip: {fuelSavedPerTrip} L • Money per trip: ₹{moneySavedPerTrip}</p>
          </div>
        </div>

        <div className="glass-card insight-progress">
          <div className="progress-row"><span>Rank progress</span><strong>{rank.progress}%</strong></div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${rank.progress}%` }} /></div>
          <p className="progress-note">{rank.label} → {rank.nextLabel} at {rank.nextXP} XP</p>

          <div className="progress-row" style={{ marginTop: "24px" }}><span>City milestone</span><strong>{completion}%</strong></div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${completion}%` }} /></div>
          <p className="progress-note">{citiesVisited} of 50 cities visited</p>
        </div>
      </div>
    </section>
  );
}
