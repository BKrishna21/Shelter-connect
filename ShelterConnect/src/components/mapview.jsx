

import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix leaflet icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const MapView = ({ shelters }) => {
  const defaultCenter = [20.5937, 78.9629]; // India lat/lng

  return (
    <div className=" h-[500px] w-[700px] rounded-lg shadow-lg overflow-hidden">
      <MapContainer
        center={defaultCenter}
        zoom={5}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {shelters.map((shelter) => {
          const lat = parseFloat(shelter?.location?.lat);
          const lng = parseFloat(shelter?.location?.lng);
          if (!lat || !lng) return null;

          return (
            <Marker key={shelter._id} position={[lat, lng]}>
              <Popup>
                <strong>{shelter.title}</strong>
                <br />
                {shelter.location?.address || "No address provided"}
                <br />
                Capacity: {shelter.capacity}
                <br />
                {shelter.availability ? "✅ Available" : "❌ Full"}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default MapView;

