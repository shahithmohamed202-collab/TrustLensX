import { motion } from "framer-motion";
import RideBooking from "../components/RideBooking";

export default function BookingsPage() {
  return (
    <div className="page-shell bookings-page">
      <motion.header
        className="page-hero glass-card"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <span className="eyebrow">Phase 9 • Online Booking</span>
          <h1>Booking Center</h1>
          <p>Hotel, ride, train and flight booking flows are architecture-ready with confirmation workflows.</p>
        </div>
      </motion.header>

      <section className="section-panel glass-card">
        <h2>Ride & Travel Bookings</h2>
        <p>Plan rides, track status, and manage booking history from a centralized command center.</p>
        <RideBooking />
      </section>
    </div>
  );
}
