import { motion } from "framer-motion";
import { getRankData, getTravelData } from "../data/travelData";

export default function ProfileSection({ currentUser }) {
  const data = getTravelData();
  const rank = getRankData(data.xp);
  const badgesEarned = (data.badges || []).filter((badge) => badge.unlocked).length;

  return (
    <motion.section
      id="profile"
      className="profile-section"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="section-header">
        <h2 className="section-title">Traveler Profile</h2>
        <p className="section-note">
          Active traveler: <strong>{currentUser}</strong>. Use the sidebar to switch profiles or add a new one.
        </p>
      </div>

      <div className="profile-grid">
        <div className="glass-card profile-card">
          <h3>Current Rank</h3>
          <p>{rank.label}</p>
          <span>{rank.currentXP} XP</span>
        </div>

        <div className="glass-card profile-card">
          <h3>Completed Trips</h3>
          <p>{data.totalTrips}</p>
          <span>{data.tripHistory?.length || 0} logged journeys</span>
        </div>

        <div className="glass-card profile-card">
          <h3>Badges Earned</h3>
          <p>{badgesEarned}</p>
          <span>{(data.badges || []).length} total goals</span>
        </div>

        <div className="glass-card profile-card">
          <h3>Eco Savings</h3>
          <p>{data.fuelSaved} L</p>
          <span>{data.moneySaved} ₹ estimated savings</span>
        </div>
      </div>
    </motion.section>
  );
}
