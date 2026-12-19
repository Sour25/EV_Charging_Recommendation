import { RecommendationItem } from "../../model/recommendation.model";

interface Props {
  recommendations: RecommendationItem[];
}

export default function RecommendationTable({
  recommendations,
}: Props) {
  const formatPopulation = (value: number) =>
    Number(value).toLocaleString();

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Recommended Locations
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Grid cells ranked by population, from highest to lowest.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">Rank</th>
              <th className="px-5 py-4 font-medium">Grid ID</th>
              <th className="px-5 py-4 text-right font-medium">
                Population
              </th>
              <th className="px-5 py-4 text-center font-medium">
                Coordinates
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {recommendations.map((item, index) => {
              const latitude = item.latitude ?? item.lat;
              const longitude =
                item.longitude ?? item.lon ?? item.lng;

              const hasCoordinates =
                typeof latitude === "number" &&
                typeof longitude === "number";

              const gridId =
                item.grid_id ?? item.id ?? `Grid ${index + 1}`;

              return (
                <tr
                  key={`${gridId}-${index}`}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4 font-medium text-gray-700">
                    #{index + 1}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {String(gridId)}
                  </td>

                  <td className="px-5 py-4 text-right font-semibold text-gray-900">
                    {formatPopulation(item.pop)}
                  </td>

                  <td className="px-5 py-4 text-center text-gray-500">
                    {hasCoordinates
                      ? `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                      : "Not available"}
                  </td>
                </tr>
              );
            })}

            {recommendations.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No recommendations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
