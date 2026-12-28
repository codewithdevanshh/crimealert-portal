import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function LocationPicker({ onLocationSelect, initialPosition }) {
  const [currentPosition, setCurrentPosition] = useState(null);
  const [markerPosition, setMarkerPosition] = useState(null);

  // Set initial marker position from prop or geolocation
  useEffect(() => {
    if (initialPosition && initialPosition.length === 2) {
      setCurrentPosition(initialPosition);
      setMarkerPosition(initialPosition);
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const posArr = [pos.coords.latitude, pos.coords.longitude];
          setCurrentPosition(posArr);
          setMarkerPosition(posArr);
        }
      );
    }
  }, [initialPosition]);

  // Recenter the map when markerPosition changes
  function RecenterMap({ position }) {
    const map = useMap();
    useEffect(() => {
      if (position) {
        map.setView(position);
      }
    }, [position, map]);
    return null;
  }

  function LocationMarker() {
    useMapEvents({
      click(e) {
        const selPos = [e.latlng.lat, e.latlng.lng];
        setMarkerPosition(selPos);
        onLocationSelect({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    });
    return null;
  }

  if (!currentPosition || !markerPosition) {
    return <div>Loading map and fetching your location...</div>;
  }

  return (
    <div>
      <MapContainer
        center={markerPosition}
        zoom={15} // <-- Set zoom to 15 for ~3x3km area
        style={{ height: 300, width: 350 }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationMarker />
        <RecenterMap position={markerPosition} />
        <Marker position={markerPosition} />
      </MapContainer>
      <p style={{ fontSize: "0.95rem", color: "#1976d2", marginTop: 8 }}>
        Click on the map to select a location.
      </p>
    </div>
  );
}