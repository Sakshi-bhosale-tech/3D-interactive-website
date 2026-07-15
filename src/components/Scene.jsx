import { Float } from "@react-three/drei";

export default function Scene() {
  return (
    <Float
      speed={2}
      rotationIntensity={2}
      floatIntensity={2}
    >
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />

        <meshStandardMaterial
          color="#4F9DFF"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}