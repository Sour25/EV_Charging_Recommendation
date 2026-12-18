"use client";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import type { StationFeature } from "../model/dashboard.model";

interface StationMapViewProps {
  stations: StationFeature[];
}

export default function StationMapView({
  stations,
}: StationMapViewProps) {
  return (
    <MapContainer
      center={[12.5657, 104.991]}
      zoom={7}
      scrollWheelZoom={true}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {stations.map((station, index) => {
        const [longitude, latitude] =
          station.geometry.coordinates;

        return (
          <CircleMarker
            key={`${station.properties["Location Name"]}-${index}`}
            center={[latitude, longitude]}
            radius={6}
            pathOptions={{
              color: "#0d9488",
              fillColor: "#14b8a6",
              fillOpacity: 0.8,
            }}
          >
            <Popup>
              <div>
                <strong>
                  {station.properties["Location Name"]}
                </strong>
                <p>
                  Plug Types: {station.properties["Plug Types"]}
                </p>
                <p>
                  Operation Time: {station.properties["Operation Time"]}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}