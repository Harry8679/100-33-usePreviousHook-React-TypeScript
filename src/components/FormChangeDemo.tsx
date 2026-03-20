import { useState } from 'react';
import { usePrevious } from '../hooks';
import type { FormData } from '../types';

export const FormChangeDemo = () => {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    bio: '',
  });

  const previousFormData = usePrevious(formData);

  const hasChanges = JSON.stringify(formData) !== JSON.stringify(previousFormData || formData);

  const getChangedFields = (): string[] => {
    if (!previousFormData) return [];
    const changed: string[] = [];
    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      if (formData[key] !== previousFormData[key]) {
        changed.push(key);
      }
    });
    return changed;
  };

  const changedFields = getChangedFields();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Form Change Detection
      </h3>

      <div className="space-y-6">
        {/* Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Nom d'utilisateur
            </label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white transition-colors"
            />
            {changedFields.includes('username') && (
              <p className="mt-1 text-sm text-orange-600 dark:text-orange-400">
                ✏️ Modifié
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white transition-colors"
            />
            {changedFields.includes('email') && (
              <p className="mt-1 text-sm text-orange-600 dark:text-orange-400">
                ✏️ Modifié
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white transition-colors resize-none"
            />
            {changedFields.includes('bio') && (
              <p className="mt-1 text-sm text-orange-600 dark:text-orange-400">
                ✏️ Modifié
              </p>
            )}
          </div>
        </div>

        {/* Status */}
        <div className={`p-4 rounded-lg ${
          hasChanges
            ? 'bg-orange-100 dark:bg-orange-900/20'
            : 'bg-green-100 dark:bg-green-900/20'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`font-semibold ${
              hasChanges
                ? 'text-orange-700 dark:text-orange-400'
                : 'text-green-700 dark:text-green-400'
            }`}>
              {hasChanges ? '⚠️ Modifications non sauvegardées' : '✅ Aucune modification'}
            </span>
            {changedFields.length > 0 && (
              <span className="text-sm text-orange-600 dark:text-orange-400">
                {changedFields.length} champ{changedFields.length > 1 ? 's' : ''} modifié{changedFields.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>

        {/* Changed Fields */}
        {changedFields.length > 0 && (
          <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
            <div className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-2">
              Champs modifiés :
            </div>
            <div className="flex flex-wrap gap-2">
              {changedFields.map((field) => (
                <span
                  key={field}
                  className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm font-semibold"
                >
                  {field}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};