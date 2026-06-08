export default function Shop() {
  return (
    <div className="page-container">

      <h1>🛒 Travel Shop</h1>

      <div className="shop-grid">

        <a
          href="https://www.amazon.in"
          target="_blank"
          rel="noreferrer"
          className="glass-card"
        >
          Amazon Travel Gear
        </a>

        <a
          href="https://www.flipkart.com"
          target="_blank"
          rel="noreferrer"
          className="glass-card"
        >
          Flipkart Travel Essentials
        </a>

      </div>

    </div>
  );
}