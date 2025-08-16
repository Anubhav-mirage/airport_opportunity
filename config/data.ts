import { Airport, Weight, KpiMapping, Category } from '../types';

export const AIRPORTS: Airport[] = [
  { geo: "United Arab Emirates", airport: "DXB", countryCode: "AE", icao: "OMDB", iso3: "ARE" },
  { geo: "Saudi Arabia", airport: "RUH", countryCode: "SA", icao: "OERK", iso3: "SAU" },
  { geo: "Türkiye", airport: "IST", countryCode: "TR", icao: "LTFM", iso3: "TUR" },
  { geo: "Philippines", airport: "MNL", countryCode: "PH", icao: "RPLL", iso3: "PHL" },
  { geo: "Indonesia", airport: "CGK", countryCode: "ID", icao: "WIII", iso3: "IDN" },
];

export const WEIGHTS: Weight[] = [
  { category: Category.Macro, weight_pct: 0.20 },
  { category: Category.AirTravel, weight_pct: 0.30 },
  { category: Category.Competitive, weight_pct: 0.20 },
  { category: Category.Policy, weight_pct: 0.10 },
  { category: Category.NonAero, weight_pct: 0.10 },
  { category: Category.Connectivity, weight_pct: 0.05 },
  { category: Category.Risk, weight_pct: 0.05 },
];

export const KPI_MAPPING: KpiMapping[] = [
  // ==== MACRO ====
  { category: Category.Macro, kpi_name: "GDP growth (annual %)", primary_source: "WorldBank.WDI", endpoint_or_dataset: "NY.GDP.MKTP.KD.ZG", cadence_minutes: 10080, fallback_source: "Gov.stub", transform_fn: "latest_annual_value", licensing_notes: "WB Open Data" },
  { category: Category.Macro, kpi_name: "Inflation (CPI, annual %)", primary_source: "WorldBank.WDI", endpoint_or_dataset: "FP.CPI.TOTL.ZG", cadence_minutes: 10080, fallback_source: "IMF.stub", transform_fn: "latest_annual_value", licensing_notes: "WB Open Data" },
  { category: Category.Macro, kpi_name: "GDP per capita (current USD)", primary_source: "WorldBank.WDI", endpoint_or_dataset: "NY.GDP.PCAP.CD", cadence_minutes: 10080, fallback_source: "IMF.stub", transform_fn: "latest_annual_value", licensing_notes: "WB Open Data" },
  { category: Category.Macro, kpi_name: "Population (total)", primary_source: "WorldBank.WDI", endpoint_or_dataset: "SP.POP.TOTL", cadence_minutes: 43200, fallback_source: "Gov.stub", transform_fn: "latest_annual_value", licensing_notes: "WB Open Data" },
  { category: Category.Macro, kpi_name: "Unemployment rate (%)", primary_source: "WorldBank.WDI", endpoint_or_dataset: "SL.UEM.TOTL.ZS", cadence_minutes: 43200, fallback_source: "Gov.stub", transform_fn: "latest_annual_value", licensing_notes: "WB Open Data" },
  { category: Category.Macro, kpi_name: "Tourism arrivals (monthly index)", primary_source: "UNWTO.stub", endpoint_or_dataset: "unwto://arrivals/{country}/{period}", cadence_minutes: 43200, fallback_source: "Gov.stub", transform_fn: "monthly_latest", licensing_notes: "Licensed" },
  { category: Category.Macro, kpi_name: "Tourism receipts (USD, monthly)", primary_source: "UNWTO.stub", endpoint_or_dataset: "unwto://receipts/{country}/{period}", cadence_minutes: 43200, fallback_source: "Gov.stub", transform_fn: "monthly_latest_usd", licensing_notes: "Licensed" },

  // ==== AIR TRAVEL ====
  { category: Category.AirTravel, kpi_name: "Aircraft movements (daily)", primary_source: "OpenSky", endpoint_or_dataset: "opensky://states/all?bbox=airport_polygon", cadence_minutes: 15, fallback_source: "OAG.stub", transform_fn: "count_movements_per_day", licensing_notes: "OpenSky research terms" },
  { category: Category.AirTravel, kpi_name: "Passenger volume (monthly)", primary_source: "ACI.stub", endpoint_or_dataset: "aci://pax_monthly/{airport}/{yyyy-mm}", cadence_minutes: 43200, fallback_source: "Gov.stub", transform_fn: "monthly_latest", licensing_notes: "Licensed" },
  { category: Category.AirTravel, kpi_name: "Cargo volume (monthly tonnes)", primary_source: "ACI.stub", endpoint_or_dataset: "aci://cargo_monthly/{airport}/{yyyy-mm}", cadence_minutes: 43200, fallback_source: "Gov.stub", transform_fn: "monthly_latest", licensing_notes: "Licensed" },
  { category: Category.AirTravel, kpi_name: "Seat capacity (weekly)", primary_source: "OAG.stub", endpoint_or_dataset: "oag://schedules/seats/{airport}/{yyyyww}", cadence_minutes: 1440, fallback_source: "Cirium.stub", transform_fn: "weekly_latest", licensing_notes: "Licensed" },
  { category: Category.AirTravel, kpi_name: "Load factor (%)", primary_source: "Filings.stub", endpoint_or_dataset: "filings://airline/{airport_region}/lf", cadence_minutes: 43200, fallback_source: "OAG.stub", transform_fn: "monthly_latest", licensing_notes: "Derived/filings" },
  { category: Category.AirTravel, kpi_name: "On-time performance (OTP, %)", primary_source: "Cirium.stub", endpoint_or_dataset: "cirium://otp/{airport}/{yyyy-mm}", cadence_minutes: 1440, fallback_source: "OAG.stub", transform_fn: "monthly_latest", licensing_notes: "Licensed" },
  { category: Category.AirTravel, kpi_name: "Average delay (minutes)", primary_source: "Cirium.stub", endpoint_or_dataset: "cirium://delays/{airport}/{yyyy-mm}", cadence_minutes: 1440, fallback_source: "OAG.stub", transform_fn: "monthly_latest", licensing_notes: "Licensed" },

  // ==== CONNECTIVITY ====
  { category: Category.Connectivity, kpi_name: "Unique IATA destinations", primary_source: "OAG.stub", endpoint_or_dataset: "oag://routes/{airport}/{yyyy-mm}", cadence_minutes: 43200, fallback_source: "OpenFlights.stub", transform_fn: "count_unique_destinations", licensing_notes: "Licensed/Open" },
  { category: Category.Connectivity, kpi_name: "Number of operating carriers", primary_source: "OAG.stub", endpoint_or_dataset: "oag://routes/{airport}/{yyyy-mm}", cadence_minutes: 43200, fallback_source: "OpenFlights.stub", transform_fn: "count_unique_carriers", licensing_notes: "Licensed/Open" },
  { category: Category.Connectivity, kpi_name: "Weekly flight frequencies", primary_source: "OAG.stub", endpoint_or_dataset: "oag://routes/{airport}/{yyyy-mm}", cadence_minutes: 43200, fallback_source: "OpenFlights.stub", transform_fn: "sum_weekly_freq", licensing_notes: "Licensed/Open" },

  // ==== COMPETITIVE ====
  { category: Category.Competitive, kpi_name: "Peer pax growth YoY (region)", primary_source: "ACI.stub", endpoint_or_dataset: "aci://pax_rankings/{region}/{yyyy-mm}", cadence_minutes: 43200, fallback_source: "Gov.stub", transform_fn: "yoy_growth", licensing_notes: "Licensed" },
  { category: Category.Competitive, kpi_name: "Herfindahl index (traffic concentration)", primary_source: "ACI.stub", endpoint_or_dataset: "aci://pax_share/{region}/{yyyy-mm}", cadence_minutes: 43200, fallback_source: "CAPA.stub", transform_fn: "compute_hhi", licensing_notes: "Licensed" },
  { category: Category.Competitive, kpi_name: "Private operator entries (5y)", primary_source: "CAPA.stub", endpoint_or_dataset: "capa://transactions/airports?last_years=5", cadence_minutes: 525600, fallback_source: "Filings.stub", transform_fn: "count_events", licensing_notes: "Licensed" },
  { category: Category.Competitive, kpi_name: "Neighbor airport expansion pipeline", primary_source: "Filings.stub", endpoint_or_dataset: "filings://capex_pipeline/{region}", cadence_minutes: 43200, fallback_source: "CAPA.stub", transform_fn: "sum_capacity_pipeline", licensing_notes: "Public/licensed mix" },

  // ==== POLICY ====
  { category: Category.Policy, kpi_name: "Regulatory quality", primary_source: "WorldBank.WGI", endpoint_or_dataset: "RQ.EST", cadence_minutes: 525600, fallback_source: "Gov.stub", transform_fn: "latest_index_value", licensing_notes: "WB Open Data" },
  { category: Category.Policy, kpi_name: "Political stability", primary_source: "WorldBank.WGI", endpoint_or_dataset: "PV.EST", cadence_minutes: 525600, fallback_source: "Gov.stub", transform_fn: "latest_index_value", licensing_notes: "WB Open Data" },
  { category: Category.Policy, kpi_name: "Rule of law", primary_source: "WorldBank.WGI", endpoint_or_dataset: "RL.EST", cadence_minutes: 525600, fallback_source: "Gov.stub", transform_fn: "latest_index_value", licensing_notes: "WB Open Data" },
  { category: Category.Policy, kpi_name: "Control of corruption", primary_source: "WorldBank.WGI", endpoint_or_dataset: "CC.EST", cadence_minutes: 525600, fallback_source: "Gov.stub", transform_fn: "latest_index_value", licensing_notes: "WB Open Data" },
  { category: Category.Policy, kpi_name: "Airport privatization/PPP framework score", primary_source: "Gov.stub", endpoint_or_dataset: "gov://policy/ppp_airport", cadence_minutes: 262800, fallback_source: "WorldBank.WGI", transform_fn: "rubric_score_0_100", licensing_notes: "Public docs" },

  // ==== NON-AERO ====
  { category: Category.NonAero, kpi_name: "Retail spend per passenger (USD)", primary_source: "ACI.stub", endpoint_or_dataset: "aci://economics/retail_spend/{airport}/{year}", cadence_minutes: 525600, fallback_source: "Filings.stub", transform_fn: "latest_annual_value_usd", licensing_notes: "Licensed/filings" },
  { category: Category.NonAero, kpi_name: "Non-aero revenue share (%)", primary_source: "ACI.stub", endpoint_or_dataset: "aci://economics/non_aero_share/{airport}/{year}", cadence_minutes: 525600, fallback_source: "Filings.stub", transform_fn: "latest_annual_value", licensing_notes: "Licensed/filings" },
  { category: Category.NonAero, kpi_name: "Advertising yield per pax (USD)", primary_source: "ACI.stub", endpoint_or_dataset: "aci://economics/advertising_yield/{airport}/{year}", cadence_minutes: 525600, fallback_source: "Filings.stub", transform_fn: "latest_annual_value_usd", licensing_notes: "Licensed/filings" },
  { category: Category.NonAero, kpi_name: "Real estate pipeline (sqm, 3y)", primary_source: "Filings.stub", endpoint_or_dataset: "filings://re_pipeline/{airport}", cadence_minutes: 525600, fallback_source: "Gov.stub", transform_fn: "sum_planned_area", licensing_notes: "Filings/public plans" },

  // ==== RISK ====
  { category: Category.Risk, kpi_name: "Climate/disaster risk index", primary_source: "INFORM.stub", endpoint_or_dataset: "inform://risk_index/{country}/{year}", cadence_minutes: 525600, fallback_source: "EMDAT.stub", transform_fn: "latest_index_value", licensing_notes: "Open data" },
  { category: Category.Risk, kpi_name: "Currency volatility (12m)", primary_source: "IMF.stub", endpoint_or_dataset: "imf://fx_vol/{ISO3}", cadence_minutes: 43200, fallback_source: "WorldBank.WDI", transform_fn: "stdev_monthly_returns", licensing_notes: "IMF terms" },
  { category: Category.Risk, kpi_name: "Security/instability proxy", primary_source: "WorldBank.WGI", endpoint_or_dataset: "PV.EST", cadence_minutes: 525600, fallback_source: "Gov.stub", transform_fn: "latest_index_value", licensing_notes: "WB Open Data" }
];
