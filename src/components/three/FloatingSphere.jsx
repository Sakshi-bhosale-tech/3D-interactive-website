import { Float } from "@react-three/drei";

export default function FloatingSphere() {
  return (
    <Float
      speed={1.8}
      rotationIntensity={0.8}
      floatIntensity={1.5}
    >
      <mesh position={[3.8, 1.8, -5]}>
        <icosahedronGeometry args={[0.28, 2]} />

        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={3}
          metalness={1}
          roughness={0}
        />
      </mesh>
    </Float>
  );
}