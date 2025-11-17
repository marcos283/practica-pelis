import { useEffect, useRef, useState } from 'react';
import VanillaTilt from 'vanilla-tilt';
import { getImageUrl } from '../services/tmdb';

const MovieCard = ({ movie, onClick }) => {
  const tiltRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (tiltRef.current) {
      VanillaTilt.init(tiltRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        'max-glare': 0.3,
        scale: 1.05,
      });
    }

    return () => {
      if (tiltRef.current?.vanillaTilt) {
        tiltRef.current.vanillaTilt.destroy();
      }
    };
  }, []);

  const posterUrl = getImageUrl(movie.poster_path, 'w500');
  const rating = movie.vote_average?.toFixed(1);

  return (
    <div
      ref={tiltRef}
      onClick={() => onClick && onClick(movie)}
      className="relative group cursor-pointer transform transition-all duration-300"
    >
      <div className="relative overflow-hidden rounded-xl shadow-2xl">
        {/* Poster Image */}
        <div className="aspect-[2/3] relative bg-slate-800">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-700 to-slate-800" />
          )}
          <img
            src={posterUrl || '/placeholder.png'}
            alt={movie.title}
            className={`w-full h-full object-cover transition-all duration-500 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 glass-effect px-3 py-1 rounded-full flex items-center gap-1">
          <span className="text-yellow-400 text-lg">★</span>
          <span className="font-bold text-sm">{rating}</span>
        </div>

        {/* Movie Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-lg font-bold text-shadow mb-1 line-clamp-2">
            {movie.title}
          </h3>
          <p className="text-sm text-gray-300 text-shadow">
            {movie.release_date?.split('-')[0] || 'N/A'}
          </p>
          <p className="text-xs text-gray-400 mt-2 line-clamp-3">
            {movie.overview || 'Sin descripción disponible'}
          </p>
          <div className="mt-3 text-center">
            <span className="text-xs glass-effect px-3 py-1 rounded-full inline-block">
              Click para ver más 👆
            </span>
          </div>
        </div>

        {/* Shine Effect on Hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
      </div>
    </div>
  );
};

export default MovieCard;
