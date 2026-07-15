import { Sphere } from "@react-three/drei";

export default function Nebula() {
  return (
    <>
      <Sphere args={[25, 64, 64]} position={[0, 0, -18]}>
        <meshBasicMaterial
          color="#091b35"
          transparent
          opacity={0.45}
          side={2}
        />
      </Sphere>

      <Sphere args={[18, 64, 64]} position={[8, 5, -20]}>
        <meshBasicMaterial
          color="#3b0764"
          transparent
          opacity={0.18}
          side={2}
        />
      </Sphere>

      <Sphere args={[15, 64, 64]} position={[-8, -3, -19]}>
        <meshBasicMaterial
          color="#0f766e"
          transparent
          opacity={0.16}
          side={2}
        />
      </Sphere>
    </>
  );
}