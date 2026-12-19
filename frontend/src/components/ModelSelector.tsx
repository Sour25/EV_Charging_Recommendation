import { ModelType } from "../model/prediction.model";

interface ModelSelectorProps {
  value: ModelType;
  onChange: (value: ModelType) => void;
}

const models = [
  {
    value: "rf",
    label: "Random Forest",
    description: "Tree-based machine learning model",
  },
  {
    value: "svr",
    label: "Support Vector Regression",
    description: "Regression model using support vectors",
  },
  {
    value: "ann",
    label: "Artificial Neural Network",
    description: "Neural network-based prediction model",
  },
] as const;

export default function ModelSelector({
  value,
  onChange,
}: ModelSelectorProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Select Prediction Model
      </label>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {models.map((model) => (
          <button
            key={model.value}
            type="button"
            onClick={() => onChange(model.value)}
            className={`rounded-xl border p-4 text-left transition ${
              value === model.value
                ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100"
                : "border-gray-200 bg-white hover:border-blue-300"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">
                {model.label}
              </span>

            </div>

            <p className="mt-2 text-xs text-gray-500">
              {model.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}