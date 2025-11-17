const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative">
        {/* Spinning circles */}
        <div className="w-20 h-20 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
        <div className="absolute inset-0 w-20 h-20 border-4 border-pink-500/30 border-b-pink-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }} />

        {/* Text */}
        <p className="mt-6 text-center text-lg font-semibold animate-pulse">
          Cargando películas...
        </p>
      </div>
    </div>
  );
};

export default Loading;
