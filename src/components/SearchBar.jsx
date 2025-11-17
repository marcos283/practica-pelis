import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 mb-12">
      <form onSubmit={handleSubmit} className="relative">
        <div className="glass-effect rounded-full overflow-hidden flex items-center">
          <span className="pl-6 text-2xl">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar películas..."
            className="flex-1 px-6 py-4 bg-transparent outline-none text-lg placeholder-gray-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onSearch('');
              }}
              className="px-4 text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          )}
          <button
            type="submit"
            className="px-8 py-4 bg-purple-600 hover:bg-purple-700 transition-colors font-semibold rounded-r-full"
          >
            Buscar
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
