import { Airport } from '../types';

const API_BASE_URL = 'https://dataservices.imf.org/REST/SDMX_JSON.svc';

// Helper function to calculate the standard deviation of an array of numbers.
const calculateStandardDeviation = (data: number[]): number => {
  const n = data.length;
  if (n < 2) return 0;
  const mean = data.reduce((a, b) => a + b) / n;
  const variance = data.map(x => Math.pow(x - mean, 2)).reduce((a, b) => a + b) / (n - 1);
  return Math.sqrt(variance);
};

/**
 * Fetches currency volatility for multiple countries in a single bulk request from the IMF API.
 * @param airports An array of airport objects.
 * @returns A promise that resolves to a map of ISO3 country codes to their calculated volatility.
 */
export const fetchBulkCurrencyVolatility = async (airports: Airport[]): Promise<Map<string, number>> => {
  const volatilityMap = new Map<string, number>();
  const countryCodes = [...new Set(airports.map(a => a.iso3))].join('+');

  // Get the date range for the last 12 full months.
  const endDate = new Date();
  endDate.setDate(0); // Go to the last day of the previous month
  const startDate = new Date(endDate.getFullYear() - 1, endDate.getMonth(), 1);
  
  const formattedStartDate = `${startDate.getFullYear()}-${String(startDate.getMonth() + 1).padStart(2, '0')}`;
  const formattedEndDate = `${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, '0')}`;

  // IMF API query for monthly end-of-period exchange rate against the US Dollar for multiple countries.
  const key = `CompactData/IFS/M.${countryCodes}.ENDE_X-RATE_XDC_USD.A`;
  const url = `${API_BASE_URL}/${key}?startPeriod=${formattedStartDate}&endPeriod=${formattedEndDate}`;
  console.log(`Fetching bulk IMF data from: ${url}`);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`IMF API request failed with status ${response.status}`);
    }

    const data = await response.json();
    const allSeries = data?.CompactData?.DataSet?.Series;

    if (!allSeries || !Array.isArray(allSeries)) {
      console.warn(`No data series returned from IMF for countries: ${countryCodes}`);
      return volatilityMap;
    }

    // Process each country's data series.
    allSeries.forEach(series => {
      const countryCode = series['@REF_AREA'];
      const observations = series.Obs;

      if (!observations || !Array.isArray(observations) || observations.length < 2) {
        console.warn(`Not enough data points to calculate volatility for ${countryCode}`);
        return; // continue to next series
      }

      const exchangeRates = observations.map(obs => parseFloat(obs['@OBS_VALUE'])).filter(v => !isNaN(v));
      
      if (exchangeRates.length < 2) {
        console.warn(`Not enough valid exchange rate data for ${countryCode}`);
        return;
      }

      const monthlyChanges = [];
      for (let i = 1; i < exchangeRates.length; i++) {
        monthlyChanges.push((exchangeRates[i] - exchangeRates[i - 1]) / exchangeRates[i - 1]);
      }

      const volatility = calculateStandardDeviation(monthlyChanges) * 100; // As a percentage
      volatilityMap.set(countryCode, volatility);
    });

    return volatilityMap;

  } catch (error) {
    console.error(`Error fetching or processing bulk IMF data:`, error);
    return volatilityMap; // Return empty map on failure
  }
};
