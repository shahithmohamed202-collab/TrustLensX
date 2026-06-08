import { useMemo, useState } from "react";
import { getTravelData } from "../data/travelData";

const filters = [
  { key: "all", label: "All Trips" },
  { key: "recent", label: "Recent 5" },
  { key: "long", label: "Long Trips" },
  { key: "highXP", label: "High XP" },
];

export default function TripHistory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const data = getTravelData();
  const trips = data.tripHistory || [];

  const filteredTrips = useMemo(() => {
    let result = [...trips];

    if (filter === "recent") {
      result = result.slice(0, 5);
    } else if (filter === "long") {
      result = result.filter((trip) => trip.distance >= 250);
    } else if (filter === "highXP") {
      result = result.filter((trip) => trip.xp >= 25);
    }

    if (search.trim()) {
      result = result.filter((trip) =>
        trip.destination.toLowerCase().includes(search.toLowerCase())
      );
    }

    return result;
  }, [trips, filter, search]);

  return (
    <section id="trips">
      <h2 className="section-title">🛣 Travel History</h2>
      <div className="trip-filter-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by destination"
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {filters.map((option) => (
            <option key={option.key} value={option.key}>{option.label}</option>
          ))}
        </select>
      </div>
      {filteredTrips.length === 0 ? (
        <div className="glass-card">No trips match the current filter.</div>
      ) : (
        filteredTrips.map((trip, index) => (
          <div key={trip.id || index} className="glass-card trip-history-card">
            <div className="trip-history-heading">
              <h3>📍 {trip.destination || "Unknown"}</h3>
              <span>{trip.date || "N/A"}</span>
            </div>
            <p>Distance: {trip.distance || 0} KM</p>
            <p>XP Earned: {trip.xp || 0}</p>
            <p>Duration Days: {trip.durationDays || 1}</p>
          </div>
        ))
      )}
    </section>
  );
}
