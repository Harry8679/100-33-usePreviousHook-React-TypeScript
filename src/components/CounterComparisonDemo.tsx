import { useState } from 'react';
import { usePrevious } from '../hooks';

export const CounterComparisonDemo = () => {
  const [score, setScore] = useState(0);
  const previousScore = usePrevious(score);

  const difference = previousScore !== undefined ? score - previousScore : 0;
  const trend = difference > 0 ? 'up' : difference < 0 ? 'down' : 'stable';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Score Tracker
      </h3>

      <div className="space-y-6">
        {/* Score Display */}
        <div className="p-8 bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl text-center">
          <div className="text-6xl font-bold text-blue-600 dark:text-blue-400 mb-4">
            {score}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Score actuel
          </div>
        </div>

        {/* Comparison */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              Précédent
            </div>
            <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">
              {previousScore ?? '-'}
            </div>
          </div>

          <div className={`p-4 rounded-lg text-center ${
            trend === 'up'
              ? 'bg-green-100 dark:bg-green-900/20'
              : trend === 'down'
              ? 'bg-red-100 dark:bg-red-900/20'
              : 'bg-gray-100 dark:bg-gray-700/20'
          }`}>
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              Tendance
            </div>
            <div className={`text-2xl font-bold ${
              trend === 'up'
                ? 'text-green-600 dark:text-green-400'
                : trend === 'down'
                ? 'text-red-600 dark:text-red-400'
                : 'text-gray-600 dark:text-gray-400'
            }`}>
              {trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→'}
            </div>
          </div>

          <div className={`p-4 rounded-lg text-center ${
            difference > 0
              ? 'bg-green-100 dark:bg-green-900/20'
              : difference < 0
              ? 'bg-red-100 dark:bg-red-900/20'
              : 'bg-gray-100 dark:bg-gray-700/20'
          }`}>
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              Différence
            </div>
            <div className={`text-2xl font-bold ${
              difference > 0
                ? 'text-green-600 dark:text-green-400'
                : difference < 0
                ? 'text-red-600 dark:text-red-400'
                : 'text-gray-600 dark:text-gray-400'
            }`}>
              {difference > 0 ? '+' : ''}{difference}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={() => setScore(score - 10)}
            className="px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
          >
            -10
          </button>
          <button
            onClick={() => setScore(score - 1)}
            className="px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors"
          >
            -1
          </button>
          <button
            onClick={() => setScore(score + 1)}
            className="px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
          >
            +1
          </button>
          <button
            onClick={() => setScore(score + 10)}
            className="px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            +10
          </button>
        </div>

        <button
          onClick={() => setScore(0)}
          className="w-full px-4 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
        >
          Réinitialiser
        </button>
      </div>
    </div>
  );
};