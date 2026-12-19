
"use client";

import { useState } from "react";

import { predictDemand } from "../services/prediction.service";

import {
  ModelType,
  PredictionFeatures,
  ModelComparisonItem,
} from "../model/prediction.model";

import PredictionChart from "./PredictionChart";

interface ModelComparisonProps {
  features: PredictionFeatures;
}

const models: ModelType[] = ["rf", "svr", "ann"];

const modelNames: Record<ModelType, string> = {
  rf: "Random Forest",
  svr: "Support Vector Regression",
  ann: "Artificial Neural Network",
};

export default function ModelComparison({
  features,
}: ModelComparisonProps) {
  const [results, setResults] = useState<ModelComparisonItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCompare = async () => {
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const predictions = await Promise.all(
        models.map(async (model) => {
          const response = await predictDemand({
            model,
            features,
          });

          return {
            model: response.model,
            predicted_demand_kwh:
              response.predicted_demand_kwh,
          };
        })
      );

      setResults(predictions);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to compare models."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Model Comparison
          </h2>

          <p className="text-sm text-gray-500">
            Compare RF, SVR, and ANN using the same input features.
          </p>
        </div>

        <button
          onClick={handleCompare}
          disabled={loading}
          className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Comparing..." : "Compare All Models"}
        </button>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}

      {loading && (
        <p className="text-sm text-gray-500">
          Running predictions for all three models...
        </p>
      )}

      {results.length > 0 && (
        <>
          <PredictionChart results={results} />

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700">
                  <th className="px-4 py-3 font-medium">Model</th>
                  <th className="px-4 py-3 text-right font-medium">
                    Predicted Demand
                  </th>
                </tr>
              </thead>

              <tbody>
                {results.map((item) => (
                  <tr
                    key={item.model}
                    className="border-b border-gray-100 last:border-0 dark:border-gray-800"
                  >
                    <td className="px-4 py-4 font-medium text-gray-800 dark:text-gray-200">
                      {modelNames[item.model]}
                    </td>

                    <td className="px-4 py-4 text-right font-semibold text-blue-600">
                      {item.predicted_demand_kwh.toFixed(4)} kWh
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {!loading && !error && results.length === 0 && (
        <div className="rounded-lg bg-gray-50 p-6 text-center dark:bg-gray-800">
          <p className="text-sm text-gray-500">
            Click "Compare All Models" to see their predictions.
          </p>
        </div>
      )}
    </div>
  );
}
