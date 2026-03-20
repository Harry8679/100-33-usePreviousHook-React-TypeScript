import { useState } from 'react';
import { usePrevious } from '../hooks';

interface DebugState {
  count: number;
  text: string;
  enabled: boolean;
}

export const DebuggerDemo = () => {
  const [state, setState] = useState<DebugState>({
    count: 0,
    text: '',
    enabled: false,
  });

  const previousState = usePrevious(state);

  const getChangedProperties = (): Array<keyof DebugState> => {
    if (!previousState) return [];
    return (Object.keys(state) as Array<keyof DebugState>).filter(
      (key) => state[key] !== previousState[key]
    );
  };

  const changedProps = getChangedProperties();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        State Debugger
      </h3>

      <div className="space-y-6">
        {/* Controls */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Counter: {state.count}
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => setState({ ...state, count: state.count - 1 })}
                className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
              >
                -
              </button>
              <button
                onClick={() => setState({ ...state, count: state.count + 1 })}
                className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Text
            </label>
            <input
              type="text"
              value={state.text}
              onChange={(e) => setState({ ...state, text: e.target.value })}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white transition-colors"
            />
          </div>

          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={state.enabled}
                onChange={(e) => setState({ ...state, enabled: e.target.checked })}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Enabled
              </span>
            </label>
          </div>
        </div>

        {/* Debug Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-bold">
              État précédent
            </div>
            <pre className="text-xs text-gray-700 dark:text-gray-300 font-mono overflow-x-auto">
              {JSON.stringify(previousState, null, 2)}
            </pre>
          </div>

          <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
            <div className="text-xs text-blue-700 dark:text-blue-400 mb-2 font-bold">
              État actuel
            </div>
            <pre className="text-xs text-blue-800 dark:text-blue-300 font-mono overflow-x-auto">
              {JSON.stringify(state, null, 2)}
            </pre>
          </div>
        </div>

        {/* Changed Properties */}
        {changedProps.length > 0 && (
          <div className="p-4 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
            <div className="text-sm font-bold text-orange-700 dark:text-orange-400 mb-3">
              🔍 Propriétés modifiées :
            </div>
            <div className="space-y-2">
              {changedProps.map((prop) => (
                <div
                  key={prop}
                  className="p-3 bg-white dark:bg-gray-800 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-gray-800 dark:text-white">
                      {prop}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-red-600 dark:text-red-400 font-mono">
                      {JSON.stringify(previousState?.[prop])}
                    </span>
                    <span className="text-gray-400">→</span>
                    <span className="text-green-600 dark:text-green-400 font-mono">
                      {JSON.stringify(state[prop])}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {changedProps.length === 0 && previousState && (
          <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg text-center">
            <span className="text-green-700 dark:text-green-400 font-semibold">
              ✅ Aucun changement détecté
            </span>
          </div>
        )}
      </div>
    </div>
  );
};