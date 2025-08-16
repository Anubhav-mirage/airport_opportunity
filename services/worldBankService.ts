import { KpiMapping } from '../types';

const API_BASE_URL = 'https://api.worldbank.org/v2';

/**
 * Fetches the most recent value for a given World Bank indicator.
 * @param countryCode The ISO2 country code.
 * @param indicatorCode The World Bank indicator code.
 * @returns A promise that resolves to the latest available value.
 */
export const fetchWorldBankData = async (countryCode: string, indicatorCode: string): Promise<{value: number, year: number} | null> => {
  // Dynamically set the date range to the last 5 years.
  const currentYear = new Date().getFullYear();
  const startYear = currentYear - 5;
  const url = `${API_BASE_URL}/country/${countryCode}/indicator/${indicatorCode}?format=json&per_page=5&date=${startYear}:${currentYear}`;
  console.log(`Fetching World Bank data from: ${url}`); // For debugging

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`World Bank API request failed with status ${response.status}`);
    }

    const data = await response.json();

    // The API returns an array where the first element contains metadata and the second contains the data points.
    if (!data || data.length < 2 || !Array.isArray(data[1])) {
      console.warn(`No data returned from World Bank for indicator ${indicatorCode} and country ${countryCode}`);
      return null;
    }

    // Find the most recent non-null value from the returned data points.
    const latestDataPoint = data[1].find(point => point.value !== null);

    if (latestDataPoint) {
      return { value: latestDataPoint.value, year: parseInt(latestDataPoint.date, 10) };
    } else {
      console.warn(`All recent values are null for indicator ${indicatorCode} and country ${countryCode}`);
      return null;
    }
  } catch (error) {
    console.error(`Error fetching World Bank data for indicator ${indicatorCode}:`, error);
    return null; // Return null to indicate failure, allowing fallback.
  }
};
