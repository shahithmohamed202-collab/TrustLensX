export default function MapPage() {
  return (
    <div className="page-container">

      <h1>🗺 Travel Navigation</h1>

      <iframe
        title="map"
        width="100%"
        height="600"
        style={{ borderRadius: "20px" }}
        src="https://maps.google.com/maps?q=Pollachi&t=&z=13&ie=UTF8&iwloc=&output=embed"
      />

    </div>
  );
}