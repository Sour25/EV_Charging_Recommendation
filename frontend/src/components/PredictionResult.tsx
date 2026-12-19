import { PredictionResponse } from "../model/prediction.model";
import { Activity, CheckCircle2, Zap } from "lucide-react";

interface PredictionResultProps {
  result: PredictionResponse | null;
}

const modelNames = {
  rf: "Random Forest",
  svr: "Support Vector Regression",
  ann: "Artificial Neural Network",
};

export default function PredictionResult({
  result,
}: PredictionResultProps) {
  if (!result) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
        <div className="mb-4 rounded-full bg-teal-50 p-4 text-teal-600">
          <Activity size={30} />
        </div>

        <h3 className="font-semibold text-gray-900">
          No Prediction Yet
        </h3>

        <p className="mt-2 max-w-xs text-sm text-gray-500">
          Configure your model and input features, then run a
          prediction to see the estimated charging demand.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">
            Predicted Charging Demand
          </p>
          <h2 className="mt-1 text-lg font-semibold text-gray-900">
            Prediction Result
          </h2>
        </div>

        <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
          <Zap size={24} />
        </div>
      </div>

      <div className="my-6 rounded-xl bg-teal-50 p-6">
        <p className="text-sm font-medium text-teal-700">
          Estimated Energy Demand
        </p>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-bold tracking-tight text-teal-700">
            {result.predicted_demand_kwh.toFixed(4)}
          </span>

          <span className="text-lg font-medium text-teal-600">
            kWh
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Selected Model</span>
          <span className="font-medium text-gray-900">
            {modelNames[result.model]}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Prediction Status</span>

          <span className="flex items-center gap-1.5 font-medium text-green-600">
            <CheckCircle2 size={16} />
            Successful
          </span>
        </div>
      </div>
    </div>
  );
}