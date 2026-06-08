export default function TravelServices() {

  const openSearch = (query) => {
    window.open(
      `https://www.google.com/maps/search/${query}`,
      "_blank"
    );
  };

  return (
    <section
  id="explore"
  className="services-section"
>

      <h2 className="section-title">
        🌍 Travel Services Hub
      </h2>

      <div className="services-grid">

        <div
          className="service-card"
          onClick={() =>
            openSearch("hotels near me")
          }
        >
          🏨
          <h3>Hotels</h3>
        </div>

        <div
          className="service-card"
          onClick={() =>
            openSearch("restaurants near me")
          }
        >
          🍽
          <h3>Restaurants</h3>
        </div>

        <div
          className="service-card"
          onClick={() =>
            openSearch("fuel station near me")
          }
        >
          ⛽
          <h3>Fuel Stations</h3>
        </div>

        <div
          className="service-card"
          onClick={() =>
            openSearch("bike mechanic near me")
          }
        >
          🏍
          <h3>Mechanics</h3>
        </div>

        <div
          className="service-card"
          onClick={() =>
            openSearch("hospital near me")
          }
        >
          🏥
          <h3>Hospitals</h3>
        </div>

        <div
          className="service-card"
          onClick={() =>
            window.open(
              "https://www.amazon.in",
              "_blank"
            )
          }
        >
          🛒
          <h3>Travel Shop</h3>
        </div>

      </div>

    </section>
  );
}