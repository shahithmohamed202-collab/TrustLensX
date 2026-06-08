import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Dashboard from "../components/Dashboard";
import HomeSection from "../components/HomeSection";
import ProfileSection from "../components/ProfileSection";
import RideBooking from "../components/RideBooking";
import AITravelAssistant from "../components/AITravelAssistant";
import TravelMap from "../TravelMap";
import DeveloperPortfolio from "../components/DeveloperPortfolio";
import { getCurrentAccount, logoutAccount } from "../data/authData";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [currentAccount, setCurrentAccount] = useState(getCurrentAccount());

  useEffect(() => {
    setCurrentAccount(getCurrentAccount());
  }, []);

  const handleLogout = () => {
    logoutAccount();
    navigate("/login");
  };

  return (
    <div className="dashboard-shell">
      <Sidebar
        currentUser={currentAccount?.name || "Guest"}
        users={[currentAccount?.name || "Guest"]}
      />

      <main className="dashboard-main">
        <section className="dashboard-welcome glass-card">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1>LifeMap AI Pro Dashboard</h1>
            <p>
              Track your trips, manage bookings, and explore smarter journeys
              from one premium travel command center.
            </p>
          </div>

          <div className="dashboard-actions">
            <button
              className="secondary-btn"
              type="button"
              onClick={() => navigate("/login")}
            >
              Switch Account
            </button>

            <button
              className="primary-btn"
              type="button"
              onClick={handleLogout}
            >
              Sign out
            </button>
          </div>
        </section>

        <section className="dashboard-quicklinks glass-card">
          <Link className="quicklink-btn" to="/journey">
            Live Journey
          </Link>
          <Link className="quicklink-btn" to="/explore">
            India Explorer
          </Link>
          <Link className="quicklink-btn" to="/bookings">
            Bookings
          </Link>
          <Link className="quicklink-btn" to="/memories">
            Memories
          </Link>
          <Link className="quicklink-btn" to="/services">
            Services
          </Link>
        </section>

        {/* MAIN DASHBOARD COMPONENT */}
        <Dashboard />

        {/* OTHER SECTIONS */}
        <TravelMap />
        <HomeSection currentUser={currentAccount?.name || "Traveler"} />
        <ProfileSection currentUser={currentAccount?.name || "Traveler"} />
        <RideBooking />
        <AITravelAssistant />

        {/* LAST SECTION OF WEBSITE */}
        <DeveloperPortfolio />
      </main>
    </div>
  );
}