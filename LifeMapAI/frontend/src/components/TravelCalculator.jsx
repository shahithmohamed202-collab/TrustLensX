import { useState } from "react";

export default function TravelCalculator() {
  const [distance, setDistance] = useState("");
  const [mileage, setMileage] = useState("");
  const [fuelPrice, setFuelPrice] = useState("");

  const fuelNeeded =
    distance && mileage ? distance / mileage : 0;

  const totalCost =
    fuelNeeded * fuelPrice;

  return (
    <section className="glass-section">
      <h2>⛽ Travel Cost Calculator</h2>

      <input
        placeholder="Distance KM"
        onChange={(e)=>setDistance(e.target.value)}
      />

      <input
        placeholder="Mileage KM/L"
        onChange={(e)=>setMileage(e.target.value)}
      />

      <input
        placeholder="Fuel Price"
        onChange={(e)=>setFuelPrice(e.target.value)}
      />

      <h3>Fuel Needed: {fuelNeeded.toFixed(1)} L</h3>

      <h3>Estimated Cost: ₹{totalCost.toFixed(0)}</h3>
    </section>
  );
}