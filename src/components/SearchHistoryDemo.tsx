import { useState } from 'react';
import { usePrevious } from '../hooks';

export const SearchHistoryDemo = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const previousSearchTerm = usePrevious(searchTerm);

  const handleSearch = () => {
    if (searchTerm.trim() && searchTerm !== previousSearchTerm) {
      setSearchHistory((prev) => [searchTerm, ...prev.slice(0, 9)]);
    }
  };

  const clearHistory = () => {
    setSearchHistory([]);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Historique de Recherche
      </h3>

      <div className="space-y-6">
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Rechercher..."
            className="w-full px-4 py-3 pl-12 pr-24 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
            🔍
          </span>
          <button
            onClick={handleSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            Search
          </button>
        </div>

        {/* Current vs Previous */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              Recherche précédente
            </div>
            <div className="font-mono text-sm text-gray-800 dark:text-white">
              {previousSearchTerm || '(aucune)'}
            </div>
          </div>

          <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
            <div className="text-xs text-blue-700 dark:text-blue-400 mb-2">
              Recherche actuelle
            </div>
            <div className="font-mono text-sm text-blue-800 dark:text-blue-300 font-semibold">
              {searchTerm || '(aucune)'}
            </div>
          </div>
        </div>

        {/* Search History */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-800 dark:text-white">
              Historique ({searchHistory.length})
            </h4>
            {searchHistory.length > 0 && (
              <button
                onClick={clearHistory}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                Effacer
              </button>
            )}
          </div>

          {searchHistory.length > 0 ? (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {searchHistory.map((term, index) => (
                <div
                  key={index}
                  className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                  onClick={() => setSearchTerm(term)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400">🕐</span>
                    <span className="text-gray-800 dark:text-white font-mono">
                      {term}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    #{index + 1}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              Aucun historique de recherche
            </div>
          )}
        </div>

        <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg">
          <p className="text-sm text-green-700 dark:text-green-400">
            💡 Appuyez sur Entrée ou cliquez sur Search pour ajouter à l'historique.
          </p>
        </div>
      </div>
    </div>
  );
};