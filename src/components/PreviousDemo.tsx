import { BasicPreviousDemo } from './BasicPreviousDemo';
import { CounterComparisonDemo } from './CounterComparisonDemo';
import { FormChangeDemo } from './FormChangeDemo';
import { AnimationDemo } from './AnimationDemo';
import { SearchHistoryDemo } from './SearchHistoryDemo';
import { ColorPickerDemo } from './ColorPickerDemo';
import { DebuggerDemo } from './DebuggerDemo';

export const PreviousDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            🔄 usePrevious Hook
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
            Projet 33/100 • Previous Values Tracking
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Suivi et comparaison des valeurs précédentes
          </p>
        </div>

        {/* Demos */}
        <div className="space-y-8">
          {/* Row 1 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <BasicPreviousDemo />
            <CounterComparisonDemo />
          </div>

          {/* Row 2 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <FormChangeDemo />
            <AnimationDemo />
          </div>

          {/* Row 3 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <SearchHistoryDemo />
            <ColorPickerDemo />
          </div>

          {/* Row 4 */}
          <DebuggerDemo />

          {/* Features */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ✨ Fonctionnalités
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Simple</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    API ultra-simple
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Comparaison</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Compare valeurs facilement
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Change Detection</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Détecte les changements
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Animations</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Déclenche animations
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Debugging</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Débogue facilement
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Undo Pattern</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Implémenter undo
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Generic</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Fonctionne avec tout
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Type-Safe</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    100% TypeScript
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Code Examples */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              💻 Exemples d'utilisation
            </h2>

            <div className="space-y-6">
              {/* Basic Usage */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Utilisation basique :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`import { usePrevious } from './hooks';

const [count, setCount] = useState(0);
const previousCount = usePrevious(count);

// previousCount contient la valeur précédente de count
console.log(\`\${previousCount} → \${count}\`);`}
                </pre>
              </div>

              {/* Change Detection */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Détection de changement :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [value, setValue] = useState(0);
const previousValue = usePrevious(value);

const hasChanged = previousValue !== value;
const hasIncreased = previousValue !== undefined && value > previousValue;
const difference = previousValue !== undefined ? value - previousValue : 0;

return (
  <div>
    {hasChanged && <span>Valeur modifiée !</span>}
    {hasIncreased && <span>↑ Augmentation de {difference}</span>}
  </div>
);`}
                </pre>
              </div>

              {/* Animation Trigger */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Déclenchement d'animation :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [score, setScore] = useState(0);
const previousScore = usePrevious(score);

const hasIncreased = previousScore !== undefined && score > previousScore;

return (
  <div className={\`text-6xl transition-all \${
    hasIncreased ? 'scale-110 text-green-500' : 'scale-100'
  }\`}>
    {score}
  </div>
);`}
                </pre>
              </div>

              {/* Form Changes */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Détection de modifications formulaire :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [formData, setFormData] = useState({ name: '', email: '' });
const previousFormData = usePrevious(formData);

const hasUnsavedChanges = 
  JSON.stringify(formData) !== JSON.stringify(previousFormData || formData);

return (
  <div>
    {hasUnsavedChanges && (
      <div className="alert">
        ⚠️ Vous avez des modifications non sauvegardées
      </div>
    )}
  </div>
);`}
                </pre>
              </div>

              {/* Undo Pattern */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Pattern Undo :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [color, setColor] = useState('#3B82F6');
const previousColor = usePrevious(color);

const undo = () => {
  if (previousColor) {
    setColor(previousColor);
  }
};

return (
  <div>
    <ColorPicker value={color} onChange={setColor} />
    {previousColor && previousColor !== color && (
      <button onClick={undo}>
        ↶ Revenir à {previousColor}
      </button>
    )}
  </div>
);`}
                </pre>
              </div>

              {/* Debugging */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Débogage d'état :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [state, setState] = useState({ count: 0, text: '' });
const previousState = usePrevious(state);

useEffect(() => {
  if (previousState) {
    console.log('État précédent:', previousState);
    console.log('État actuel:', state);
    
    // Détecter quelles propriétés ont changé
    Object.keys(state).forEach(key => {
      if (state[key] !== previousState[key]) {
        console.log(\`\${key} a changé: \${previousState[key]} → \${state[key]}\`);
      }
    });
  }
}, [state, previousState]);`}
                </pre>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">🎯 Cas d'usage courants</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>🎨</span> UI & Animations
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Déclencher animations sur changement</li>
                  <li>• Afficher indicateurs de tendance</li>
                  <li>• Transitions visuelles fluides</li>
                  <li>• Feedback utilisateur dynamique</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>📝</span> Formulaires
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Détecter modifications non sauvegardées</li>
                  <li>• Avertir avant de quitter</li>
                  <li>• Tracking des changements de champs</li>
                  <li>• Historique de saisie</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>🔍</span> Debugging
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Logger les changements d'état</li>
                  <li>• Comparer valeurs avant/après</li>
                  <li>• Identifier propriétés modifiées</li>
                  <li>• Tracer flux de données</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>↶</span> Undo/Redo
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Implémenter undo simple</li>
                  <li>• Retour à valeur précédente</li>
                  <li>• Comparaison avant/après</li>
                  <li>• Navigation dans historique</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};