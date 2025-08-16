import React, { useState } from 'react';
import { KpiData, KpiStatus, Airport, KpiMapping } from '../types';
import { AIRPORTS, KPI_MAPPING } from '../config/data';
import { generateKpiData } from '../services/geminiService';
import { fetchWorldBankData } from '../services/worldBankService';
import { fetchAircraftMovements } from '../services/openSkyService';
import { fetchBulkCurrencyVolatility } from '../services/imfService';
import { RefreshIcon } from './icons';

interface KpiPipelineDashboardProps {
  onDataUpdate: (data: KpiData[]) => void;
  isProcessing: boolean;
  setIsProcessing: (isProcessing: boolean) => void;
}

const KpiPipelineDashboard: React.FC<KpiPipelineDashboardProps> = ({ onDataUpdate, isProcessing, setIsProcessing }) => {
  const initialKpiData = AIRPORTS.flatMap(airport =>
    KPI_MAPPING.map(kpi => ({
      geo: airport.geo,
      airport: airport.airport,
      category: kpi.category,
      kpi_name: kpi.kpi_name,
      value: 0,
      observed_at: new Date(),
      source_name: kpi.primary_source,
      status: KpiStatus.Pending,
    }))
  );

  const [kpiData, setKpiData] = useState<KpiData[]>(initialKpiData);
  const [filterAirport, setFilterAirport] = useState<string>('ALL');

  const handleFetchAll = async () => {
    setIsProcessing(true);

    // Start fetching bulk data in parallel, but don't wait for it here.
    const imfVolatilityPromise = fetchBulkCurrencyVolatility(AIRPORTS);

    const dataUpdater = (updater: (prevData: KpiData) => KpiData, airport: Airport, kpi: KpiMapping) => {
        setKpiData(prev => prev.map(d => 
            (d.airport === airport.airport && d.kpi_name === kpi.kpi_name) ? updater(d) : d
        ));
    };

    const promises = AIRPORTS.flatMap(airport =>
      KPI_MAPPING.map(async (kpi) => {
        try {
          dataUpdater(d => ({ ...d, status: KpiStatus.Fetching }), airport, kpi);
          
          let value: number | null = null;
          let year: number | undefined = undefined;

          // If the primary source is World Bank, try fetching from there first.
          if (kpi.primary_source === 'WorldBank.WDI' && kpi.endpoint_or_dataset) {
            const worldBankResult = await fetchWorldBankData(airport.countryCode, kpi.endpoint_or_dataset);
            if (worldBankResult) {
              value = worldBankResult.value;
              year = worldBankResult.year;
            }
          } else if (kpi.primary_source === 'OpenSky') {
            value = await fetchAircraftMovements(airport);
          } else if (kpi.primary_source === 'IMF.stub') {
            // Now, wait for the bulk data promise to resolve, but only when needed.
            const imfVolatilityMap = await imfVolatilityPromise;
            value = imfVolatilityMap.get(airport.iso3) ?? null;
          }

          // If data is not available from a direct source, fall back to Gemini.
          if (value === null) {
            console.log(`Falling back to Gemini for ${kpi.kpi_name} at ${airport.airport}`);
            value = await generateKpiData(kpi, airport);
          }

          dataUpdater(d => ({ ...d, status: KpiStatus.Success, value: value as number, observationYear: year, observed_at: new Date() }), airport, kpi);
        } catch (error) {
          console.error(`Failed to fetch ${kpi.kpi_name} for ${airport.airport}`, error);
          dataUpdater(d => ({ ...d, status: KpiStatus.Failed }), airport, kpi);
        }
      })
    );
    
    await Promise.allSettled(promises);
    
    setKpiData(currentData => {
        onDataUpdate(currentData.filter(d => d.status === KpiStatus.Success));
        return currentData;
    });

    setIsProcessing(false);
  };
  
  const StatusIndicator: React.FC<{ status: KpiStatus }> = ({ status }) => {
    const baseClasses = 'text-xs font-semibold px-2.5 py-0.5 rounded-full inline-block';
    const statusMap = {
      [KpiStatus.Pending]: 'bg-gray-700 text-gray-300',
      [KpiStatus.Fetching]: 'bg-blue-900 text-blue-300 animate-pulse',
      [KpiStatus.Success]: 'bg-green-900 text-green-300',
      [KpiStatus.Failed]: 'bg-red-900 text-red-300',
    };
    return <span className={`${baseClasses} ${statusMap[status]}`}>{status}</span>;
  };
  
  const filteredData = filterAirport === 'ALL' 
    ? kpiData 
    : kpiData.filter(d => d.airport === filterAirport);

  const liveDataSources = ['WorldBank.WDI', 'OpenSky', 'IMF.stub'];
  const liveData = filteredData.filter(d => liveDataSources.includes(d.source_name));
  const simulatedData = filteredData.filter(d => !liveDataSources.includes(d.source_name));

  const KpiTable: React.FC<{ title: string; data: KpiData[] }> = ({ title, data }) => (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-gray-300 mb-3">{title}</h3>
      <div className="overflow-x-auto max-h-[60vh] relative">
        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs text-gray-300 uppercase bg-gray-700/50 sticky top-0 backdrop-blur-sm">
            <tr>
              <th scope="col" className="px-6 py-3">Airport</th>
              <th scope="col" className="px-6 py-3">KPI Name</th>
              <th scope="col" className="px-6 py-3">Category</th>
              <th scope="col" className="px-6 py-3">Source</th>
              <th scope="col" className="px-6 py-3 text-center">Status</th>
              <th scope="col" className="px-6 py-3 text-right">Value</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={`${d.airport}-${d.kpi_name}`} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700/50">
                <td className="px-6 py-4 font-medium text-white">{d.airport}</td>
                <td className="px-6 py-4">{d.kpi_name}</td>
                <td className="px-6 py-4">{d.category}</td>
                <td className="px-6 py-4 text-xs font-mono">{d.source_name}</td>
                <td className="px-6 py-4 text-center"><StatusIndicator status={d.status} /></td>
                <td className="px-6 py-4 text-right font-mono text-sky-300">
                  {d.status === KpiStatus.Success
                    ? `${d.value.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${d.observationYear ? `(${d.observationYear})` : ''}`
                    : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold text-white">KPI Data Pipeline</h2>
          <p className="text-sm text-gray-400">Simulate fetching data for all KPIs and airports.</p>
        </div>
        <button
          onClick={handleFetchAll}
          disabled={isProcessing}
          className="flex items-center space-x-2 bg-sky-600 hover:bg-sky-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-all"
        >
          {isProcessing && <RefreshIcon className="w-5 h-5 animate-spin" />}
          <span>{isProcessing ? 'Fetching Data...' : 'Start Ingestion'}</span>
        </button>
      </div>
      
      <div className="mb-4">
          <label htmlFor="airport-filter" className="text-sm font-medium text-gray-300 mr-2">Filter by Airport:</label>
          <select 
            id="airport-filter"
            value={filterAirport}
            onChange={e => setFilterAirport(e.target.value)}
            className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-sky-500 focus:border-sky-500 p-2"
          >
              <option value="ALL">All Airports</option>
              {AIRPORTS.map(ap => <option key={ap.airport} value={ap.airport}>{ap.airport} - {ap.geo}</option>)}
          </select>
      </div>

      <KpiTable title="Live API Data" data={liveData} />
      <KpiTable title="Simulated Data (Gemini Fallback)" data={simulatedData} />
    </div>
  );
};

export default KpiPipelineDashboard;
