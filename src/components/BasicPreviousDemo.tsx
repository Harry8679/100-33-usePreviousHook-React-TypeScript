import { useState } from 'react';
import { usePrevious } from '../hooks';

export const BasicPreviousDemo = () => {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Previous Value Basique
      </h3>

      <div className="space-y-6">
        {/* Display */}
        <div className="p-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl">
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Valeur précédente
              </div>
              <div className="text-5xl font-bold text-gray-400 dark:text-gray-500">
                {previousCount ?? '-'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Valeur actuelle
              </div>
              <div className="text-5xl font-bold text-blue-600 dark:text-blue-400">
                {count}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setCount(count - 1)}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
          >
            - 1
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
          >
            Reset
          </button>
          <button
            onClick={() => setCount(count + 1)}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
          >
            + 1
          </button>
        </div>

        {/* Info */}
        <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                A changé :
              </span>
              <span className={`px-3 py-1 rounded-full font-bold ${
                previousCount !== count
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}>
                {previousCount !== count ? 'Oui' : 'Non'}
              </span>
            </div>
            {previousCount !== undefined && (
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                  Différence :
                </span>
                <span className="text-lg font-bold text-blue-600 dark:text-blue-300">
                  {count - previousCount > 0 ? '+' : ''}{count - previousCount}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};