import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import MovieGrid from './components/MovieGrid';
import SearchBar from './components/SearchBar';
import Loading from './components/Loading';
import MovieModal from './components/MovieModal';
import { getPopularMovies, getTrendingMovies, searchMovies } from './services/tmdb';

function App() {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);

      // Load trending movies for hero
      const trendingData = await getTrendingMovies();
      const featured = trendingData.results[0];
      setFeaturedMovie(featured);
      setTrendingMovies(trendingData.results.slice(1, 11));

      // Load popular movies
      const popularData = await getPopularMovies();
      setPopularMovies(popularData.results);

    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const data = await searchMovies(query);
      setSearchResults(data.results);
    } catch (error) {
      console.error('Error searching movies:', error);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {!searchQuery && <Hero movie={featuredMovie} />}

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} />

      {/* Movie Grids */}
      <div className="space-y-12 pb-12">
        {searchQuery ? (
          searchResults.length > 0 ? (
            <MovieGrid
              movies={searchResults}
              title={`Resultados para "${searchQuery}"`}
              onMovieClick={setSelectedMovie}
            />
          ) : (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-400">
                No se encontraron películas para "{searchQuery}"
              </p>
            </div>
          )
        ) : (
          <>
            <MovieGrid
              movies={trendingMovies}
              title="🔥 Tendencias Hoy"
              onMovieClick={setSelectedMovie}
            />
            <MovieGrid
              movies={popularMovies}
              title="⭐ Películas Populares"
              onMovieClick={setSelectedMovie}
            />
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm">
        <p>Powered by The Movie Database (TMDB) API</p>
      </footer>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default App;
