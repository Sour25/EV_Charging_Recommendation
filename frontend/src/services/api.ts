
import type {
  DashboardData,
  StationsResponse,
  DemandRecord,
  HourlyDemandResponse,
  PopulationSummaryResponse,
} from "../model/dashboard.model";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;

// Reusable API function
async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

// Dashboard API
export async function getDashboardData(): Promise<DashboardData> {
  const [stations, population, demandSummary, hourly] =
    await Promise.all([
      fetchAPI<{ total: number }>("/api/stations"),
      fetchAPI<{ total_population: number }>("/api/population/summary"),
      fetchAPI<{
        total_sessions: number;
        total_energy_kwh: number;
      }>("/api/demand/summary"),
      fetchAPI<{ data: DashboardData["hourlyDemand"] }>(
        "/api/demand/hourly?limit=168"
      ),
    ]);

  return {
    stations: stations.total,
    population: population.total_population,
    sessions: demandSummary.total_sessions,
    energy: demandSummary.total_energy_kwh,
    hourlyDemand: hourly.data,
  };
}

// EV Stations API
export async function getStations(): Promise<StationsResponse> {
  return fetchAPI<StationsResponse>("/api/stations");
}

// Demand API

export async function getHourlyDemand(
  limit = 168
): Promise<DemandRecord[]> {
  const response = await fetchAPI<HourlyDemandResponse>(
    `/api/demand/hourly?limit=${limit}`
  );

  return response.data;
}

export async function getPopulationSummary(): Promise<PopulationSummaryResponse> {
  return fetchAPI<PopulationSummaryResponse>(
    "/api/population/summary"
  );
}