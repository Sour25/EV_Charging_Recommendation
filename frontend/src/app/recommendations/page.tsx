
"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

import RecommendationOverview from "../../components/recommendation/RecommendationOverview";
import RecommendationTable from "../../components/recommendation/RecommendationTable";
import RecommendationMap from "../../components/recommendation/RecommendationMap";

import { RecommendationResponse } from "../../model/recommendation.model";
import { getRecommendations } from "../../services/recommendation.service";

export default function RecommendationsPage() {
  const [data, setData] =
    useState<RecommendationResponse | null>(null);

  const [limit, setLimit] = useState(10);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchRecommendations() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await getRecommendations(limit);

        if (!cancelled) {
          setData(response);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load recommendations."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchRecommendations();

    return () => {
      cancelled = true;
    };
  }, [limit]);

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            EV Charging Recommendations
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Identify potential charging locations based on population data.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="recommendation-limit"
            className="text-sm text-gray-600"
          >
            Show:
          </label>

          <select
            id="recommendation-limit"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500"
          >
            <option value={10}>Top 10</option>
            <option value={20}>Top 20</option>
            <option value={50}>Top 50</option>
            <option value={100}>Top 100</option>
          </select>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />

          <p className="mt-4 text-sm text-gray-500">
            Loading recommendation data...
          </p>
        </div>
      )}

      {/* Error */}
      {!isLoading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <h2 className="font-semibold text-red-700">
            Failed to Load Recommendations
          </h2>

          <p className="mt-1 text-sm text-red-600">
            {error}
          </p>

          <button
            onClick={() => setLimit((current) => current)}
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      )}

      {/* Recommendation Content */}
      {!isLoading && !error && data && (
        <>
          <RecommendationOverview data={data} />

          <RecommendationMap
            recommendations={data.recommendations}
          />

          <RecommendationTable
            recommendations={data.recommendations}
          />

          {/* Algorithm Information */}
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
            <h2 className="font-semibold text-blue-900">
              About This Recommendation
            </h2>

            <p className="mt-2 text-sm leading-6 text-blue-800">
              The system ranks population grid cells by their
              population values and returns the highest-ranked
              locations as potential EV charging station areas.
              These recommendations are population-based and
              do not yet account for existing station coverage
              or predicted electricity demand.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
