import { Airport } from '../types';

const API_BASE_URL = 'https://opensky-network.org/api';

/**
 * Fetches the number of aircraft currently within a given geographical bounding box.
 * This serves as a proxy for aircraft movements.
 * @param airport The airport object, containing the ICAO code.
 * @returns A promise that resolves to the total number of movements (arrivals + departures) in the last 24 hours.
 */
export const fetchAircraftMovements = async (airport: Airport): Promise<number | null> => {
  // Get the time range for the last 24 hours in Unix timestamps (seconds).
  const end = Math.floor(Date.now() / 1000);
  const begin = end - (24 * 60 * 60); // 24 hours ago

  const departureUrl = `${API_BASE_URL}/flights/departure?airport=${airport.icao}&begin=${begin}&end=${end}`;
  const arrivalUrl = `${API_BASE_URL}/flights/arrival?airport=${airport.icao}&begin=${begin}&end=${end}`;

  console.log(`Fetching OpenSky departures from: ${departureUrl}`);
  console.log(`Fetching OpenSky arrivals from: ${arrivalUrl}`);

  try {
    // Fetch both departure and arrival data in parallel.
    const [departureResponse, arrivalResponse] = await Promise.all([
      fetch(departureUrl),
      fetch(arrivalUrl)
    ]);

    if (!departureResponse.ok || !arrivalResponse.ok) {
      console.error(`OpenSky API request failed. Statuses: Departures ${departureResponse.status}, Arrivals ${arrivalResponse.status}`);
      throw new Error('One or more OpenSky API requests failed.');
    }

    const departures: any[] = await departureResponse.json();
    const arrivals: any[] = await arrivalResponse.json();

    // The length of the returned arrays corresponds to the number of flights.
    const totalMovements = (departures?.length || 0) + (arrivals?.length || 0);
    
    return totalMovements;
    
  } catch (error) {
    console.error(`Error fetching OpenSky movement data for airport ${airport.airport}:`, error);
    return null; // Return null to indicate failure, allowing fallback.
  }
};
