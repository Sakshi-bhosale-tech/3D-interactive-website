import { Float } from "@react-three/drei";

export default function FloatingRings() {
  return (
    <>
      <Float speed={1}>
        <mesh rotation={[1.57, 0, 0]}>
          <torusGeometry args={[2, 0.03, 16, 100]} />
          <meshStandardMaterial
            color="#00E5FF"
            emissive="#00E5FF"
            emissiveIntensity={2}
          />
        </mesh>
      </Float>

      <Float speed={1.5}>
        <mesh rotation={[0, 1.57, 0]}>
          <torusGeometry args={[2.4, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={2}
          />
        </mesh>
      </Float>
    </>
  );
}