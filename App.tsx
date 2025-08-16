
import React, { useState, useCallback } from 'react';
import { KpiData, AirportScore } from './types';
import { calculateScores } from './services/scoringService';
import Scorecard from './components/Scorecard';
import KpiPipelineDashboard from './components/KpiPipelineDashboard';
import ConfigurationView from './components/ConfigurationView';
import { ChartBarIcon, PipelineIcon, CogIcon, CalculatorIcon, PlayIcon } from './components/icons';

type Tab = 'scorecard' | 'pipeline' | 'config';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('pipeline');
  const [kpiData, setKpiData] = useState<KpiData[]>([]);
  const [scores, setScores] = useState<AirportScore[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isScoring, setIsScoring] = useState<boolean>(false);

  const handleDataUpdate = useCallback((data: KpiData[]) => {
    setKpiData(data);
    setScores([]); // Reset scores when new data comes in
  }, []);

  const handleCalculateScores = () => {
    setIsScoring(true);
    // Simulate scoring time
    setTimeout(() => {
      const calculated = calculateScores(kpiData);
      setScores(calculated);
      setIsScoring(false);
      setActiveTab('scorecard');
    }, 500);
  };
  
  const TabButton: React.FC<{ tabName: Tab; icon: React.ReactNode; label: string }> = ({ tabName, icon, label }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        activeTab === tabName
          ? 'bg-sky-600 text-white'
          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col p-4 md:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Airport Opportunity Scorecard</h1>
        <p className="text-gray-400 mt-1">Dynamic KPI ingestion & scoring framework</p>
      </header>
      
      <main className="flex-grow flex flex-col">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div className="flex space-x-2 bg-gray-800 p-1.5 rounded-lg border border-gray-700">
                <TabButton tabName="pipeline" icon={<PipelineIcon className="w-5 h-5"/>} label="KPI Data Pipeline"/>
                <TabButton tabName="scorecard" icon={<ChartBarIcon className="w-5 h-5"/>} label="Opportunity Scorecard"/>
                <TabButton tabName="config" icon={<CogIcon className="w-5 h-5"/>} label="Configuration"/>
            </div>
            {kpiData.length > 0 && activeTab !== 'config' && (
                 <button
                    onClick={handleCalculateScores}
                    disabled={isScoring || isProcessing}
                    className="flex items-center space-x-2 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-all w-full md:w-auto"
                >
                    {isScoring 
                        ? <CalculatorIcon className="w-5 h-5 animate-pulse"/> 
                        : <PlayIcon className="w-5 h-5"/>
                    }
                    <span>{isScoring ? 'Calculating...' : 'Calculate Scores'}</span>
                </button>
            )}
        </div>
        
        <div className="flex-grow">
          {activeTab === 'pipeline' && <KpiPipelineDashboard onDataUpdate={handleDataUpdate} isProcessing={isProcessing} setIsProcessing={setIsProcessing} />}
          {activeTab === 'scorecard' && <Scorecard scores={scores} />}
          {activeTab === 'config' && <ConfigurationView />}
        </div>
      </main>

      <footer className="text-center text-xs text-gray-600 mt-8">
        <p>&copy; {new Date().getFullYear()} GMR Evaluation Framework. Data is simulated via Gemini API for demonstration purposes.</p>
      </footer>
    </div>
  );
};

export default App;
