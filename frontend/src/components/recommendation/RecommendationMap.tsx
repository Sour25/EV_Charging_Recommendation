"use client";

import dynamic from "next/dynamic";
import {
  RecommendationItem,
  RecommendationMapPoint,
} from "../../model/recommendation.model";

interface Props {
  recommendations: RecommendationItem[];
}

const RecommendationMapView = dynamic(
  () => import("./RecommendationMapView"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-xl bg-gray-100">
        Loading map...
      </div>
    ),
  }
);

function getNumber(value: unknown): number | null {
  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

export default function RecommendationMap({
  recommendations,
}: Props) {
  const points: RecommendationMapPoint[] = recommendations
    .map((item, index) => {
      const latitude = getNumber(item.latitude ?? item.lat);
      const longitude = getNumber(
        item.longitude ?? item.lon ?? item.lng
      );

      if (
        latitude === null ||
        longitude === null ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
      ) {
        return null;
      }

      return {
        id: String(item.grid_id ?? item.id ?? `Grid ${index + 1}`),
        latitude,
        longitude,
        population: Number(item.pop) || 0,
      };
    })
    .filter(
      (point): point is RecommendationMapPoint => point !== null
    );

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Recommended Locations Map
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Geographic view of population-ranked grid cells.
        </p>
      </div>

      {points.length > 0 ? (
        <RecommendationMapView points={points} />
      ) : (
        <div className="flex h-[300px] flex-col items-center justify-center rounded-lg bg-gray-50 px-6 text-center">
          <p className="font-medium text-gray-700">
            Location coordinates unavailable
          </p>

          <p className="mt-2 max-w-md text-sm text-gray-500">
            Your recommendation API currently needs to return
            latitude and longitude for each grid cell before
            these locations can be displayed on the map.
          </p>
        </div>
      )}

      <p className="mt-3 text-xs text-gray-500">
        {points.length} of {recommendations.length} recommendations
        have valid coordinates.
      </p>
    </div>
  );
}
