export interface RecommendationItem {
  pop: number;
  id?: string | number;
  grid_id?: string | number;
  latitude?: number;
  longitude?: number;
  lat?: number;
  lon?: number;
  lng?: number;
  [key: string]: unknown;
}

export interface RecommendationResponse {
  total: number;
  recommendations: RecommendationItem[];
  existing_stations: number;
}

export interface RecommendationMapPoint {
  id: string;
  latitude: number;
  longitude: number;
  population: number;
}
