import { motion } from "framer-motion";
import TravelServices from "../components/TravelServices";

export default function ServicesPage() {
  return (
    <div className="page-shell services-page">
      <motion.header
        className="page-hero glass-card"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <span className="eyebrow">Phase 5 • Nearby Services</span>
          <h1>Nearby Travel Services</h1>
          <p>Hotels, restaurants, petrol, hospitals and more — everything you need along the route.</p>
        </div>
      </motion.header>

      <section className="section-panel glass-card">
        <TravelServices />
      </section>
    </div>
  );
}
