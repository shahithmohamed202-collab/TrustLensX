import { useEffect, useState } from "react";

export default function ClimatePanel() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          // Check live coordinates
          console.log("Latitude:", lat);
          console.log("Longitude:", lon);

          setLocation({
            lat,
            lon,
          });

          const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
          );

          const data = await response.json();

          console.log("Weather Data:", data);

          if (data.cod === 200) {
            setWeather(data);
          } else {
            console.error("Weather API Error:", data);
          }
        } catch (error) {
          console.error("Weather Fetch Error:", error);
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.error("Geolocation Error:", error);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  return (
    <div className="glass-card">
      <h2>🌦 Live Weather</h2>

      {loading ? (
        <p>Loading Weather...</p>
      ) : weather ? (
        <>
          <h1>{weather.main?.temp}°C</h1>

          <p>📍 {weather.name}</p>

          <p>☁ {weather.weather?.[0]?.description}</p>

          <p>💧 Humidity: {weather.main?.humidity}%</p>

          <p>💨 Wind: {weather.wind?.speed} m/s</p>

          <hr
            style={{
              margin: "15px 0",
              opacity: 0.2,
            }}
          />

          <p>
            📌 Lat: {location?.lat?.toFixed(6)}
          </p>

          <p>
            📌 Lon: {location?.lon?.toFixed(6)}
          </p>
        </>
      ) : (
        <p>Unable to fetch weather data</p>
      )}
    </div>
  );
}