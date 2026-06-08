import { motion } from "framer-motion";
import { indiaTravelData } from "../data/indiaTravelData";
import { travelCategories } from "../data/travelCategories";
import { useState } from "react";
import { addToBucketList, getBucketList } from "../data/travelData";

export default function ExploreIndiaPage() {
  const [addedKeys, setAddedKeys] = useState(() => (getBucketList() || []).map((i) => i.key || i.title || i.id));

  const handleAdd = (key, place) => {
    addToBucketList({ key, title: place.title, type: place.type });
    setAddedKeys((s) => [key, ...s]);
  };

  return (
    <div className="page-shell explore-page">
      <motion.header
        className="page-hero glass-card"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <span className="eyebrow">Phase 6 • India Explorer</span>
          <h1>Top 100+ Places of India</h1>
          <p>Discover premium destinations, region-based planning, and bucket-list cards for every traveler.</p>
        </div>
      </motion.header>

      <section className="section-panel glass-card">
        <h2>Explore by category</h2>
        <div className="category-grid">
          {Object.keys(travelCategories).map((key) => {
            const category = travelCategories[key];
            return (
              <article key={key} className="feature-card">
                <h3>{category.title}</h3>
                <p>{category.description || category.bestTime}</p>
                <div className="badge">{category.places?.length || 0} picks</div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-panel glass-card">
        <h2>Featured destinations</h2>
        <div className="destination-grid">
          {Object.entries(indiaTravelData).map(([key, place]) => (
            <article key={key} className="destination-card">
              <div className="destination-header">
                <h3>{place.title}</h3>
                <span>{place.type}</span>
              </div>
              <div className="destination-details">
                <p>{place.budget}</p>
                <p>{place.bestTime}</p>
              </div>
              <div className="destination-meta">
                <div>
                  <strong>Top attractions</strong>
                  <p>{place.attractions.slice(0, 3).join(", ")}</p>
                </div>
                <div>
                  <strong>Food</strong>
                  <p>{place.foods.slice(0, 3).join(", ")}</p>
                </div>
              </div>
              <button
                className="secondary-btn"
                type="button"
                onClick={() => handleAdd(key, place)}
                disabled={addedKeys.includes(key)}
              >
                {addedKeys.includes(key) ? "Added" : "Add to Bucket List"}
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
