
import { Airport, KpiData, Weight, AirportScore, Category, CategoryScore } from '../types';
import { AIRPORTS, WEIGHTS } from '../config/data';

/**
 * Calculates the value at a given percentile in a sorted array of numbers.
 * @param arr The array of numbers.
 * @param p The percentile (0-1).
 * @returns The value at the percentile.
 */
const percentile = (arr: number[], p: number): number => {
  if (arr.length === 0) return 0;
  arr.sort((a, b) => a - b);
  const pos = (arr.length - 1) * p;
  const base = Math.floor(pos);
  const rest = pos - base;
  if (arr[base + 1] !== undefined) {
    return arr[base] + rest * (arr[base + 1] - arr[base]);
  } else {
    return arr[base];
  }
};

/**
 * Normalizes a single KPI value using percentile-bounded normalization.
 * score = clamp(0, 100 * (value - p10) / (p90 - p10))
 * @param value The value to normalize.
 * @param peerValues An array of all values for this KPI across all airports.
 * @returns A normalized score (0-100) and any flags.
 */
const normalizeKpiValue = (value: number, peerValues: number[]): { score: number; issue: string | null } => {
  if (peerValues.length < 3) {
    return { score: 50, issue: "low_peer_count" };
  }

  const p10 = percentile(peerValues, 0.1);
  const p90 = percentile(peerValues, 0.9);

  // KPIs where lower is better (e.g., unemployment, risk, delays)
  const lowerIsBetterKpis = [
      'unemployment rate', 'inflation', 'average delay', 'risk', 'volatility', 'hhi', 'instability'
  ];
  const kpiName = peerValues.toString(); // a trick to pass kpi name without changing signature much, not ideal
  const isLowerBetter = lowerIsBetterKpis.some(term => kpiName.toLowerCase().includes(term));
  
  if (p90 - p10 === 0) {
    return { score: 50, issue: "low_peer_spread" };
  }

  let score;
  if (isLowerBetter) {
      score = 100 * (p90 - value) / (p90 - p10);
  } else {
      score = 100 * (value - p10) / (p90 - p10);
  }
  
  // Clamp the score between 0 and 100
  const clampedScore = Math.max(0, Math.min(100, score));

  return { score: clampedScore, issue: null };
};

/**
 * Calculates the final scores for all airports.
 * @param kpiData The array of all fetched KPI data.
 * @returns An array of AirportScore objects.
 */
export const calculateScores = (kpiData: KpiData[]): AirportScore[] => {
  const scores: AirportScore[] = [];

  for (const airport of AIRPORTS) {
    const issues: string[] = [];
    const categoryScores: CategoryScore[] = [];
    
    const airportKpis = kpiData.filter(d => d.airport === airport.airport);

    for (const category of Object.values(Category)) {
      const categoryKpis = airportKpis.filter(k => k.category === category);
      
      if (categoryKpis.length === 0) {
          issues.push(`No data for category: ${category}`);
          categoryScores.push({ category, score: 0 });
          continue;
      }
      
      let totalCategoryScore = 0;
      let kpiCountInCategory = 0;

      for (const kpi of categoryKpis) {
        const peerValues = kpiData.filter(d => d.kpi_name === kpi.kpi_name).map(d => d.value);
        // Pass kpi name for lowerIsBetter check
        Object.defineProperty(peerValues, 'toString', { value: () => kpi.kpi_name });
        const { score, issue } = normalizeKpiValue(kpi.value, peerValues);

        if (issue) {
            issues.push(`[${kpi.kpi_name}]: ${issue}`);
        }
        totalCategoryScore += score;
        kpiCountInCategory++;
      }
      
      const averageCategoryScore = kpiCountInCategory > 0 ? totalCategoryScore / kpiCountInCategory : 0;
      categoryScores.push({ category, score: averageCategoryScore });
    }

    const totalScore = categoryScores.reduce((acc, catScore) => {
        const weight = WEIGHTS.find(w => w.category === catScore.category)?.weight_pct ?? 0;
        return acc + (catScore.score * weight);
    }, 0);

    scores.push({
        geo: airport.geo,
        airport: airport.airport,
        totalScore: totalScore,
        categoryScores: categoryScores,
        issues: [...new Set(issues)] // Remove duplicate issue messages
    });
  }

  return scores.sort((a, b) => b.totalScore - a.totalScore);
};
