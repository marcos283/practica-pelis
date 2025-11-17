import { useEffect } from 'react';
import { getImageUrl } from '../services/tmdb';

const MovieModal = ({ movie, onClose }) => {
  useEffect(() => {
    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden';

    // Close on Escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  if (!movie) return null;

  const backdropUrl = getImageUrl(movie.backdrop_path, 'original');
  const posterUrl = getImageUrl(movie.poster_path, 'w500');
  const rating = movie.vote_average?.toFixed(1);
  const year = movie.release_date?.split('-')[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Modal content */}
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 rounded-2xl shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with backdrop image */}
        <div className="relative h-64 md:h-96 overflow-hidden rounded-t-2xl">
          <img
            src={backdropUrl || posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center glass-effect rounded-full hover:bg-white/30 transition-all duration-300 text-2xl"
          >
            ✕
          </button>

          {/* Title overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-4xl md:text-5xl font-bold text-shadow mb-2">
              {movie.title}
            </h2>
            <div className="flex items-center gap-4 text-lg">
              <div className="flex items-center gap-2 glass-effect px-3 py-1 rounded-full">
                <span className="text-yellow-400 text-xl">★</span>
                <span className="font-bold">{rating}</span>
              </div>
              {year && (
                <span className="text-gray-300">{year}</span>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Synopsis */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-3 text-purple-400">
              📖 Sinopsis
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              {movie.overview || 'No hay sinopsis disponible para esta película.'}
            </p>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="glass-effect p-4 rounded-xl">
              <h4 className="text-sm text-gray-400 mb-1">Fecha de Estreno</h4>
              <p className="text-lg font-semibold">
                {movie.release_date ? new Date(movie.release_date).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }) : 'No disponible'}
              </p>
            </div>

            <div className="glass-effect p-4 rounded-xl">
              <h4 className="text-sm text-gray-400 mb-1">Popularidad</h4>
              <p className="text-lg font-semibold">
                {movie.popularity?.toFixed(0)} puntos
              </p>
            </div>

            <div className="glass-effect p-4 rounded-xl">
              <h4 className="text-sm text-gray-400 mb-1">Votos</h4>
              <p className="text-lg font-semibold">
                {movie.vote_count?.toLocaleString('es-ES')} votos
              </p>
            </div>

            <div className="glass-effect p-4 rounded-xl">
              <h4 className="text-sm text-gray-400 mb-1">Idioma Original</h4>
              <p className="text-lg font-semibold uppercase">
                {movie.original_language}
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <button className="flex-1 glass-effect px-6 py-3 rounded-full font-semibold hover:bg-purple-600 hover:border-purple-600 transition-all duration-300 transform hover:scale-105">
              ▶ Ver Trailer
            </button>
            <button className="flex-1 glass-effect px-6 py-3 rounded-full font-semibold hover:bg-pink-600 hover:border-pink-600 transition-all duration-300 transform hover:scale-105">
              + Mi Lista
            </button>
            <button className="glass-effect px-6 py-3 rounded-full font-semibold hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 transform hover:scale-105">
              ℹ Más Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
