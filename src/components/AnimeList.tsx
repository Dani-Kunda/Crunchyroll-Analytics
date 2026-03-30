import { useEffect, useState } from 'react';
import { Star, TrendingUp } from 'lucide-react';
import { supabase, Anime } from '../lib/supabase';

export default function AnimeList() {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'rating' | 'title'>('rating');

  useEffect(() => {
    fetchAnimes();
  }, [sortBy]);

  async function fetchAnimes() {
    setLoading(true);
    const { data, error } = await supabase
      .from('anime')
      .select('*')
      .order(sortBy === 'rating' ? 'rating' : 'title', {
        ascending: sortBy === 'title'
      });

    if (error) {
      console.error('Error fetching anime:', error);
    } else {
      setAnimes(data || []);
    }
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-orange-500 mb-2">Anime Data Analytics</h1>
          <p className="text-gray-400">Discover and analyze top anime series</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('rating')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              sortBy === 'rating'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <TrendingUp size={18} />
            By Rating
          </button>
          <button
            onClick={() => setSortBy('title')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'title'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            A-Z
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {animes.map((anime) => (
          <div
            key={anime.id}
            className="bg-gray-800 dark:bg-gray-800 light:bg-white rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-700 dark:border-gray-700 light:border-gray-200"
          >
            <div className="flex">
              <div className="w-32 h-48 flex-shrink-0">
                <img
                  src={anime.image_url}
                  alt={anime.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.pexels.com/photos/7991319/pexels-photo-7991319.jpeg';
                  }}
                />
              </div>

              <div className="flex-1 p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white dark:text-white light:text-gray-900 mb-1">
                      {anime.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-orange-400 font-medium">{anime.type}</span>
                      <span className="text-gray-400 dark:text-gray-400 light:text-gray-600">{anime.genre}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-orange-500 px-4 py-2 rounded-lg">
                    <Star size={20} fill="#ffffff" color="#ffffff" />
                    <span className="text-white font-bold text-lg">{anime.rating}</span>
                  </div>
                </div>

                <p className="text-gray-300 dark:text-gray-300 light:text-gray-700 text-sm line-clamp-2">
                  {anime.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
