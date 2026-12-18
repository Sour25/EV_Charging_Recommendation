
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
} from "recharts";

import { Activity } from "lucide-react";
import type { DemandRecord } from "../model/dashboard.model";

interface DemandChartProps {
  hourlyDemand: DemandRecord[];
}

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function DemandChart({
  hourlyDemand,
}: DemandChartProps) {

  // Hourly data
  const hourlyChartData = hourlyDemand.map((item) => ({
    time: new Date(item.timestamp).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }),
    sessions: item.sessions,
    energy: item.kwh,
  }));

  // Weekly data
  const weeklyChartData = days.map((day, index) => {
    const records = hourlyDemand.filter(
      (item) => item.day_of_week === index
    );

    return {
      day,
      sessions: records.reduce(
        (sum, item) => sum + item.sessions,
        0
      ),
      energy: records.reduce(
        (sum, item) => sum + item.kwh,
        0
      ),
    };
  });

  return (
    <>
      {/* Hourly Demand */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900">
              Charging Demand Overview
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Hourly charging activity over the latest 168 hours
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-teal-600">
            <Activity size={16} />
            Last 7 days
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyChartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />

              <XAxis
                dataKey="time"
                tick={{ fontSize: 10 }}
                interval="preserveStartEnd"
                minTickGap={30}
              />

              <YAxis
                tick={{ fontSize: 11 }}
                allowDecimals={false}
              />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="sessions"
                name="Charging Sessions"
                stroke="#0D9488"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Weekly Charts */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Weekly Sessions */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-6">
            <h3 className="font-bold">
              Weekly Charging Activity
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Charging sessions by day of the week
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyChartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0"
                />

                <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />

                <Bar
                  dataKey="sessions"
                  name="Charging Sessions"
                  fill="#6366F1"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Energy */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-6">
            <h3 className="font-bold">
              Weekly Energy Consumption
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Energy delivered by day (kWh)
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyChartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0"
                />

                <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />

                <Bar
                  dataKey="energy"
                  name="Energy (kWh)"
                  fill="#0D9488"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </section>
    </>
  );
}
