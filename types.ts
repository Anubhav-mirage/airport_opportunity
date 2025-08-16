export interface Airport {
  geo: string;
  airport: string;
  countryCode: string; // 2-letter ISO
  icao: string;
  iso3: string; // 3-letter ISO
}

export interface Weight {
  category: Category;
  weight_pct: number;
}

export interface KpiMapping {
  category: Category;
  kpi_name: string;
  primary_source: string;
  endpoint_or_dataset: string;
  cadence_minutes: number;
  fallback_source: string;
  transform_fn: string;
  licensing_notes: string;
}

export enum Category {
  Macro = "Macro",
  AirTravel = "Air Travel",
  Competitive = "Competitive",
  Policy = "Policy",
  NonAero = "Non-Aero Opportunities",
  Connectivity = "Connectivity",
  Risk = "Risk",
}

export enum KpiStatus {
  Pending = "Pending",
  Fetching = "Fetching",
  Success = "Success",
  Failed = "Failed",
}

export interface KpiData {
  geo: string;
  airport: string;
  category: Category;
  kpi_name: string;
  value: number;
  observed_at: Date;
  source_name: string;
  status: KpiStatus;
  observationYear?: number;
}

export interface CategoryScore {
    category: Category;
    score: number;
}

export interface AirportScore {
    geo: string;
    airport: string;
    totalScore: number;
    categoryScores: CategoryScore[];
    issues: string[];
}
