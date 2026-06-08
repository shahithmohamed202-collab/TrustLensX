import { useMemo } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { getTravelData } from "../data/travelData";

const CHART_COLORS = ["#00f5ff", "#8b5cf6", "#ff0080", "#7dd3fc", "#c084fc"];

export default function TravelAnalytics() {
  const data = getTravelData();
  const trips = data.tripHistory || [];

  const sortedTrips = useMemo(
    () => [...trips].sort((a, b) => new Date(a.date) - new Date(b.date)),
    [trips]
  );

  const distanceTrend = sortedTrips.map((trip, index) => ({
    name: `Trip ${sortedTrips.length - index}`,
    distance: trip.distance,
    xp: trip.xp,
  }));

  const destinationFrequency = useMemo(() => {
    const counts = {};
    trips.forEach((trip) => {
      const key = trip.destination || "Unknown";
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([destination, value]) => ({ destination, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [trips]);

  const monthlyTrend = useMemo(() => {
    const buckets = {};
    trips.forEach((trip) => {
      const date = new Date(trip.date);
      const month = date.toLocaleString("default", { month: "short", year: "numeric" });
      buckets[month] = (buckets[month] || 0) + 1;
    });
    return Object.entries(buckets).map(([month, value]) => ({ month, value }));
  }, [trips]);

  return (
    <section className="glass-section analytics-section">
      <h2>📈 Travel Analytics</h2>
      <div className="analytics-grid">
        <div className="glass-card analytics-card">
          <h3>Distance Trend</h3>
          {distanceTrend.length ? (
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={distanceTrend}>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.12)" />
                <XAxis dataKey="name" stroke="#cbd5e1" />
                <YAxis stroke="#cbd5e1" />
                <Tooltip wrapperStyle={{ background: "#0b1228", borderRadius: 16 }} />
                <Line type="monotone" dataKey="distance" stroke="#00f5ff" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p>No trip history yet.</p>
          )}
        </div>

        <div className="glass-card analytics-card">
          <h3>XP Growth</h3>
          {distanceTrend.length ? (
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={distanceTrend}>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.12)" />
                <XAxis dataKey="name" stroke="#cbd5e1" />
                <YAxis stroke="#cbd5e1" />
                <Tooltip wrapperStyle={{ background: "#0b1228", borderRadius: 16 }} />
                <Line type="monotone" dataKey="xp" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p>Start a journey to build your XP analytics.</p>
          )}
        </div>

        <div className="glass-card analytics-card">
          <h3>Trip Frequency</h3>
          {monthlyTrend.length ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.12)" />
                <XAxis dataKey="month" stroke="#cbd5e1" />
                <YAxis stroke="#cbd5e1" />
                <Tooltip wrapperStyle={{ background: "#0b1228", borderRadius: 16 }} />
                <Bar dataKey="value" fill="#ff0080" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>Trip records will appear here.</p>
          )}
        </div>

        <div className="glass-card analytics-card">
          <h3>Top Destinations</h3>
          {destinationFrequency.length ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={destinationFrequency} dataKey="value" nameKey="destination" outerRadius={90} fill="#00f5ff">
                  {destinationFrequency.map((entry, index) => (
                    <Cell key={entry.destination} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip wrapperStyle={{ background: "#0b1228", borderRadius: 16 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>Log journeys to unlock destination insights.</p>
          )}
        </div>
      </div>
    </section>
  );
}
