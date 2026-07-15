export default function SpaceGlow() {
  return (
    <mesh position={[0, 0, -5]}>
      <planeGeometry args={[20, 20]} />
      <meshBasicMaterial
        color="#102040"
        transparent
        opacity={0.25}
      />
    </mesh>
  );
}