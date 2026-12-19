"use client";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import {
  RecommendationMapPoint,
} from "../../model/recommendation.model";

interface Props {
  points: RecommendationMapPoint[];
}

export default function RecommendationMapView({
  points,
}: Props) {
  const center: [number, number] = [
    points.reduce((sum, point) => sum + point.latitude, 0) /
      points.length,
    points.reduce((sum, point) => sum + point.longitude, 0) /
      points.length,
  ];

  return (
    <div className="h-[420px] w-full overflow-hidden rounded-lg">
      <MapContainer
        center={center}
        zoom={11}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {points.map((point) => (
          <CircleMarker
            key={point.id}
            center={[point.latitude, point.longitude]}
            radius={9}
            pathOptions={{
              color: "#2563eb",
              fillColor: "#3b82f6",
              fillOpacity: 0.8,
            }}
          >
            <Popup>
              <div className="space-y-1">
                <p className="font-semibold">
                  {point.id}
                </p>

                <p>
                  Population: {point.population.toLocaleString()}
                </p>

                <p>
                  Latitude: {point.latitude.toFixed(5)}
                </p>

                <p>
                  Longitude: {point.longitude.toFixed(5)}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
