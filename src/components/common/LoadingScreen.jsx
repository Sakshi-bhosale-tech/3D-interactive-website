export default function LoadingScreen({ progress }) {
  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center
      bg-[#030712] transition-opacity duration-700
      ${progress >= 100 ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {/* Logo */}
      <h1 className="text-5xl md:text-7xl font-black text-white tracking-widest">
        TECHFEST
      </h1>

      <p className="mt-3 text-cyan-400 tracking-[0.35em] uppercase text-sm">
        Beyond Reality
      </p>

      {/* Progress Bar */}
      <div className="w-80 h-2 mt-12 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-cyan-400 transition-all duration-300"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      {/* Percentage */}
      <p className="mt-5 text-white text-lg font-semibold">
        {progress}%
      </p>

      {/* Loading Text */}
      <p className="mt-2 text-cyan-400 tracking-[0.3em] uppercase text-sm">
        Initializing Future...
      </p>
    </div>
  );
}