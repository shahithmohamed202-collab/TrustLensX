import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import { motion } from "framer-motion";
import { addTrip } from "../data/travelData";
import "leaflet/dist/leaflet.css";

const destinationOptions = {
  Goa: { coords: [15.2993, 74.1240], state: "Goa" },
  Ooty: { coords: [11.4064, 76.6950], state: "Tamil Nadu" },
  Munnar: { coords: [10.0892, 77.0595], state: "Kerala" },
  Jaipur: { coords: [26.9124, 75.7873], state: "Rajasthan" },
  Leh: { coords: [34.1526, 77.5770], state: "Ladakh" },
};

const toRad = (x) => (x * Math.PI) / 180;
const haversine = (from, to) => {
  const R = 6371;
  const dLat = toRad(to[0] - from[0]);
  const dLon = toRad(to[1] - from[1]);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from[0])) *
      Math.cos(toRad(to[0])) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
};

export default function JourneyPage() {
  const [currentLocation, setCurrentLocation] = useState([11.0168, 76.9558]);
  const [destination, setDestination] = useState("Goa");
  const [distance, setDistance] = useState(0);
  const [eta, setEta] = useState("--");
  const [fuel, setFuel] = useState("--");
  const [budget, setBudget] = useState("--");
  const [message, setMessage] = useState("");
  const [route, setRoute] = useState([currentLocation, destinationOptions[destination].coords]);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = [position.coords.latitude, position.coords.longitude];
        setCurrentLocation(coords);
        setRoute([coords, destinationOptions[destination].coords]);
      },
      () => undefined,
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }, []);

  useEffect(() => {
    const target = destinationOptions[destination]?.coords || destinationOptions.Goa.coords;
    setRoute([currentLocation, target]);
  }, [currentLocation, destination]);

  const handleStartJourney = () => {
    const target = destinationOptions[destination]?.coords || destinationOptions.Goa.coords;
    const tripDistance = haversine(currentLocation, target);
    const calculatedEta = `${Math.max(1, Math.round(tripDistance / 60))}h ${Math.round((tripDistance % 60) / 2)}m`;
    const fuelEstimate = Math.max(1, Math.round(tripDistance / 25));
    const budgetEstimate = Math.max(800, tripDistance * 42);

    setDistance(tripDistance);
    setEta(calculatedEta);
    setFuel(`${fuelEstimate} L`);
    setBudget(`₹${budgetEstimate}`);
    setMessage(`Route ready: ${currentLocation[0].toFixed(2)},${currentLocation[1].toFixed(2)} → ${destination}`);

    addTrip({
      destination,
      distance: tripDistance,
      date: new Date().toISOString(),
    });
  };

  const analysisRows = useMemo(
    () => [
      { label: "Distance", value: `${distance} km` },
      { label: "ETA", value: eta },
      { label: "Fuel Est.", value: fuel },
      { label: "Budget Est.", value: budget },
    ],
    [distance, eta, fuel, budget],
  );

  return (
    <div className="page-shell journey-page">
      <motion.header
        className="page-hero glass-card"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <span className="eyebrow">Phase 4 • Smart Journey</span>
          <h1>Start Your Live Route</h1>
          <p>Use your current position, choose a destination, and preview a route with travel intelligence.</p>
        </div>
        <button className="primary-btn" type="button" onClick={handleStartJourney}>
          Begin Journey
        </button>
      </motion.header>

      <div className="journey-grid">
        <section className="journey-panel glass-card">
          <h2>Journey Planner</h2>
          <div className="travel-form">
            <label>
              Destination
              <select value={destination} onChange={(e) => setDestination(e.target.value)}>
                {Object.keys(destinationOptions).map((key) => (
                  <option key={key} value={key}>{key}</option>
                ))}
              </select>
            </label>

            <label>
              Current Location
              <input value={`${currentLocation[0].toFixed(4)}, ${currentLocation[1].toFixed(4)}`} readOnly />
            </label>

            <div className="journey-summary">
              {analysisRows.map((item) => (
                <div key={item.label} className="metric-card">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

            <p className="micro-copy">Fuel, ETA, budget, and route planning are calculated instantly for demo travel flows.</p>
          </div>
        </section>

        <section className="journey-map glass-card">
          <h2>Live Route Preview</h2>
          <MapContainer center={route[0]} zoom={6} className="journey-leaflet">
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="OpenStreetMap" />
            <Marker position={route[0]}>
              <Popup>Current Location</Popup>
            </Marker>
            <Marker position={route[1]}>
              <Popup>{destination}</Popup>
            </Marker>
            <Polyline positions={route} pathOptions={{ color: "#7c3aed", weight: 4, dashArray: "8" }} />
          </MapContainer>
        </section>
      </div>

      {message ? <div className="status-banner glass-card">{message}</div> : null}
    </div>
  );
}
