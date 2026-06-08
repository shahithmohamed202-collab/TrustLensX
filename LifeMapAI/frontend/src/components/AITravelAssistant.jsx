import { useState } from "react";
import { travelCategories } from "../data/travelCategories";
import { indiaTravelData } from "../data/indiaTravelData";

const formatList = (items) =>
  items && items.length ? items.map((item) => `• ${item}`).join("\n") : "";

const buildPlaceResponse = (destination) => `
${destination.title}

🧳 Travel Type:
${destination.type}

📅 Duration:
${destination.duration}

💰 Budget:
${destination.budget}

📍 Top Attractions:
${formatList(destination.attractions)}

🍴 Local Favorites:
${formatList(destination.foods)}

🌤 Best Time to Visit:
${destination.bestTime}
`;

const buildCategoryResponse = (category) => `
${category.title}

📍 Recommended Places:
${formatList(category.places)}

🌤 Best Time:
${category.bestTime}
`;

const popularResponse = () => {
  const topPlaces = Object.values(indiaTravelData)
    .slice(0, 12)
    .map((destination) => `• ${destination.title}`)
    .join("\n");

  return `
🤖 LifeMap AI Explorer

Top India Destinations:
${topPlaces}

Try a search like:
• Plan Goa Trip
• Best Hill Stations
• Heritage Tour in Rajasthan
• Top Wildlife Safaris
• Spiritual Destinations
`;
};

const findPlaceMatch = (query) => {
  const normalized = query.toLowerCase().trim();

  return Object.keys(indiaTravelData).find((key) => {
    const destination = indiaTravelData[key];
    const title = destination.title.toLowerCase();
    const type = (destination.type || "").toLowerCase();
    const state = (destination.state || "").toLowerCase();

    if (normalized.includes(key)) {
      return true;
    }

    if (title.includes(normalized)) {
      return true;
    }

    if (type && normalized.includes(type)) {
      return true;
    }

    if (state && normalized.includes(state)) {
      return true;
    }

    if (destination.aliases?.some((alias) => normalized.includes(alias.toLowerCase()))) {
      return true;
    }

    return false;
  });
};

const findCategoryMatch = (query) => {
  const normalized = query.toLowerCase().trim();

  return Object.keys(travelCategories).find((key) => {
    const category = travelCategories[key];

    if (normalized.includes(key)) {
      return true;
    }

    if (category.title.toLowerCase().includes(normalized)) {
      return true;
    }

    if (category.aliases?.some((alias) => normalized.includes(alias.toLowerCase()))) {
      return true;
    }

    return false;
  });
};

const sampleQueries = [
  "Plan Goa Trip",
  "Best Hill Stations",
  "Heritage Tour in Rajasthan",
  "South India Beaches",
  "Wildlife Safari",
  "Spiritual Escape",
];

export default function AITravelAssistant() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState(
    "Ask LifeMap AI about any Indian destination, travel style, or region."
  );

  const processQuery = (query) => {
    const normalized = query.toLowerCase().trim();

    setQuestion(query);

    if (!normalized) {
      setResponse(
        "Type a destination, travel style, state, or region to begin your plan."
      );
      return;
    }

    const placeKey = findPlaceMatch(normalized);

    if (placeKey) {
      setResponse(buildPlaceResponse(indiaTravelData[placeKey]));
      return;
    }

    const categoryKey = findCategoryMatch(normalized);

    if (categoryKey) {
      setResponse(buildCategoryResponse(travelCategories[categoryKey]));
      return;
    }

    if (
      normalized.includes("top") ||
      normalized.includes("popular") ||
      normalized.includes("best") ||
      normalized.includes("must visit") ||
      normalized.includes("recommend")
    ) {
      setResponse(popularResponse());
      return;
    }

    setResponse(`
I couldn't find an exact match for "${query}".

Try searches like:
• Plan Goa Trip
• Best Hill Stations
• Heritage Tour in Rajasthan
• Wildlife Safari in India
• Spiritual Destinations

You can also ask by state, region, or travel mood.
`);
  };

  const handleAsk = () => processQuery(question);
  const handleExample = (query) => processQuery(query);

  return (
    <section id="assistant" className="glass-section">
      <h2 className="section-title">🤖 LifeMap AI Assistant</h2>

      <div className="ai-card">
        <div className="ai-input-row">
          <input
            type="text"
            placeholder="Plan Goa Trip"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button onClick={handleAsk}>Ask AI</button>
        </div>

        <div className="ai-suggestions">
          {sampleQueries.map((item) => (
            <button
              key={item}
              type="button"
              className="suggestion-chip"
              onClick={() => handleExample(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <pre className="ai-response">{response}</pre>
      </div>
    </section>
  );
}
