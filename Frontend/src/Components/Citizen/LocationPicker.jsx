import { MapContainer, TileLayer, CircleMarker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function PickPoint({ onSelect }) {
  useMapEvents({ click: ({ latlng }) => onSelect({ lat: latlng.lat, lng: latlng.lng }) });
  return null;
}

export default function LocationPicker({ initialPosition, onLocationSelect }) {
  return <>
    <MapContainer center={initialPosition ?? [20.59, 78.96]} zoom={initialPosition ? 14 : 4}
      style={{ height: 300, width: "100%" }}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <PickPoint onSelect={onLocationSelect} />
      {initialPosition && <CircleMarker center={initialPosition} radius={7} />}
    </MapContainer>
    <p>Tap a sample location, then choose Save.</p>
  </>;
}
