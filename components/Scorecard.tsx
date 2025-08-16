
import React from 'react';
import { AirportScore, Category, Weight } from '../types';
import { WEIGHTS } from '../config/data';
import { WarningIcon } from './icons';

interface ScorecardProps {
  scores: AirportScore[];
}

const CATEGORY_COLORS: { [key in Category]: string } = {
  [Category.Macro]: 'bg-blue-500',
  [Category.AirTravel]: 'bg-sky-500',
  [Category.Competitive]: 'bg-indigo-500',
  [Category.Policy]: 'bg-purple-500',
  [Category.NonAero]: 'bg-pink-500',
  [Category.Connectivity]: 'bg-teal-500',
  [Category.Risk]: 'bg-red-500',
};

const CategoryBar: React.FC<{ category: Category; score: number; weight: number }> = ({ category, score, weight }) => (
  <div className="group relative" style={{ width: `${weight * 100}%` }}>
    <div
      className={`h-full ${CATEGORY_COLORS[category]} rounded-sm transition-all duration-300`}
      style={{ width: `${score}%` }}
    />
    <div className="absolute hidden group-hover:block bottom-full mb-2 left-1/2 -translate-x-1/2 w-max p-2 text-xs text-white bg-gray-900/80 rounded-md backdrop-blur-sm shadow-lg">
      <p className="font-bold">{category}</p>
      <p>Score: {score.toFixed(1)} / 100</p>
      <p>Weight: {(weight * 100).toFixed(0)}%</p>
    </div>
  </div>
);

const Scorecard: React.FC<ScorecardProps> = ({ scores }) => {
  if (scores.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-gray-800 rounded-lg">
        <h2 className="text-2xl font-bold text-gray-400">No Scores Calculated</h2>
        <p className="mt-2 text-gray-500">
          Go to the "KPI Data Pipeline" tab and fetch the KPI data first, then click "Calculate Scores".
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {scores.map((airportScore, index) => (
        <div key={airportScore.airport} className="bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-700 transition-all hover:border-sky-500 hover:shadow-sky-500/10">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <span className="flex items-center justify-center w-10 h-10 text-xl font-bold bg-gray-700 rounded-full text-sky-400">{index + 1}</span>
              <div>
                <h3 className="text-xl font-bold text-white">{airportScore.airport}</h3>
                <p className="text-sm text-gray-400">{airportScore.geo}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Total Score</p>
              <p className="text-3xl font-bold text-sky-400">{airportScore.totalScore.toFixed(2)}</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-semibold text-gray-400 mb-1">Score Composition</p>
            <div className="w-full h-3 bg-gray-700 rounded-full flex overflow-hidden">
                {airportScore.categoryScores.map(cs => {
                    const weight = WEIGHTS.find(w => w.category === cs.category)?.weight_pct ?? 0;
                    return <CategoryBar key={cs.category} category={cs.category} score={cs.score} weight={weight} />;
                })}
            </div>
          </div>
          
          {airportScore.issues.length > 0 && (
            <div className="mt-4 p-3 bg-yellow-900/30 border border-yellow-700/50 rounded-md">
                <div className="flex items-start">
                    <WarningIcon className="w-5 h-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                        <h4 className="font-semibold text-yellow-400">Scoring Notices</h4>
                        <ul className="list-disc list-inside text-xs text-yellow-300/80 mt-1 space-y-1">
                            {airportScore.issues.map((issue, i) => (
                                <li key={i}>{issue}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Scorecard;
