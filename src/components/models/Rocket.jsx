import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function Rocket() {
  const rocket = useRef();
  const { scene } = useGLTF("/models/rocket.glb");

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame((state, delta) => {
    if (!rocket.current) return;

    const t = state.clock.elapsedTime;

    // Gentle floating
    rocket.current.position.y =
      Math.sin(t * 1.5) * 0.2;

    // Small idle tilt
    rocket.current.rotation.z =
      Math.sin(t * 0.8) * 0.05;

    // Very slow spin
    rocket.current.rotation.y += delta * 0.05;
  });

  return (
    <group
      ref={rocket}
      rotation={[0, -Math.PI / 2, 0]}
      scale={0.003}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/rocket.glb");