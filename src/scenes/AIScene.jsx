import { Canvas } from "@react-three/fiber";

import NeuralCore from "../components/three/NeuralCore";
import SceneLights from "../components/three/SceneLights";

export default function AIScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <SceneLights />
      <NeuralCore />
    </Canvas>
  );
}