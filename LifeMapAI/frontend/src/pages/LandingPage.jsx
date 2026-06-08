import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedBackground from "../components/AnimatedBackground";
import { getCurrentAccount } from "../data/authData";

const featureCards = [
  {
    title: "Smart Journey Planning",
    description: "Route, fuel, and budget intelligence for every trip.",
  },
  {
    title: "India Travel Dashboard",
    description: "Premium analytics, rank progress, and personalized travel score.",
  },
  {
    title: "Booking & Memories",
    description: "Hotel, ride, and diary features built for explorers.",
  },
];

export default function LandingPage() {
  const currentAccount = getCurrentAccount();
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <AnimatedBackground />

      <header className="landing-navbar glass-card">
        <div className="brand-mark">LifeMap AI Pro</div>
        <nav className="landing-nav">
          <Link to="/">Home</Link>
          <Link to="/explore">India Explorer</Link>
          <Link to="/journey">Journey</Link>
          <Link to="/bookings">Bookings</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>

      <main className="landing-hero">
        <section className="hero-copy">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-title"
          >
            Travel Intelligence for the Modern Explorer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="hero-subtitle"
          >
            Plan routes, discover India, track trips and build your travel profile with AI-powered insights.
          </motion.p>

          <div className="hero-actions">
            <button className="primary-btn" onClick={() => navigate(currentAccount ? "/dashboard" : "/signup")}>
              Start Your Journey
            </button>
            <button className="secondary-btn" onClick={() => navigate("/explore")}>Explore India</button>
          </div>

          <div className="hero-quick-links">
            <Link to="/journey">Live Route</Link>
            <Link to="/services">Nearby Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </section>

        <section className="hero-panel glass-card">
          <div className="panel-chip">India Travel Theme</div>
          <div className="panel-headline">Your personal travel command center</div>
          <div className="panel-grid">
            {featureCards.map((feature) => (
              <div key={feature.title} className="panel-card">
                <strong>{feature.title}</strong>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <section className="landing-highlights glass-card">
        <h2>Platform highlights</h2>
        <div className="highlight-grid">
          <div className="highlight-item">
            <span>100+</span>
            <p>India destinations mapped with smart planning.</p>
          </div>
          <div className="highlight-item">
            <span>Live routes</span>
            <p>OpenStreetMap-powered journey previews and fuel estimates.</p>
          </div>
          <div className="highlight-item">
            <span>Traveller XP</span>
            <p>Rank, badges and analytics like a premium travel dashboard.</p>
          </div>
          <div className="highlight-item">
            <span>Booking-ready</span>
            <p>Ride, hotel and itinerary architecture with booking flow support.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
