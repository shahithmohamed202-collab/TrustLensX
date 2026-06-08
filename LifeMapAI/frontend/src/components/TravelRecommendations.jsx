export default function TravelRecommendations() {
  const recommendations = [
    {
      place: "Ladakh",
      reason: "Perfect for bikers and mountain lovers"
    },
    {
      place: "Goa",
      reason: "Best beach destination this month"
    },
    {
      place: "Manali",
      reason: "Great weather and adventure rides"
    }
  ];

  return (
    <section className="recommend-section">
      <h2>🤖 AI Travel Recommendations</h2>

      <div className="recommend-grid">
        {recommendations.map((item, index) => (
          <div className="glass-card" key={index}>
            <h3>{item.place}</h3>
            <p>{item.reason}</p>
          </div>
        ))}
      </div>
    </section>
  );
}