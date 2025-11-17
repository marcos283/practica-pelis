import { useState, useEffect } from 'react';
import { getImageUrl } from '../services/tmdb';

const Hero = ({ movie }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!movie) return null;

  const backdropUrl = getImageUrl(movie.backdrop_path, 'original');
  const posterUrl = getImageUrl(movie.poster_path, 'w500');
  const rating = movie.vote_average?.toFixed(1);

  return (
    <div className="relative h-[80vh] overflow-hidden mb-12">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        <img
          src={backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-slate-900/80" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
        <div className="flex gap-8 items-center w-full">
          {/* Poster with 3D effect */}
          <div
            className="hidden md:block flex-shrink-0 animate-slide-up"
            style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <img
              src={posterUrl}
              alt={movie.title}
              className="w-64 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Movie Info */}
          <div className="flex-1 space-y-4">
            <div
              className="inline-block glass-effect px-4 py-2 rounded-full text-sm font-semibold animate-fade-in"
            >
              🔥 Película Destacada
            </div>

            <h1
              className="text-5xl md:text-7xl font-bold text-shadow animate-slide-up"
              style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}
            >
              {movie.title}
            </h1>

            <div
              className="flex items-center gap-4 text-lg animate-slide-up"
              style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}
            >
              <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
                <span className="text-yellow-400 text-2xl">★</span>
                <span className="font-bold">{rating}</span>
              </div>
              <span className="text-gray-300">
                {movie.release_date?.split('-')[0]}
              </span>
            </div>

            <p
              className="text-lg text-gray-300 max-w-3xl leading-relaxed text-shadow animate-slide-up"
              style={{ animationDelay: '0.5s', opacity: 0, animationFillMode: 'forwards' }}
            >
              {movie.overview}
            </p>

            <div
              className="flex gap-4 pt-4 animate-slide-up"
              style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}
            >
              <button className="glass-effect px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                ▶ Ver Trailer
              </button>
              <button className="glass-effect px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                + Mi Lista
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="glass-effect w-8 h-12 rounded-full flex items-end justify-center pb-2">
          <div className="w-1 h-3 bg-white rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
