import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

function MapUpdater({ position }) {
    const map = useMap();

    const latitude = position[0];
    const longitude = position[1];

    useEffect(() => {
        map.setView([latitude, longitude], map.getZoom());
    }, [map, latitude, longitude]);

    return null;
}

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
      <MapUpdater position={position} />
      
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={position} />

      <Circle center={position} radius={location.accuracy} />
    </MapContainer>
  );
}
