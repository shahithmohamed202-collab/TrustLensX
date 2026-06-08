import { useState } from "react";

export default function RoutePlanner() {

  const [destination, setDestination] =
    useState("");

  const startJourney = () => {

    if (!destination) {

      alert(
        "Enter destination first"
      );

      return;
    }

    localStorage.setItem(
      "journeyStarted",
      "true"
    );

    localStorage.setItem(
      "destination",
      destination
    );

    const url =
      `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
const data =
JSON.parse(
localStorage.getItem(
"travelData"
)
) || {};

if(!data.tripHistory)
data.tripHistory=[];

data.tripHistory.push({

destination,

date:
new Date()
.toLocaleDateString(),

status:
"Started"
});

localStorage.setItem(
"travelData",
JSON.stringify(data)
);
    window.open(
      url,
      "_blank"
    );
  };

  return (
    <div className="glass-card">

      <h2>
        🚀 Start Journey
      </h2>

      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e)=>
          setDestination(
            e.target.value
          )
        }
      />

      <button
        className="travel-btn"
        onClick={startJourney}
      >
        Start Journey
      </button>

    </div>
  );
}