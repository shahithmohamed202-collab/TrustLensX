import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function TravelMap() {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>🌍 Travel Map</h2>

      <MapContainer
        center={[11.0168, 76.9558]}
        zoom={6}
        style={{
          height: "500px",
          width: "100%",
          borderRadius: "20px",
          marginTop: "20px"
        }}
      >
        <TileLayer
          attribution="OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[10.6585, 77.0087]}>
          <Popup>📍 Pollachi</Popup>
        </Marker>

        <Marker position={[11.0168, 76.9558]}>
          <Popup>📍 Coimbatore</Popup>
        </Marker>

        <Marker position={[12.9716, 77.5946]}>
          <Popup>📍 Bangalore</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default TravelMap;