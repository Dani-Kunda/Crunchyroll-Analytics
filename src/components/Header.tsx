import { Moon, Sun, PlayCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-gray-900 dark:bg-gray-900 light:bg-orange-500 border-b border-gray-800 dark:border-gray-800 light:border-orange-600 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <PlayCircle size={32} className="text-orange-500 dark:text-orange-500 light:text-white" />
            <div>
              <h1 className="text-2xl font-bold text-orange-500 dark:text-orange-500 light:text-white">
                Crunchyroll Analytics
              </h1>
              <p className="text-xs text-gray-400 dark:text-gray-400 light:text-orange-100">
                Data-Driven Anime Insights
              </p>
            </div>
          </div>

          <button
            onClick={toggleTheme}
            className="p-3 rounded-lg bg-gray-800 dark:bg-gray-800 light:bg-orange-600 hover:bg-gray-700 dark:hover:bg-gray-700 light:hover:bg-orange-700 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun size={24} className="text-orange-500 dark:text-orange-500 light:text-white" />
            ) : (
              <Moon size={24} className="text-orange-500 dark:text-orange-500 light:text-white" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
