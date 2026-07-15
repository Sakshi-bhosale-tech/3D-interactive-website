import { Atom, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-40 px-10 py-6">
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-cyan-500/20">
        <div className="flex items-center gap-3">
          <Atom className="text-cyan-400" size={28} />
          <h2 className="font-bold tracking-widest text-xl">
            TECHFEST
          </h2>
        </div>

        <div className="hidden md:flex gap-10 text-gray-300">
          <a href="#">Home</a>

<a href="#ai-section">AI</a>

<a href="#robotics-section">Robotics</a>

<a href="#events-section">Events</a>
        </div>

        <Menu className="md:hidden" />
      </nav>
    </header>
  );
}