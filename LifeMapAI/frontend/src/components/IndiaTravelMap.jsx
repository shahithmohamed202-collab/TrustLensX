import { useMemo, useState } from "react";
import { getTravelData } from "../data/travelData";

const states = [
  "Tamil Nadu",
  "Kerala",
  "Karnataka",
  "Goa",
  "Rajasthan",
  "Maharashtra",
  "Uttarakhand",
  "Punjab",
  "Himachal Pradesh",
  "Ladakh",
  "Sikkim",
  "West Bengal",
  "Odisha",
  "Telangana",
  "Puducherry",
];

export default function IndiaTravelMap() {
  const data = getTravelData();
  const visitedStates = data.statesVisited || [];
  const [selected, setSelected] = useState(visitedStates[0] || "Tamil Nadu");

  const visitedCount = visitedStates.length;
  const completion = Math.min(100, Math.round((visitedCount / states.length) * 100));

  const selectedInfo = useMemo(() => {
    const state = selected;
    return visitedStates.includes(state)
      ? `You have explored ${state}, add more trips to discover nearby hidden gems.`
      : `Dreaming of ${state}? Plan a route for your next next-level itinerary.`;
  }, [selected, visitedStates]);

  return (
    <section className="glass-section india-map-section">
      <div className="map-header">
        <h2>🗺 Indian Travel Map</h2>
        <p>Track visited states across India and see which regions are ready for your next expedition.</p>
      </div>

      <div className="map-grid">
        <div className="glass-card map-overview">
          <h3>{visitedCount}/{states.length} States Visited</h3>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${completion}%` }} />
          </div>
          <p>{completion}% complete for your India Travel Map.</p>

          <div className="state-pill-row">
            {states.slice(0, 7).map((state) => (
              <button
                key={state}
                className={`state-pill ${visitedStates.includes(state) ? "visited" : "dream"}`}
                onClick={() => setSelected(state)}
              >
                {state}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card map-detail">
          <h3>{selected}</h3>
          <p>{selectedInfo}</p>
          <div className="state-stats">
            <div>
              <strong>Visited</strong>
              <p>{visitedStates.includes(selected) ? "Yes" : "No"}</p>
            </div>
            <div>
              <strong>Destination Ideas</strong>
              <p>{visitedStates.includes(selected) ? "Explore coastal routes and hill stations." : "Check festival seasons and scenic highways."}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
