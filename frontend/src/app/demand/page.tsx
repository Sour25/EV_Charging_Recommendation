
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Zap,
  Clock,
  TrendingUp,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { getHourlyDemand } from "../../services/api";
import type { DemandRecord } from "../../model/dashboard.model";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function StatCard({
  title,
  value,
  unit,
}: {
  title: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <div className="rounded-lg bg-teal-50 p-2">
        </div>
      </div>

      <h2 className="mt-3 text-2xl font-bold text-slate-900">
        {value}
      </h2>

      <p className="mt-1 text-xs text-slate-500">{unit}</p>
    </div>
  );
}

export default function DemandPage() {
  const [records, setRecords] = useState<DemandRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDemand() {
      try {
        setLoading(true);
        setError("");

        const data = await getHourlyDemand(168);
        setRecords(data);
      } catch (err) {
        console.error("Failed to load demand:", err);
        setError("Unable to load charging demand data.");
      } finally {
        setLoading(false);
      }
    }

    loadDemand();
  }, []);

  const analytics = useMemo(() => {
    const totalSessions = records.reduce(
      (sum, item) => sum + item.sessions,
      0
    );

    const totalEnergy = records.reduce(
      (sum, item) => sum + item.kwh,
      0
    );

    // Average demand for each hour of the day
    const hourlyMap = Array.from({ length: 24 }, (_, hour) => ({
      hour,
      sessions: 0,
      energy: 0,
      count: 0,
    }));

    records.forEach((item) => {
      const hour = Number(item.hour);

      if (hour >= 0 && hour < 24) {
        hourlyMap[hour].sessions += item.sessions;
        hourlyMap[hour].energy += item.kwh;
        hourlyMap[hour].count += 1;
      }
    });

    const hourlyDemand = hourlyMap.map((item) => ({
      hour: `${String(item.hour).padStart(2, "0")}:00`,
      sessions: item.count
        ? Number((item.sessions / item.count).toFixed(2))
        : 0,
      energy: item.count
        ? Number((item.energy / item.count).toFixed(2))
        : 0,
    }));

    const peakHour = hourlyDemand.reduce(
      (peak, item) =>
        item.sessions > peak.sessions ? item : peak,
      { hour: "--", sessions: 0, energy: 0 }
    );

    // Aggregate demand by day of week
    const dayMap = DAYS.map((day, index) => ({
      day,
      sessions: 0,
      energy: 0,
      count: 0,
      index,
    }));

    records.forEach((item) => {
      const day = Number(item.day_of_week);

      if (day >= 0 && day < 7) {
        dayMap[day].sessions += item.sessions;
        dayMap[day].energy += item.kwh;
        dayMap[day].count += 1;
      }
    });

    const dailyDemand = dayMap.map((item) => ({
      day: item.day.slice(0, 3),
      sessions: item.count
        ? Number((item.sessions / item.count).toFixed(2))
        : 0,
      energy: item.count
        ? Number((item.energy / item.count).toFixed(2))
        : 0,
    }));

    // Actual chronological demand records
    const timeline = [...records]
      .sort(
        (a, b) =>
          new Date(a.timestamp).getTime() -
          new Date(b.timestamp).getTime()
      )
      .map((item) => ({
        time: new Date(item.timestamp).toLocaleString("en-GB", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }),
        sessions: item.sessions,
        energy: item.kwh,
      }));

    return {
      totalSessions,
      totalEnergy,
      peakHour,
      hourlyDemand,
      dailyDemand,
      timeline,
    };
  }, [records]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center text-slate-500">
        <Loader2 className="mr-2 animate-spin" />
        Loading demand analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
        <AlertCircle size={20} />
        {error}
      </div>
    );
  }

  if (records.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        No demand records available.
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Demand Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Analyze EV charging patterns, energy consumption, and peak demand.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Charging Sessions"
          value={analytics.totalSessions.toLocaleString()}
          unit="Sessions in available records"
        />

        <StatCard
          title="Total Energy Consumed"
          value={analytics.totalEnergy.toLocaleString(undefined, {
            maximumFractionDigits: 2,
          })}
          unit="Kilowatt-hours (kWh)"
        />

        <StatCard
          title="Peak Demand Hour"
          value={analytics.peakHour.hour}
          unit={`${analytics.peakHour.sessions} average sessions`}
        />

        <StatCard
          title="Average Sessions / Hour"
          value={(
            analytics.totalSessions / records.length
          ).toFixed(1)}
          unit="Across available records"
        />
      </div>

      {/* Timeline Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">
            Charging Demand Over Time
          </h2>
          <p className="text-sm text-slate-500">
            Sessions and energy consumption across the available records.
          </p>
        </div>

        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analytics.timeline}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 11 }}
                minTickGap={35}
              />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="sessions"
                name="Charging Sessions"
                stroke="#0d9488"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="energy"
                name="Energy (kWh)"
                stroke="#6366f1"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hourly and Daily Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">
            Average Demand by Hour
          </h2>
          <p className="mb-5 text-sm text-slate-500">
            Identify the busiest charging hours.
          </p>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.hourlyDemand}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="sessions"
                  name="Average Sessions"
                  fill="#0d9488"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">
            Demand by Day of Week
          </h2>
          <p className="mb-5 text-sm text-slate-500">
            Compare average charging activity across the week.
          </p>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.dailyDemand}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="sessions"
                  name="Average Sessions"
                  fill="#6366f1"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Hourly Energy Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-900">
          Average Energy Consumption by Hour
        </h2>
        <p className="mb-5 text-sm text-slate-500">
          Understand when charging stations consume the most energy.
        </p>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.hourlyDemand}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="energy"
                name="Energy (kWh)"
                fill="#f59e0b"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
