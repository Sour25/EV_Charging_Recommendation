
import {
  PredictionRequest,
  PredictionResponse,
} from "../model/prediction.model";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;

export async function predictDemand(
  data: PredictionRequest
): Promise<PredictionResponse> {
  const response = await fetch(`${API_URL}/api/predict/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.detail || `Prediction failed: ${response.status}`
    );
  }

  return response.json();
}
