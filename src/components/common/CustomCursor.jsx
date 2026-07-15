import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed z-[100] pointer-events-none"
      style={{
        left: position.x - 10,
        top: position.y - 10,
      }}
    >
      <div className="w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_30px_#00E5FF]" />
    </div>
  );
}