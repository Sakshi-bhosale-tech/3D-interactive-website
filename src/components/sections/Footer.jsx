export default function Footer() {
  return (
    <footer className=" border-t border-cyan-500/20 py-12">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center">

        <div>
          <h2 className="text-3xl font-bold text-white">
            TECHFEST
          </h2>

          <p className="text-gray-400 mt-2">
            Beyond Reality
          </p>
        </div>

        <div className="flex gap-8 mt-8 md:mt-0 text-gray-300">
          <a href="#">Home</a>
          <a href="#ai-section">AI</a>
          <a href="#robotics-section">Robotics</a>
          <a href="#events-section">Events</a>
        </div>

        <p className="text-gray-500 mt-8 md:mt-0">
          © 2026 Techfest IIT Bombay
        </p>

      </div>
    </footer>
  );
}