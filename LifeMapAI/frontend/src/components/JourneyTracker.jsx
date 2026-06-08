import { useState, useRef } from "react";
import {
  getTravelData,
  saveTravelData
} from "../data/travelData";

import {
  calculateDistance
} from "../utils/distanceCalculator";

export default function JourneyTracker() {

  const [tracking, setTracking] =
    useState(false);

  const [distance, setDistance] =
    useState(0);

  const watchId = useRef(null);

  const previousPosition =
    useRef(null);

  const startJourney = () => {

    setDistance(0);

    setTracking(true);

    watchId.current =
      navigator.geolocation.watchPosition(
        (position) => {

          const current = {
            lat:
              position.coords.latitude,
            lng:
              position.coords.longitude,
          };

          if (previousPosition.current) {

            const km =
              calculateDistance(
                previousPosition.current.lat,
                previousPosition.current.lng,
                current.lat,
                current.lng
              );

            setDistance(
              (prev) => prev + km
            );
          }

          previousPosition.current =
            current;
        }
      );
  };

  const stopJourney = () => {

    navigator.geolocation.clearWatch(
      watchId.current
    );

    const data =
      getTravelData();

    data.totalKm +=
      Number(distance.toFixed(2));

    data.totalTrips += 1;

    data.xp += Math.floor(distance);

    saveTravelData(data);

    setTracking(false);

    alert(
      `Journey Saved 🚀 ${distance.toFixed(2)} KM`
    );
  };

  return (
    <div className="glass-card">

      <h2>
        🚴 Live Journey Tracker
      </h2>

      <h3>
        {distance.toFixed(2)} KM
      </h3>

      {!tracking ? (
        <button
          className="travel-btn"
          onClick={startJourney}
        >
          Start Journey
        </button>
      ) : (
        <button
          className="travel-btn"
          onClick={stopJourney}
        >
          End Journey
        </button>
      )}

    </div>
  );
}