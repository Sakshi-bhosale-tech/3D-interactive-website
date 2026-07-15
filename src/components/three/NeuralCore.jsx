import { Float } from "@react-three/drei";

export default function NeuralCore() {
  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh>
        <icosahedronGeometry args={[1.2, 2]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={2}
          metalness={1}
          roughness={0}
          wireframe
        />
      </mesh>
    </Float>
  );
}