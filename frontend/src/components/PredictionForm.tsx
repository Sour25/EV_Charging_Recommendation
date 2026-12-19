"use client";

import { useState, FormEvent } from "react";
import { PredictionFeatures, ModelType } from "../model/prediction.model";
import ModelSelector from "./ModelSelector";
import { BrainCircuit, Play } from "lucide-react";

interface PredictionFormProps {
  onPredict: (
    model: ModelType,
    features: PredictionFeatures
  ) => void;
  isLoading: boolean;
}

const initialFeatures: PredictionFeatures = {
  hour: 14,
  day_of_week: 2,
  is_weekend: 0,
  month: 6,
  kwh_lag_1: 10.5,
  kwh_lag_24: 8.2,
  kwh_rolling_24: 9.4,
};

const fields: {
  key: keyof PredictionFeatures;
  label: string;
  description: string;
  min: number;
  max?: number;
  step: number;
}[] = [
  {
    key: "hour",
    label: "Hour",
    description: "Hour of the day (0–23)",
    min: 0,
    max: 23,
    step: 1,
  },
  {
    key: "day_of_week",
    label: "Day of Week",
    description: "Monday = 0, Sunday = 6",
    min: 0,
    max: 6,
    step: 1,
  },
  {
    key: "is_weekend",
    label: "Weekend",
    description: "0 = No, 1 = Yes",
    min: 0,
    max: 1,
    step: 1,
  },
  {
    key: "month",
    label: "Month",
    description: "Month of the year (1–12)",
    min: 1,
    max: 12,
    step: 1,
  },
  {
    key: "kwh_lag_1",
    label: "Previous Hour Demand",
    description: "Energy demand one hour ago (kWh)",
    min: 0,
    step: 0.1,
  },
  {
    key: "kwh_lag_24",
    label: "Previous Day Demand",
    description: "Energy demand 24 hours ago (kWh)",
    min: 0,
    step: 0.1,
  },
  {
    key: "kwh_rolling_24",
    label: "24-Hour Rolling Average",
    description: "Average demand over the previous 24 hours (kWh)",
    min: 0,
    step: 0.1,
  },
];

export default function PredictionForm({
  onPredict,
  isLoading,
}: PredictionFormProps) {
  const [selectedModel, setSelectedModel] =
    useState<ModelType>("rf");

  const [features, setFeatures] =
    useState<PredictionFeatures>(initialFeatures);

  const handleChange = (
    key: keyof PredictionFeatures,
    value: number
  ) => {
    setFeatures((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onPredict(selectedModel, features);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-teal-100 p-3 text-teal-600">
          <BrainCircuit size={22} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Prediction Configuration
          </h2>
          <p className="text-sm text-gray-500">
            Select a model and enter the demand features.
          </p>
        </div>
      </div>

      <ModelSelector
        value={selectedModel}
        onChange={setSelectedModel}
      />

      <div className="my-6 border-t border-gray-100" />

      <h3 className="mb-4 font-semibold text-gray-900">
        Input Features
      </h3>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key}>
            <label
              htmlFor={field.key}
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              {field.label}
            </label>

            <input
              id={field.key}
              type="number"
              min={field.min}
              max={field.max}
              step={field.step}
              required
              value={features[field.key]}
              onChange={(event) =>
                handleChange(
                  field.key,
                  Number(event.target.value)
                )
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-1 text-xs text-gray-400">
              {field.description}
            </p>
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-500 text-white px-5 py-3 font-medium text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Predicting...
          </>
        ) : (
          <>
            Predict Charging Demand
          </>
        )}
      </button>
    </form>
  );
}