import { useMemo } from "react";
import CountUpImport from "react-countup";
import { getTravelData, getRankData } from "../data/travelData";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const CountUp = CountUpImport?.default || CountUpImport;

export default function Dashboard() {
  const data = getTravelData();
  const rank = getRankData(data.xp);

  const unlockedBadges = useMemo(
    () => (data.badges || []).filter((badge) => badge.unlocked),
    [data.badges]
  );

  const goals = [
    {
      label: "Ride 500 KM",
      value: 500,
      completed: data.totalKm >= 500,
    },
    {
      label: "Unlock Nomad",
      value: 5000,
      completed: data.xp >= 5000,
    },
    {
      label: "Visit 5 Cities",
      value: 5,
      completed: (data.citiesVisited || []).length >= 5,
    },
    {
      label: "Publish 5 Journal Notes",
      value: 5,
      completed: (data.journalEntries || []).length >= 5,
    },
  ];

  return (
    <section className="dashboard-section">
      <div className="dashboard-header glass-card">
        <div>
          <h2>🎯 Command Dashboard</h2>
          <p>
            Fast access to your travel stats,
            portfolio-grade performance score,
            and progress toward the next milestone.
          </p>
        </div>

        <div className="dashboard-score">
          <span>Travel Score</span>
          <strong>{data.travelScore || 0}/100</strong>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="glass-card dash-card">
          <h3>
            <CountUp
              end={data.totalTrips || 0}
              duration={1.5}
            />{" "}
            Trips
          </h3>
          <p>Journeys recorded in your LifeMap log.</p>
        </div>

        <div className="glass-card dash-card">
          <h3>
            <CountUp
              end={data.totalKm || 0}
              duration={1.5}
            />{" "}
            KM
          </h3>
          <p>
            Total distance traveled across your
            portfolio of adventures.
          </p>
        </div>

        <div className="glass-card dash-card">
          <h3>
            <CountUp
              end={data.xp || 0}
              duration={1.5}
            />{" "}
            XP
          </h3>
          <p>
            Experience points earned from all
            completed routes.
          </p>
        </div>

        <div className="glass-card dash-card">
          <h3>{rank.label}</h3>
          <p>
            Ranked status with {rank.xpToNext} XP
            to next tier.
          </p>
        </div>
      </div>

      <div className="analytics-row">
        <div className="glass-card chart-card">
          <h3>Distance (Last Trips)</h3>

          <ResponsiveContainer
            width="100%"
            height={220}
          >
            <LineChart
              data={(data.tripHistory || [])
                .slice(0, 10)
                .reverse()
                .map((trip) => ({
                  name: new Date(
                    trip.date
                  ).toLocaleDateString(),
                  distance: trip.distance || 0,
                }))}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.04)"
              />

              <XAxis
                dataKey="name"
                tick={{ fill: "#cbd5e1" }}
              />

              <YAxis
                tick={{ fill: "#cbd5e1" }}
              />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="distance"
                stroke="#7c3aed"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card chart-card">
          <h3>XP Growth</h3>

          <ResponsiveContainer
            width="100%"
            height={220}
          >
            <LineChart
              data={(data.tripHistory || [])
                .slice()
                .reverse()
                .map((trip, index) => ({
                  name: new Date(
                    trip.date
                  ).toLocaleDateString(),

                  xp: (data.tripHistory || [])
                    .slice(0, index + 1)
                    .reduce(
                      (sum, item) =>
                        sum + (item.xp || 0),
                      0
                    ),
                }))}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.04)"
              />

              <XAxis
                dataKey="name"
                tick={{ fill: "#cbd5e1" }}
              />

              <YAxis
                tick={{ fill: "#cbd5e1" }}
              />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="xp"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="dashboard-footer">
        <div className="glass-card progress-card">
          <h3>Skill Progress</h3>

          {goals.map((goal) => (
            <div
              key={goal.label}
              className="goal-progress-row"
            >
              <span>{goal.label}</span>

              <strong>
                {goal.completed
                  ? "Done"
                  : "Active"}
              </strong>
            </div>
          ))}
        </div>

        <div className="glass-card badge-panel">
          <h3>Unlocked Badges</h3>

          <div className="badges-grid">
            {(data.badges || []).map((badge) => (
              <div
                key={badge.key}
                className={`badge-card ${
                  badge.unlocked
                    ? "unlocked"
                    : "locked"
                }`}
              >
                <span>
                  {badge.unlocked
                    ? "✓"
                    : "⏳"}
                </span>

                <div>
                  <strong>
                    {badge.label}
                  </strong>

                  <p>
                    {badge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p>
            {unlockedBadges.length} of{" "}
            {(data.badges || []).length}
            {" "}badges unlocked.
          </p>
        </div>
      </div>
    </section>
  );
}