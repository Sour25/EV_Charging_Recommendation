
"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import StatCard from "../../components/StatCard";
import DemandChart from "../../components/DemandChart";

import {

  AlertCircle,
} from "lucide-react";

import { getDashboardData } from "@/src/services/api";
import type { DashboardData } from "../../model/dashboard.model";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard data
  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const result = await getDashboardData();
        setData(result);
      } catch (err) {
        console.error("Dashboard error:", err);

        setError(
          "Unable to connect to the backend. Please check your API server."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <DashboardLayout>

      {/* Welcome */}
      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome to EV Insight
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Monitor charging infrastructure, population,
          and electricity demand across Cambodia.
        </p>
      </section>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* KPI Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Existing EV Stations"
          value={data?.stations.toLocaleString() || "0"}
          description="Total registered charging stations"
          color="bg-teal-100 text-teal-600"
          loading={loading}
        />

        <StatCard
          title="Total Population"
          value={data?.population.toLocaleString() || "0"}
          description="Population across grid cells"
          color="bg-indigo-100 text-indigo-600"
          loading={loading}
        />

        <StatCard
          title="Charging Sessions"
          value={data?.sessions.toLocaleString() || "0"}
          description="Total recorded charging sessions"
          color="bg-orange-100 text-orange-600"
          loading={loading}
        />

        <StatCard
          title="Energy Delivered"
          value={
            data
              ? `${data.energy.toLocaleString("en-US", {
                  maximumFractionDigits: 1,
                })} kWh`
              : "0 kWh"
          }
          description="Total energy delivered"
          color="bg-blue-100 text-blue-600"
          loading={loading}
        />

      </section>

      {/* Demand Charts */}
      {data && (
        <DemandChart hourlyDemand={data.hourlyDemand} />
      )}

      {/* Loading Chart */}
      {loading && (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Loading dashboard charts...
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
        Cambodia EV Charging Recommendation System
      </footer>

    </DashboardLayout>
  );
}
