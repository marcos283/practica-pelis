import MovieCard from './MovieCard';

const MovieGrid = ({ movies, title, onMovieClick }) => {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-12">
      <h2 className="text-3xl font-bold mb-8 text-shadow">
        {title}
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie, index) => (
          <div
            key={movie.id}
            className="animate-scale-in"
            style={{
              animationDelay: `${index * 0.05}s`,
              opacity: 0,
              animationFillMode: 'forwards',
            }}
          >
            <MovieCard movie={movie} onClick={onMovieClick} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MovieGrid;
