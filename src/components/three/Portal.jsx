import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Portal() {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (ring1.current) {
      const s = 1 + Math.sin(t * 2) * 0.03;

      ring1.current.scale.set(s, s, s);
      ring1.current.rotation.z += 0.003;
    }

    if (ring2.current) {
      const s = 0.96 + Math.cos(t * 2.3) * 0.025;

      ring2.current.scale.set(s, s, s);
      ring2.current.rotation.z -= 0.002;
    }

    if (ring3.current) {
      const s = 1.04 + Math.sin(t * 1.7) * 0.02;

      ring3.current.scale.set(s, s, s);
      ring3.current.rotation.z += 0.001;
    }
  });

  return (
    <group position={[0, 0, -0.8]}>

      {/* Outer Ring */}
      <mesh ref={ring1}>
        <torusGeometry args={[2.05, 0.07, 32, 250]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={1.2}
          metalness={1}
          roughness={0}
        />
      </mesh>

      {/* Middle Ring */}
      <mesh ref={ring2}>
        <torusGeometry args={[1.88, 0.03, 32, 250]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Inner Energy Ring */}
      <mesh ref={ring3}>
        <torusGeometry args={[1.72, 0.02, 32, 250]} />
        <meshStandardMaterial
          color="#66FCF1"
          emissive="#66FCF1"
          emissiveIntensity={1.6}
          transparent
          opacity={0.6}
        />
      </mesh>

    </group>
  );
}