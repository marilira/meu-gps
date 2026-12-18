import { MapContainer, TileLayer, Marker, Circle } from "react-leaflet";

import "leaflet/dist/leaflet.css";

export default function Map({ location }) {
  if (!location) {
    return <div>Aguardadando localização para carregar o mapa...</div>;
  }

  const position = [location.latitude, location.longitude];

  return (
    <MapContainer
      center={position}
      zoom={16}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={position} />

      <Circle center={position} radius={location.accuracy} />
    </MapContainer>
  );
}
