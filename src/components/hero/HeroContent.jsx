export default function HeroContent() {
  return (
    <div className="absolute inset-0 flex items-center z-20">
      <div className="max-w-7xl mx-auto w-full px-8">
        <div className="max-w-xl opacity-0 animate-[fadeIn_1.2s_ease_forwards]">
          <p className="text-cyan-400 uppercase tracking-[0.35em] text-sm mb-4">
            IIT Bombay Presents
          </p>

          <h1 className="text-white font-black leading-none text-4xl sm:text-5xl md:text-7xl lg:text-8xl">
            TECHFEST
          </h1>

          <h2 className="mt-2 text-3xl sm:text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-cyan-300 via-white to-violet-400 bg-clip-text text-transparent">
            Beyond Reality
          </h2>

          <p className="mt-6 text-gray-300 text-base sm:text-lg leading-7 sm:leading-8">
            Enter an immersive universe where Artificial Intelligence,
            Robotics, Space Technology, Innovation and Engineering come
            together in one unforgettable experience.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() =>
                document
                  .getElementById("ai-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 shadow-lg shadow-cyan-500/40"
            >
              Explore
            </button>

            <button
              className="px-8 py-4 rounded-xl border border-cyan-400 text-cyan-300 hover:bg-cyan-500/10"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}