import { GoogleGenAI } from "@google/genai";
import { Airport, KpiMapping } from "../types";

// Ensure the API key is available in the environment variables
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this tool, we'll throw an error if the key is missing.
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Generates a mock KPI value using the Gemini API.
 * This simulates fetching data from various data sources.
 *
 * @param kpi The KPI metadata.
 * @param airport The airport for which to generate data.
 * @returns A promise that resolves to a numerical value.
 */
export const generateKpiData = async (kpi: KpiMapping, airport: Airport): Promise<number> => {
  const prompt = `
    You are a financial data simulation engine for airport investment analysis.
    Your task is to generate a single, realistic, numerical value for a specific Key Performance Indicator (KPI).

    **Instructions:**
    1.  Read the KPI details provided below.
    2.  Generate a plausible number that fits the KPI's description.
    3.  **IMPORTANT:** Your response must contain ONLY the number. No text, no units, no symbols, no explanation.

    **KPI Details:**
    -   **KPI Name:** "${kpi.kpi_name}"
    -   **Airport:** ${airport.airport}
    -   **Country:** ${airport.geo}
    -   **Category:** ${kpi.category}
    -   **Data Source:** ${kpi.primary_source}

    **Example Responses:**
    -   If KPI is "GDP growth (annual %)", a valid response is: 3.5
    -   If KPI is "Population (total)", a valid response is: 98500000
    -   If KPI is "Average delay (minutes)", a valid response is: 12.5

    Now, generate the value for the requested KPI.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7, // Add some variability
        topP: 0.95,
        // Disable thinking for faster, more direct numerical answers.
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    const text = response.text.trim();
    const value = parseFloat(text.replace(/,/g, ''));

    if (isNaN(value)) {
      console.error(`Gemini returned non-numeric text: "${text}" for KPI: ${kpi.kpi_name}`);
      throw new Error(`Failed to parse Gemini response as a number.`);
    }

    return value;
  } catch (error) {
    console.error(`Error generating data for KPI "${kpi.kpi_name}" at ${airport.airport}:`, error);
    throw error;
  }
};
