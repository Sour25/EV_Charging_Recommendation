
import { RecommendationResponse } from "../model/recommendation.model";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;

export async function getRecommendations(
  limit: number = 10
): Promise<RecommendationResponse> {
  const response = await fetch(
    `${API_URL}/api/recommendations/?limit=${limit}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.detail ||
        `Failed to fetch recommendations: ${response.status}`
    );
  }

  return response.json();
}
