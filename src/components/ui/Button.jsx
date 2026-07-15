export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        group
        relative
        overflow-hidden
        rounded-full
        border
        border-cyan-400/40
        bg-cyan-500/10
        px-8
        py-4
        text-white
        backdrop-blur-md
        transition-all
        duration-300
        hover:scale-105
        hover:border-cyan-300
      "
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
    </button>
  );
}