"use client";

import dynamic from "next/dynamic";
import type { StationFeature } from "../model/dashboard.model";

const StationMapView = dynamic(
  () => import("./StationMapView"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[500px] items-center justify-center rounded-xl bg-slate-100">
        Loading map...
      </div>
    ),
  }
);

interface StationMapProps {
  stations: StationFeature[];
}

export default function StationMap({ stations }: StationMapProps) {
  return (
    <div className="h-[500px] w-full overflow-hidden rounded-xl">
      <StationMapView stations={stations} />
    </div>
  );
}