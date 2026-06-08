import { motion } from "framer-motion";
import { getActiveUserId, getTravelData } from "../data/travelData";

export default function HomeSection({ currentUser }) {

  const travelData = getTravelData();
  const activeUser = currentUser || getActiveUserId();

  return (
    <motion.section
      id="dashboard"
      className="hero"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h1 className="hero-title">
        🌍 LifeMap AI
      </h1>

      <p className="hero-subtitle">
        AI Powered Travel Companion For Riders & Explorers
      </p>

      <div className="stats-grid">

        <div className="glass-card">
          <h2>{travelData?.totalKm || 0}</h2>
          <p>Total KM Travelled</p>
        </div>

        <div className="glass-card">
          <h2>{(travelData?.countriesVisited || []).length}</h2>
          <p>Countries Visited</p>
        </div>

        <div className="glass-card">
          <h2>{(travelData?.citiesVisited || []).length}</h2>
          <p>Cities Explored</p>
        </div>

        <div className="glass-card">
          <h2>{travelData?.xp || 0}</h2>
          <p>Total XP</p>
        </div>

        <div className="glass-card">
          <h2>{travelData?.totalDays || 0}</h2>
          <p>Travel Days</p>
        </div>

        <div className="glass-card">
          <h2>👤 Active Traveler</h2>
          <h1>{activeUser}</h1>
          <p>Switch users in the sidebar</p>
        </div>

        <div className="glass-card">
          <h2>🇮🇳 India Travel Score</h2>
          <h1>{travelData.totalKm}</h1>
          <p>KM Across India</p>
        </div>

        <div className="glass-card">
          <h2>🏆 Current Rank</h2>
          <h1>
            {travelData.totalKm > 5000
              ? "India Explorer"
              : travelData.totalKm > 1000
              ? "Road Warrior"
              : "Traveler"}
          </h1>
        </div>

      </div>
    </motion.section>
  );
}