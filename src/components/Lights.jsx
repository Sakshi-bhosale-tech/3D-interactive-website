export default function Lights() {
  return (
    <>
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <pointLight
        position={[-5, 5, 5]}
        intensity={20}
        color="#4F9DFF"
      />
    </>
  );
}