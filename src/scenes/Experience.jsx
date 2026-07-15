import { ScrollControls, Scroll } from "@react-three/drei";

import NeuralCore from "../components/three/NeuralCore";

import Portal from "../components/three/Portal";
import Robot from "../components/three/Astronaut";
import SceneLights from "../components/three/SceneLights";
import StarBackground from "../components/three/StarBackground";
import Effects from "../components/three/Effects";
import CameraRig from "../components/three/CameraRig";

export default function Experience() {
  return (
    <ScrollControls pages={5} damping={0.2}>
      <SceneLights />
      <StarBackground />
      <Portal />
      <Robot />
      <group position={[4, 0, 0]}>
  <NeuralCore />
</group>
      <Effects />
      <CameraRig />

      <Scroll></Scroll>
    </ScrollControls>
  );
}