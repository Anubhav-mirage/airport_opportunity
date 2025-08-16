
import React from 'react';
import { AIRPORTS, WEIGHTS } from '../config/data';
import { KPI_MAPPING } from '../config/data';

const ConfigurationView: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Weights Configuration */}
      <div>
        <h2 className="text-xl font-bold text-white mb-2">Category Weights</h2>
        <p className="text-sm text-gray-400 mb-4">The contribution of each category to the total score.</p>
        <div className="bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-400">
              <thead className="text-xs text-gray-300 uppercase bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3">Category</th>
                  <th scope="col" className="px-6 py-3 text-right">Weight (%)</th>
                </tr>
              </thead>
              <tbody>
                {WEIGHTS.map((weight) => (
                  <tr key={weight.category} className="bg-gray-800 border-b border-gray-700">
                    <td className="px-6 py-4 font-medium text-white">{weight.category}</td>
                    <td className="px-6 py-4 text-right font-mono text-sky-300">{(weight.weight_pct * 100).toFixed(0)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Airports Configuration */}
      <div>
        <h2 className="text-xl font-bold text-white mb-2">Target Airports</h2>
        <p className="text-sm text-gray-400 mb-4">The list of global airports under evaluation.</p>
        <div className="bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-400">
              <thead className="text-xs text-gray-300 uppercase bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3">Airport Code</th>
                  <th scope="col" className="px-6 py-3">Geography</th>
                </tr>
              </thead>
              <tbody>
                {AIRPORTS.map((airport) => (
                  <tr key={airport.airport} className="bg-gray-800 border-b border-gray-700">
                    <td className="px-6 py-4 font-medium text-white">{airport.airport}</td>
                    <td className="px-6 py-4">{airport.geo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

       {/* KPIs Configuration */}
      <div>
        <h2 className="text-xl font-bold text-white mb-2">KPI Definitions</h2>
        <p className="text-sm text-gray-400 mb-4">Full list of Key Performance Indicators used in the model.</p>
        <div className="bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-700">
          <div className="overflow-x-auto max-h-[60vh]">
            <table className="w-full text-sm text-left text-gray-400">
              <thead className="text-xs text-gray-300 uppercase bg-gray-700/50 sticky top-0 backdrop-blur-sm">
                <tr>
                  <th scope="col" className="px-6 py-3">KPI Name</th>
                  <th scope="col" className="px-6 py-3">Category</th>
                  <th scope="col" className="px-6 py-3">Primary Source</th>
                </tr>
              </thead>
              <tbody>
                {KPI_MAPPING.map((kpi) => (
                  <tr key={kpi.kpi_name} className="bg-gray-800 border-b border-gray-700">
                    <td className="px-6 py-4 font-medium text-white">{kpi.kpi_name}</td>
                    <td className="px-6 py-4">{kpi.category}</td>
                    <td className="px-6 py-4 font-mono text-xs">{kpi.primary_source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ConfigurationView;
