
export interface DemandRecord {
  timestamp: string;
  sessions: number;
  kwh: number;
  hour: number;
  day_of_week: number;
  month: number;
}

export interface DashboardData {
  stations: number;
  population: number;
  sessions: number;
  energy: number;
  hourlyDemand: DemandRecord[];
}

// EV Station types
export interface StationProperties {
  "Location Name": string;
  "Plug Types": string;
  "Operation Time": string;
  Latitude: number;
  Longitude: number;
}

export interface StationFeature {
  type: "Feature";
  properties: StationProperties;
  geometry: {
    type: "Point";
    coordinates: [number, number];
  };
}

export interface StationGeoJSON {
  type: "FeatureCollection";
  features: StationFeature[];
}

export interface StationsResponse {
  total: number;
  data: StationGeoJSON;
}

// One hourly demand record
export interface DemandRecord {
  timestamp: string;
  sessions: number;
  kwh: number;
  hour: number;
  day_of_week: number;
  month: number;
}

// API response
export interface HourlyDemandResponse {
  data: DemandRecord[];
}

// Population Analytics
export interface PopulationSummaryResponse {
  total_population: number;
  total_grid_cells: number;
}