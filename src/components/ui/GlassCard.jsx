export default function GlassCard({
  children,
}) {
  return (
    <div
      className="
      backdrop-blur-xl
      bg-white/5
      border
      border-white/10
      rounded-3xl
      p-8
      shadow-2xl
      "
    >
      {children}
    </div>
  );
}