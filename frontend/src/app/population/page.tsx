
"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Loader2,
  AlertCircle,
  MapPin,
  Grid3X3,
  Calculator,
  Globe2,
  Info,
  ArrowUpRight,
  Database,
  Activity,
} from "lucide-react";

import { getPopulationSummary } from "../../services/api";
import type { PopulationSummaryResponse } from "../../model/dashboard.model";

export default function PopulationPage() {
  const [population, setPopulation] =
    useState<PopulationSummaryResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPopulation() {
      try {
        setLoading(true);
        setError("");

        const data = await getPopulationSummary();
        setPopulation(data);
      } catch (err) {
        console.error("Population API error:", err);
        setError("Unable to load population data.");
      } finally {
        setLoading(false);
      }
    }

    loadPopulation();
  }, []);

  const totalPopulation = population?.total_population ?? 0;
  const totalGridCells = population?.total_grid_cells ?? 0;

  const averagePopulation =
    totalGridCells > 0
      ? Math.round(totalPopulation / totalGridCells)
      : 0;

  const formatNumber = (value: number) =>
    value.toLocaleString("en-US");

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-teal-600" size={32} />
          <p className="text-sm text-slate-500">
            Loading population analytics...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
        <AlertCircle size={22} />
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-8">

      {/* SUMMARY CARDS */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Population Overview
          </h2>
          <p className="text-sm text-slate-500">
            Key statistics from the population dataset.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {/* Population */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <p className="text-sm text-slate-500">
              Total Population
            </p>

            <h3 className="mt-1 text-2xl font-bold text-slate-900">
              {formatNumber(totalPopulation)}
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              People in dataset
            </p>
          </div>

          {/* Grid cells */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <p className="text-sm text-slate-500">
              Total Grid Cells
            </p>

            <h3 className="mt-1 text-2xl font-bold text-slate-900">
              {formatNumber(totalGridCells)}
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              Geographic data cells
            </p>
          </div>

          {/* Average */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <p className="text-sm text-slate-500">
              Average Population per Cell
            </p>

            <h3 className="mt-1 text-2xl font-bold text-slate-900">
              {formatNumber(averagePopulation)}
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              People per grid cell
            </p>
          </div>

        </div>
      </div>

      {/* GRID DATA INFORMATION */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-teal-50 p-3">
              <Database size={21} className="text-teal-600" />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Population Grid Information
              </h2>

              <p className="text-sm text-slate-500">
                Overview of the available geographic dataset.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">

            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-sm text-slate-500">
                  Geographic Area
                </p>
                <p className="mt-1 font-medium text-slate-900">
                  Cambodia
                </p>
              </div>

              <MapPin size={20} className="text-slate-400" />
            </div>

            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-sm text-slate-500">
                  Total Population Records
                </p>
                <p className="mt-1 font-medium text-slate-900">
                  {formatNumber(totalPopulation)} people
                </p>
              </div>

              <Users size={20} className="text-slate-400" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Geographic Grid Coverage
                </p>
                <p className="mt-1 font-medium text-slate-900">
                  {formatNumber(totalGridCells)} cells
                </p>
              </div>

              <Grid3X3 size={20} className="text-slate-400" />
            </div>

          </div>
        </div>

        {/* INSIGHT CARD */}
        <div className="rounded-xl border border-teal-100 bg-teal-50/70 p-6">
          <div className="flex items-center gap-2">
            <Info size={20} className="text-teal-700" />

            <h2 className="font-semibold text-teal-900">
              Why Population Matters
            </h2>
          </div>

          <p className="mt-4 text-sm leading-6 text-teal-800">
            Population information provides an important
            indicator for understanding potential EV charging
            demand across geographic areas.
          </p>

          <p className="mt-3 text-sm leading-6 text-teal-800">
            Combining population data with EV charging station
            locations and charging demand can help identify
            underserved areas and support infrastructure planning.
          </p>

          <div className="mt-5 rounded-lg border border-teal-200 bg-white/70 p-3">
            <p className="text-xs font-medium text-teal-900">
              Analytics Goal
            </p>
            <p className="mt-1 text-xs leading-5 text-teal-700">
              Support data-driven EV charging station placement
              and population-based demand analysis.
            </p>
          </div>
        </div>

      </div>

      {/* DATA LIMITATION */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <Info size={19} className="mt-0.5 shrink-0 text-slate-500" />

        <div>
          <p className="text-sm font-medium text-slate-700">
            About the available data
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            The current API provides total population and grid cell
            counts. Province-level comparisons and geographic
            population visualizations require additional
            grid-level location and population data.
          </p>
        </div>
      </div>

    </div>
  );
}
