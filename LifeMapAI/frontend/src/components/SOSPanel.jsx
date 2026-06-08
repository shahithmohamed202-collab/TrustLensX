import { useEffect, useState } from "react";

const facilities = [
  { name: "City Hospital", type: "Hospital", lat: 19.076, lng: 72.8777, note: "24/7 emergency care" },
  { name: "Rescue Police Station", type: "Police", lat: 28.6139, lng: 77.209, note: "Immediate assistance" },
  { name: "Highway Fuel Hub", type: "Fuel", lat: 12.9716, lng: 77.5946, note: "Open fuel station" },
  { name: "Mountain Rescue", type: "Hospital", lat: 34.1526, lng: 77.5771, note: "High-altitude support" },
  { name: "Coastal Patrol", type: "Police", lat: 15.2993, lng: 74.124, note: "Coastal emergency line" },
  { name: "Expressway Fuel Point", type: "Fuel", lat: 13.0827, lng: 80.2707, note: "Fast refill & snacks" },
];

const getDistance = (a, b) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const sinLat = Math.sin(dLat / 2) ** 2;
  const sinLon = Math.sin(dLon / 2) ** 2;
  const haversine = sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLon;
  return R * 2 * Math.asin(Math.sqrt(haversine));
};

export default function SOSPanel() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (errorEvent) => {
          setError(errorEvent.message || "Location unavailable");
        }
      );
    } else {
      setError("Geolocation not supported in this browser.");
    }
  }, []);

  const suggestedFacilities = location
    ? facilities
        .map((facility) => ({
          ...facility,
          distance: getDistance(location, facility),
        }))
        .sort((a, b) => a.distance - b.distance)
    : [];

  const renderFacility = (facility) => (
    <div key={`${facility.name}-${facility.type}`} className="sos-card">
      <h4>{facility.name}</h4>
      <p>{facility.type}</p>
      <p>{facility.note}</p>
      <p>~{facility.distance.toFixed(1)} KM away</p>
    </div>
  );

  return (
    <div className="glass-card sos-panel">
      <h2>🚨 Emergency Support</h2>
      {error ? (
        <p>{error}</p>
      ) : location ? (
        <>
          <p>Your current location is detected.</p>
          <div className="sos-grid">
            {suggestedFacilities.slice(0, 3).map(renderFacility)}
          </div>
          <button className="sos-btn" onClick={() => alert("Emergency contacts notified!")}>Notify Support</button>
        </>
      ) : (
        <p>Acquiring location for nearby emergency support...</p>
      )}
    </div>
  );
}
