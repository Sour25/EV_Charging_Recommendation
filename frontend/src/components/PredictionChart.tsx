
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { ModelComparisonItem } from "../model/prediction.model";

interface PredictionChartProps {
  results: ModelComparisonItem[];
}

const modelNames: Record<string, string> = {
  rf: "Random Forest",
  svr: "SVR",
  ann: "ANN",
};

export default function PredictionChart({
  results,
}: PredictionChartProps) {
  const chartData = results.map((item) => ({
    model: modelNames[item.model],
    demand: Number(item.predicted_demand_kwh.toFixed(4)),
  }));

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Model Prediction Chart
        </h2>
        <p className="text-sm text-gray-500">
          Predicted electricity demand from each model
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#374151"
            />

            <XAxis
              dataKey="model"
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              label={{
                value: "Demand (kWh)",
                angle: -90,
                position: "insideLeft",
                style: { fontSize: 12 },
              }}
            />

            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(4)} kWh`,
                "Predicted demand",
              ]}
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
              }}
            />

            <Bar
              dataKey="demand"
              fill="#3B82F6"
              radius={[6, 6, 0, 0]}
              maxBarSize={75}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
