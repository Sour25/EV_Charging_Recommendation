
"use client";

import { useState } from "react";
import { Activity, BrainCircuit, Zap } from "lucide-react";

import PredictionForm from "../../components/PredictionForm";
import PredictionResult from "../../components/PredictionResult";
import ModelComparison from "../../components/ModelComparison";

import {
  ModelType,
  PredictionFeatures,
  PredictionResponse,
} from "../../model/prediction.model";

import { predictDemand } from "../../services/prediction.service";

export default function PredictionsPage() {
  const [result, setResult] =
    useState<PredictionResponse | null>(null);

  const [lastFeatures, setLastFeatures] =
    useState<PredictionFeatures | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async (
    model: ModelType,
    features: PredictionFeatures
  ) => {
    try {
      setIsLoading(true);
      setError(null);
      setResult(null);

      // Save features for model comparison
      setLastFeatures(features);

      const response = await predictDemand({
        model,
        features,
      });

      setResult(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Model Overview */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            name: "Random Forest",
            description: "Tree-based regression",
            icon: Activity,
          },
          {
            name: "Support Vector Regression",
            description: "Support vector-based regression",
            icon: BrainCircuit,
          },
          {
            name: "Artificial Neural Network",
            description: "Neural network-based regression",
            icon: Zap,
          },
        ].map((model) => {
          const Icon = model.icon;

          return (
            <div
              key={model.name}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 inline-flex rounded-lg bg-teal-50 p-2.5 text-teal-600">
                <Icon size={20} />
              </div>

              <h3 className="font-semibold text-gray-900">
                {model.name}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {model.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Prediction Form and Result */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <PredictionForm
            onPredict={handlePredict}
            isLoading={isLoading}
          />
        </div>

        <div className="space-y-4">
          <PredictionResult result={result} />

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <h3 className="font-semibold text-red-700">
                Prediction Failed
              </h3>

              <p className="mt-1 break-words text-sm text-red-600">
                {error}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Model Comparison */}
      {lastFeatures && (
        <ModelComparison features={lastFeatures} />
      )}

      {/* Information */}
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
        <h3 className="font-semibold text-gray-900">
          About the Prediction
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          The prediction models use time-based information and
          historical electricity demand features to estimate EV
          charging demand in kilowatt-hours (kWh). Results depend
          on the quality and representativeness of the input data.
        </p>
      </div>
    </div>
  );
}
