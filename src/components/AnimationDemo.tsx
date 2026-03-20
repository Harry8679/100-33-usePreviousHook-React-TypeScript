import { useState } from 'react';
import { usePrevious } from '../hooks';

export const AnimationDemo = () => {
  const [value, setValue] = useState(50);
  const previousValue = usePrevious(value);

  const hasIncreased = previousValue !== undefined && value > previousValue;
  const hasDecreased = previousValue !== undefined && value < previousValue;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Animation sur Changement
      </h3>

      <div className="space-y-6">
        {/* Animated Display */}
        <div className="p-8 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
          <div className="text-center mb-6">
            <div className={`text-7xl font-bold transition-all duration-300 ${
              hasIncreased
                ? 'text-green-600 dark:text-green-400 scale-110'
                : hasDecreased
                ? 'text-red-600 dark:text-red-400 scale-90'
                : 'text-purple-600 dark:text-purple-400 scale-100'
            }`}>
              {value}
            </div>
            {hasIncreased && (
              <div className="text-2xl text-green-600 dark:text-green-400 animate-bounce">
                ↑
              </div>
            )}
            {hasDecreased && (
              <div className="text-2xl text-red-600 dark:text-red-400 animate-bounce">
                ↓
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="relative h-8 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`absolute h-full transition-all duration-500 rounded-full ${
                hasIncreased
                  ? 'bg-green-500'
                  : hasDecreased
                  ? 'bg-red-500'
                  : 'bg-purple-500'
              }`}
              style={{ width: `${value}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
              {value}%
            </div>
          </div>
        </div>

        {/* Slider */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Ajuster la valeur
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(e) => setValue(parseInt(e.target.value))}
            className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={() => setValue(0)}
            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
          >
            0%
          </button>
          <button
            onClick={() => setValue(33)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            33%
          </button>
          <button
            onClick={() => setValue(66)}
            className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors"
          >
            66%
          </button>
          <button
            onClick={() => setValue(100)}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
          >
            100%
          </button>
        </div>

        {/* Info */}
        <div className="p-4 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-purple-700 dark:text-purple-400 mb-1">
                Valeur précédente
              </div>
              <div className="text-xl font-bold text-purple-600 dark:text-purple-300">
                {previousValue ?? '-'}%
              </div>
            </div>
            <div>
              <div className="text-xs text-purple-700 dark:text-purple-400 mb-1">
                Changement
              </div>
              <div className="text-xl font-bold text-purple-600 dark:text-purple-300">
                {previousValue !== undefined ? (value - previousValue > 0 ? '+' : '') + (value - previousValue) : '0'}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};