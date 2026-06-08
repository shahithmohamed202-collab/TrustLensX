import { useState } from "react";

export default function FuelPredictor() {

  const [distance, setDistance] = useState("");
  const [result, setResult] = useState("");

  const calculateFuel = () => {

    const fuelNeeded = distance / 40;

    const cost = fuelNeeded * 100;

    setResult(`₹${cost.toFixed(0)}`);
  };

  return (
    <div className="glass-card">

      <h2>⛽ Fuel Cost Predictor</h2>

      <input
        type="number"
        placeholder="Distance KM"
        value={distance}
        onChange={(e)=>setDistance(e.target.value)}
      />

      <button onClick={calculateFuel}>
        Calculate
      </button>

      <h3>{result}</h3>

    </div>
  );
}