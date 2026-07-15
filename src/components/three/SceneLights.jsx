export default function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.9} />

      <directionalLight
        position={[6,5,5]}
        intensity={1.6}
      />

      <pointLight
        position={[0,1,3]}
        intensity={5}
        color="#00E5FF"
      />

      <pointLight
        position={[4,2,-2]}
        intensity={2}
        color="#8B5CF6"
      />
    </>
  );
}