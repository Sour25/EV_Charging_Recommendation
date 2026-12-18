
"use client";

import { useEffect, useMemo, useState } from "react";

import StationMap from "../../components/StationMap";
import { getStations } from "../../services/api";

import type {
  StationGeoJSON,
  StationFeature,
} from "../../model/dashboard.model";

import {
  MapPin,
  Plug,
  Clock,
  Search,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function StationsPage() {
  const [stations, setStations] = useState<StationGeoJSON | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Fetch stations
  useEffect(() => {
    async function loadStations() {
      try {
        setLoading(true);
        setError("");

        const response = await getStations();
        setStations(response.data);
      } catch (err) {
        console.error("Stations error:", err);
        setError("Unable to load EV stations. Please check your backend.");
      } finally {
        setLoading(false);
      }
    }

    loadStations();
  }, []);

  const stationList = stations?.features || [];

  // Search stations
  const filteredStations = useMemo(() => {
    return stationList.filter((station) => {
      const name = station.properties["Location Name"] || "";
      const plug = station.properties["Plug Types"] || "";

      return `${name} ${plug}`
        .toLowerCase()
        .includes(search.toLowerCase());
    });
  }, [stationList, search]);

  // Count unique plug types
  const plugTypes = useMemo(() => {
    const types = new Set<string>();

    stationList.forEach((station) => {
      const value = station.properties["Plug Types"] || "";

      value.split(/[,;]/).forEach((type) => {
        if (type.trim()) types.add(type.trim());
      });
    });

    return types.size;
  }, [stationList]);

  // Count stations with 24/7 operation
  const allDayStations = useMemo(() => {
    return stationList.filter((station) =>
      /24\s*[/]?\s*7|24\s*hours/i.test(
        station.properties["Operation Time"] || ""
      )
    ).length;
  }, [stationList]);

  return (
    <div className="space-y-7">

      {/* Page Title */}
      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          EV Charging Stations
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Explore EV charging infrastructure and station locations
          across Cambodia.
        </p>
      </section>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* Overview Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        {/* Total Stations */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Total EV Stations
              </p>

              <h2 className="mt-3 text-2xl font-bold">
                {loading ? "..." : stationList.length.toLocaleString()}
              </h2>
            </div>

            <div className="rounded-xl bg-teal-100 p-3 text-teal-600">
              <MapPin size={23} />
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Registered charging locations
          </p>
        </div>

        {/* Plug Types */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Available Plug Types
              </p>

              <h2 className="mt-3 text-2xl font-bold">
                {loading ? "..." : plugTypes}
              </h2>
            </div>

            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <Plug size={23} />
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Unique connector types in the dataset
          </p>
        </div>

        {/* Operating 24/7 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                24/7 Stations
              </p>

              <h2 className="mt-3 text-2xl font-bold">
                {loading ? "..." : allDayStations}
              </h2>
            </div>

            <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
              <Clock size={23} />
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Stations listed as operating all day
          </p>
        </div>

      </section>

      {/* Map Section */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-slate-900">
              EV Station Locations
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Geographic distribution of charging stations across Cambodia
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-teal-700">
            <span className="h-3 w-3 rounded-full bg-teal-500" />
            Charging Station
          </div>
        </div>

        {loading ? (
            <div className="flex h-[550px] items-center justify-center text-slate-500">
                <Loader2 className="mr-2 animate-spin" />
                Loading station locations...
            </div>
            ) : error ? (
            <div className="flex h-[550px] items-center justify-center text-red-500">
                Failed to load station locations.
            </div>
            ) : stations && stations.features.length > 0 ? (
            <StationMap stations={stations.features} />
            ) : (
            <div className="flex h-[550px] items-center justify-center text-slate-500">
                No station locations available.
            </div>
            )}
      </section>

      {/* Station List */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-slate-900">
              Charging Station List
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Showing {filteredStations.length.toLocaleString()} of{" "}
              {stationList.length.toLocaleString()} stations
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search station or plug type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Station Name</th>
                <th className="px-4 py-3">Plug Types</th>
                <th className="px-4 py-3">Operation Time</th>
                <th className="px-4 py-3">Latitude</th>
                <th className="px-4 py-3">Longitude</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStations.map((station, index) => {
                const [longitude, latitude] =
                  station.geometry.coordinates;

                return (
                  <tr
                    key={`${station.properties["Location Name"]}-${index}`}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 font-medium text-slate-900">
                      {station.properties["Location Name"] || "Unknown"}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {station.properties["Plug Types"] || "N/A"}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {station.properties["Operation Time"] || "N/A"}
                    </td>

                    <td className="px-4 py-4 text-slate-500">
                      {latitude.toFixed(5)}
                    </td>

                    <td className="px-4 py-4 text-slate-500">
                      {longitude.toFixed(5)}
                    </td>
                  </tr>
                );
              })}

              {filteredStations.length === 0 && !loading && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-slate-500"
                  >
                    No charging stations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
