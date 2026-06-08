import { useEffect, useMemo, useState } from "react";
import {
  addRideBooking,
  deleteRideBooking,
  getRideBookings,
  updateRideBooking,
} from "../data/bookingData";
import { getActiveUserId } from "../data/travelData";

const vehicleOptions = [
  "Standard Scooter",
  "Premium Bike",
  "SUV",
  "Luxury Car",
];
const tripOptions = ["One-way", "Round-trip", "Multi-stop"];
const statusOptions = ["Scheduled", "Confirmed", "Completed", "Cancelled"];

const estimateFare = (seats, tripType, vehicleType) => {
  const base = 150 + seats * 90;
  const tripPremium = tripType === "Round-trip" ? 120 : tripType === "Multi-stop" ? 220 : 0;
  const vehiclePremium =
    vehicleType === "Premium Bike"
      ? 70
      : vehicleType === "SUV"
      ? 180
      : vehicleType === "Luxury Car"
      ? 280
      : 0;
  return base + tripPremium + vehiclePremium;
};

export default function RideBooking() {
  const [destination, setDestination] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [date, setDate] = useState("");
  const [seats, setSeats] = useState(1);
  const [vehicleType, setVehicleType] = useState(vehicleOptions[0]);
  const [tripType, setTripType] = useState(tripOptions[0]);
  const [notes, setNotes] = useState("");
  const [filter, setFilter] = useState("all");
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const activeUser = getActiveUserId();

  const quickTrips = useMemo(
    () => [
      {
        label: "Airport Pickup",
        pickupLocation: "City Airport",
        destination: "Central Hotel",
        tripType: "One-way",
        vehicleType: "Premium Bike",
      },
      {
        label: "Weekend Escape",
        pickupLocation: "Downtown Station",
        destination: "Hill View Retreat",
        tripType: "Round-trip",
        vehicleType: "SUV",
      },
      {
        label: "City Tour",
        pickupLocation: "Main Plaza",
        destination: "Heritage Museum",
        tripType: "Multi-stop",
        vehicleType: "Luxury Car",
      },
    ],
    []
  );

  const bookingStats = useMemo(() => {
    const total = bookings.length;
    const counts = {
      Scheduled: 0,
      Confirmed: 0,
      Completed: 0,
      Cancelled: 0,
    };

    bookings.forEach((booking) => {
      if (counts[booking.status] !== undefined) {
        counts[booking.status] += 1;
      }
    });

    return {
      total,
      ...counts,
    };
  }, [bookings]);

  useEffect(() => {
    setBookings(getRideBookings());
  }, [activeUser]);

  const visibleBookings = useMemo(() => {
    return bookings.filter((booking) => filter === "all" || booking.status === filter);
  }, [bookings, filter]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!pickupLocation.trim() || !destination.trim() || !date.trim()) {
      setMessage("Please provide pickup location, destination, and date.");
      return;
    }

    const estimatedFare = estimateFare(seats, tripType, vehicleType);
    addRideBooking({
      destination,
      pickupLocation,
      date,
      seats,
      vehicleType,
      tripType,
      estimatedFare,
      notes,
    });
    setBookings(getRideBookings());
    setMessage(`Ride booked! Estimated fare ₹${estimatedFare}`);
    setDestination("");
    setPickupLocation("");
    setDate("");
    setSeats(1);
    setVehicleType(vehicleOptions[0]);
    setTripType(tripOptions[0]);
    setNotes("");
  };

  const handleDelete = (bookingId) => {
    deleteRideBooking(bookingId);
    setBookings(getRideBookings());
    setMessage("Booking removed.");
  };

  const handleStatusChange = (booking, nextStatus) => {
    updateRideBooking({ ...booking, status: nextStatus });
    setBookings(getRideBookings());
    setMessage(`Booking marked ${nextStatus}.`);
  };

  const handleQuickFill = (item) => {
    setPickupLocation(item.pickupLocation);
    setDestination(item.destination);
    setVehicleType(item.vehicleType);
    setTripType(item.tripType);
    setDate(new Date().toISOString().split("T")[0]);
    setMessage(`Quick trip template loaded: ${item.label}`);
  };

  return (
    <section id="booking" className="glass-card">
      <h2>🛵 Booking Center</h2>
      <p>Plan rides with vehicle options, route type, booking status, and fare estimates.</p>

      <div className="booking-stats-row">
        <div className="booking-stat-card">
          <h4>Total Rides</h4>
          <p>{bookingStats.total}</p>
        </div>
        <div className="booking-stat-card">
          <h4>Confirmed</h4>
          <p>{bookingStats.Confirmed}</p>
        </div>
        <div className="booking-stat-card">
          <h4>Scheduled</h4>
          <p>{bookingStats.Scheduled}</p>
        </div>
        <div className="booking-stat-card">
          <h4>Completed</h4>
          <p>{bookingStats.Completed}</p>
        </div>
      </div>

      <div className="booking-suggestions">
        <h3>Suggested Ride Plans</h3>
        <div className="suggestion-chip-row">
          {quickTrips.map((item) => (
            <button
              key={item.label}
              type="button"
              className="suggestion-chip"
              onClick={() => handleQuickFill(item)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <form className="ai-card" onSubmit={handleSubmit}>
        <div className="ai-input-row">
          <input
            type="text"
            placeholder="Pickup Location"
            value={pickupLocation}
            onChange={(event) => setPickupLocation(event.target.value)}
          />
          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          />
        </div>

        <div className="ai-input-row">
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          <input
            type="number"
            min="1"
            value={seats}
            onChange={(event) => setSeats(Number(event.target.value) || 1)}
            placeholder="Seats"
          />
        </div>

        <div className="ai-input-row">
          <select value={vehicleType} onChange={(event) => setVehicleType(event.target.value)}>
            {vehicleOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <select value={tripType} onChange={(event) => setTripType(event.target.value)}>
            {tripOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Notes or special requests"
          rows={3}
          style={{
            width: "100%",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.15)",
            padding: "16px",
            marginTop: "16px",
            background: "rgba(255,255,255,0.08)",
            color: "white",
          }}
        />

        <div className="ai-input-row" style={{ justifyContent: "space-between" }}>
          <div style={{ color: "#cbd5e1", fontSize: "0.95rem" }}>
            Estimated fare: ₹{estimateFare(seats, tripType, vehicleType)}
          </div>
          <button className="travel-btn" type="submit">
            Book Ride
          </button>
        </div>

        {message ? <p style={{ marginTop: "16px", color: "#cbd5e1" }}>{message}</p> : null}
      </form>

      <div style={{ marginTop: "24px" }}>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
          <h3 style={{ margin: 0 }}>Upcoming Bookings</h3>
          <div style={{ marginLeft: "auto" }}>
            <label style={{ marginRight: "8px", color: "#cbd5e1" }}>Show:</label>
            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option value="all">All</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {visibleBookings.length === 0 ? (
          <p>No matching bookings yet.</p>
        ) : (
          visibleBookings.map((booking) => (
            <div
              key={booking.id}
              style={{
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "18px",
                padding: "18px",
                marginBottom: "14px",
                background: "rgba(255,255,255,0.05)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <div>
                  <strong>{booking.destination}</strong>
                  <div style={{ color: "#cbd5e1", marginTop: "6px" }}>
                    Pickup: {booking.pickupLocation}
                  </div>
                  <div style={{ color: "#cbd5e1", marginTop: "6px" }}>
                    {booking.vehicleType} • {booking.tripType}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div>{booking.date}</div>
                  <div>{booking.seats} seat{booking.seats === 1 ? "" : "s"}</div>
                  <div style={{ marginTop: "6px", fontWeight: 700 }}>
                    ₹{booking.estimatedFare}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "14px", alignItems: "center" }}>
                <span style={{ color: "#a5f3fc", fontWeight: 700 }}>
                  Status: {booking.status}
                </span>
                {statusOptions.map((status) =>
                  status !== booking.status ? (
                    <button
                      key={`${booking.id}-${status}`}
                      type="button"
                      className="travel-btn"
                      style={{ background: "rgba(59,130,246,0.9)", padding: "10px 14px" }}
                      onClick={() => handleStatusChange(booking, status)}
                    >
                      Mark {status}
                    </button>
                  ) : null
                )}
                <button
                  type="button"
                  className="travel-btn"
                  style={{ marginLeft: "auto", background: "#e11d48" }}
                  onClick={() => handleDelete(booking.id)}
                >
                  Cancel Booking
                </button>
              </div>

              {booking.notes ? (
                <p style={{ marginTop: "12px", color: "#d1d5db" }}>Notes: {booking.notes}</p>
              ) : null}
            </div>
          ))
        )}
      </div>

      <p style={{ marginTop: "20px", color: "#9ca3af" }}>
        Active traveler: {activeUser}
      </p>
    </section>
  );
}
