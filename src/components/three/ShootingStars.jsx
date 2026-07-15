import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function ShootingStars() {
  const stars = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    stars.current.forEach((star, i) => {
      if (!star) return;

      star.position.x -= 0.08 + i * 0.003;
      star.position.y -= 0.04 + i * 0.002;

      if (star.position.x < -12) {
        star.position.x = 12 + Math.random() * 6;
        star.position.y = Math.random() * 8 - 2;
      }
    });
  });

  return (
    <>
      {[...Array(12)].map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (stars.current[i] = el)}
          position={[
            Math.random() * 18 - 9,
            Math.random() * 8 - 2,
            -10 - Math.random() * 10,
          ]}
        >
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </>
  );
}