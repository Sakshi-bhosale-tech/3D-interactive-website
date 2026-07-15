import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import SpaceScene from "./SpaceScene";

export default function HeroScene() {
  return (
    <Canvas
      shadows
      camera={{
  position: [0, 0, 6],
  fov: 40,
}}
      gl={{
        antialias: true,
        alpha: true,
      }}
    >
      {/* Background */}
      <color attach="background" args={["#040816"]} />

      <Suspense fallback={null}>
        <SpaceScene />
      </Suspense>
    </Canvas>
  );
}