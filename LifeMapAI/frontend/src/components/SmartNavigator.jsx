import { useState, useEffect } from "react";
import { addTrip, getTravelData } from "../data/travelData";

export default function SmartNavigator() {
  const [destination, setDestination] = useState("");
  const [currentLocation, setCurrentLocation] = useState(null);
  const [journeyStarted, setJourneyStarted] = useState(false);
  const [distance, setDistance] = useState(0);
  const [travelTime, setTravelTime] = useState(0);
  const [fuelCost, setFuelCost] = useState(0);
  const [stats, setStats] = useState(getTravelData());

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          console.log("Location access denied");
        }
      );
    }
  }, []);

  const cityDistances = {
    chennai: 170,
    coimbatore: 40,
    ooty: 85,
    madurai: 215,
    trichy: 135,
    salem: 95,
    erode: 55,
    munnar: 160,
    kochi: 180,
    bangalore: 360,
    mysore: 240,
    goa: 650,
    hyderabad: 900,
    mumbai: 1350,
    delhi: 2500,
    ladakh: 3400,
  };

  const estimateTrip = () => {
    const city = destination.toLowerCase().trim();
    const estimatedDistance = cityDistances[city] || 120;
    const estimatedTime = Math.max(1, Math.ceil(estimatedDistance / 55));
    const estimatedFuel = Math.max(1, Math.round(estimatedDistance / 40));

    setDistance(estimatedDistance);
    setTravelTime(estimatedTime);
    setFuelCost(estimatedFuel);
  };

  const startNavigation = () => {
    if (!destination) {
      alert("Enter a destination before starting the journey.");
      return;
    }

    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`,
      "_blank"
    );
    setJourneyStarted(true);
  };

  const endJourney = () => {
    if (!journeyStarted) {
      alert("No active journey to end.");
      return;
    }

    const updatedData = addTrip({ destination, distance, date: new Date().toISOString() });
    setStats(updatedData);
    setJourneyStarted(false);
    setDestination("");
    setDistance(0);
    setTravelTime(0);
    setFuelCost(0);

    alert(`Journey saved!\nDistance: ${distance} KM\nXP Earned: ${Math.floor(distance / 10)} XP`);
  };

  return (
    <section id="navigator" className="glass-section">
      <h2>🧭 Smart Navigator</h2>

      <div className="glass-card">
        <h3>📍 Current Location</h3>
        {currentLocation ? (
          <>
            <p>Latitude: {currentLocation.lat.toFixed(4)}</p>
            <p>Longitude: {currentLocation.lng.toFixed(4)}</p>
          </>
        ) : (
          <p>Detecting location...</p>
        )}

        <input
          type="text"
          placeholder="Enter Indian city or destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <div className="navigator-row">
          <button onClick={estimateTrip}>📊 Estimate Trip</button>
          <button onClick={startNavigation}>🚀 Start Journey</button>
          <button onClick={endJourney}>🛑 End Journey</button>
        </div>

        {distance > 0 && (
          <div className="navigator-summary">
            <p>Distance: {distance} KM</p>
            <p>Travel Time: {travelTime} Hours</p>
            <p>Fuel Estimate: {fuelCost} L</p>
          </div>
        )}

        <div className="navigator-status">
          <p>Status: {journeyStarted ? "🟢 Active Journey" : "🔴 No Journey"}</p>
          <p>Total logged trips: {stats.totalTrips || 0}</p>
          <p>Total KM: {stats.totalKm || 0}</p>
        </div>
      </div>
    </section>
  );
}
