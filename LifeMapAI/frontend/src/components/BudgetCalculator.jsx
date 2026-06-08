import { useState } from "react";

export default function BudgetCalculator() {

  const [distance, setDistance] = useState("");
  const [mileage, setMileage] = useState("");
  const [fuelPrice, setFuelPrice] = useState("");

  const [result, setResult] = useState(null);

  const calculateBudget = () => {

    const fuelNeeded = distance / mileage;

    const fuelCost = fuelNeeded * fuelPrice;

    const hotelCost = Math.round(distance * 0.5);

    const foodCost = Math.round(distance * 0.3);

    const total =
      fuelCost + hotelCost + foodCost;

    setResult({
      fuelNeeded: fuelNeeded.toFixed(2),
      fuelCost: fuelCost.toFixed(0),
      hotelCost,
      foodCost,
      total: total.toFixed(0),
    });
  };

  return (
    <section className="budget-section">

      <h2 className="section-title">
        ⛽ Smart Budget Calculator
      </h2>

      <div className="budget-card">

        <input
          type="number"
          placeholder="Distance (KM)"
          value={distance}
          onChange={(e) =>
            setDistance(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Mileage (KM/L)"
          value={mileage}
          onChange={(e) =>
            setMileage(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Fuel Price"
          value={fuelPrice}
          onChange={(e) =>
            setFuelPrice(e.target.value)
          }
        />

        <button onClick={calculateBudget}>
          Calculate Budget
        </button>

        {result && (
          <div className="budget-result">

            <h3>
              Fuel Needed:
              {result.fuelNeeded} L
            </h3>

            <h3>
              Fuel Cost:
              ₹{result.fuelCost}
            </h3>

            <h3>
              Hotel Budget:
              ₹{result.hotelCost}
            </h3>

            <h3>
              Food Budget:
              ₹{result.foodCost}
            </h3>

            <h2>
              Total Budget:
              ₹{result.total}
            </h2>

          </div>
        )}

      </div>

    </section>
  );
}