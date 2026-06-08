import { useEffect, useState } from "react";
import { calculateDistance } from "../utils/haversine";

export default function LocationTracker() {

  const [location, setLocation] = useState("Waiting...");
  const [distance, setDistance] = useState(0);

  useEffect(() => {

    let previousPosition = null;

    const watchId =
      navigator.geolocation.watchPosition(

        (position) => {

          const lat =
            position.coords.latitude;

          const lng =
            position.coords.longitude;

          setLocation(
            `${lat.toFixed(5)}, ${lng.toFixed(5)}`
          );

          if (previousPosition) {

            const km =
              calculateDistance(
                previousPosition.lat,
                previousPosition.lng,
                lat,
                lng
              );

            const storedData =
              JSON.parse(
                localStorage.getItem(
                  "travelData"
                )
              ) || {
                totalKm: 0
              };

            storedData.totalKm += km;

storedData.xp +=
Math.floor(km);

            localStorage.setItem(
              "travelData",
              JSON.stringify(storedData)
            );

            setDistance(
              storedData.totalKm.toFixed(2)
            );
          }

          previousPosition = {
            lat,
            lng
          };
        },

        (error) => {
          console.log(error);
        },

        {
          enableHighAccuracy: true
        }
      );

    return () => {
      navigator.geolocation.clearWatch(
        watchId
      );
    };

  }, []);

  return (
    <div className="glass-card">

      <h3>📍 Live GPS</h3>

      <p>{location}</p>

      <h3>🚗 Travelled</h3>

      <p>{distance} KM</p>

    </div>
  );
}