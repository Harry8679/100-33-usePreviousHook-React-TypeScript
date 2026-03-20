import { useState } from 'react';
import { usePrevious } from '../hooks';

export const ColorPickerDemo = () => {
  const [currentColor, setCurrentColor] = useState('#3B82F6');
  const previousColor = usePrevious(currentColor);

  const presetColors = [
    '#EF4444', '#F59E0B', '#10B981', '#3B82F6', 
    '#8B5CF6', '#EC4899', '#6366F1', '#14B8A6',
  ];

  const randomColor = () => {
    const hex = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setCurrentColor(hex);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Color Picker avec Historique
      </h3>

      <div className="space-y-6">
        {/* Color Display */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Couleur précédente
            </div>
            <div
              className="h-32 rounded-xl border-4 border-gray-200 dark:border-gray-700 transition-all"
              style={{ backgroundColor: previousColor || '#CCCCCC' }}
            />
            <div className="mt-2 text-center font-mono text-sm text-gray-600 dark:text-gray-400">
              {previousColor || 'Aucune'}
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Couleur actuelle
            </div>
            <div
              className="h-32 rounded-xl border-4 border-blue-500 transition-all shadow-lg"
              style={{ backgroundColor: currentColor }}
            />
            <div className="mt-2 text-center font-mono text-sm text-gray-800 dark:text-white font-bold">
              {currentColor}
            </div>
          </div>
        </div>

        {/* Color Picker */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Choisir une couleur
          </label>
          <div className="flex gap-3">
            <input
              type="color"
              value={currentColor}
              onChange={(e) => setCurrentColor(e.target.value)}
              className="w-20 h-12 rounded-lg cursor-pointer border-2 border-gray-300 dark:border-gray-600"
            />
            <input
              type="text"
              value={currentColor}
              onChange={(e) => setCurrentColor(e.target.value)}
              className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white font-mono transition-colors"
            />
            <button
              onClick={randomColor}
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors"
            >
              🎲 Aléatoire
            </button>
          </div>
        </div>

        {/* Preset Colors */}
        <div>
          <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Couleurs prédéfinies
          </div>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {presetColors.map((color) => (
              <button
                key={color}
                onClick={() => setCurrentColor(color)}
                className={`h-12 rounded-lg transition-all hover:scale-110 ${
                  currentColor === color
                    ? 'ring-4 ring-blue-500 ring-offset-2 dark:ring-offset-gray-800'
                    : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Undo Button */}
        {previousColor && previousColor !== currentColor && (
          <button
            onClick={() => setCurrentColor(previousColor)}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-bold transition-all shadow-lg"
          >
            ↶ Revenir à la couleur précédente
          </button>
        )}

        {/* Info */}
        <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-blue-700 dark:text-blue-400">
              Couleur changée :
            </span>
            <span className={`px-3 py-1 rounded-full font-bold ${
              previousColor !== currentColor
                ? 'bg-green-500 text-white'
                : 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
            }`}>
              {previousColor !== currentColor ? 'Oui' : 'Non'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};