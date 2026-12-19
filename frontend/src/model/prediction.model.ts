export type ModelType = "rf" | "svr" | "ann";

export interface PredictionFeatures {
  hour: number;
  day_of_week: number;
  is_weekend: number;
  month: number;
  kwh_lag_1: number;
  kwh_lag_24: number;
  kwh_rolling_24: number;
}

export interface PredictionRequest {
  model: ModelType;
  features: PredictionFeatures;
}

export interface PredictionResponse {
  model: ModelType;
  predicted_demand_kwh: number;
}

export interface ModelComparisonItem {
  model: ModelType;
  predicted_demand_kwh: number;
}