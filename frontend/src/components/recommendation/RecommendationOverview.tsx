import {
  MapPin,
  Zap,
  Users,
} from "lucide-react";

import { RecommendationResponse } from "../../model/recommendation.model";

interface Props {
  data: RecommendationResponse;
}

export default function RecommendationOverview({ data }: Props) {
  const highestPopulation =
    data.recommendations.length > 0
      ? Math.max(
          ...data.recommendations.map((item) => Number(item.pop) || 0)
        )
      : 0;

  const cards = [
    {
      title: "Recommended Areas",
      value: data.total.toLocaleString(),
      description: "Population-ranked grid cells",
      icon: MapPin,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Existing EV Stations",
      value: data.existing_stations.toLocaleString(),
      description: "Currently available stations",
      icon: Zap,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Highest Population",
      value: highestPopulation.toLocaleString(),
      description: "Population value in the top grid",
      icon: Users,
      color: "bg-teal-50 text-teal-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  {card.value}
                </h3>
              </div>

              <div className={`rounded-lg p-3 ${card.color}`}>
                <Icon size={22} />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-500">
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
