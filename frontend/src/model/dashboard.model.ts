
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
