import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function Satellite() {
  const satellite = useRef();
  const { scene } = useGLTF("/models/satellite.glb");

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame((state, delta) => {
    if (!satellite.current) return;

    const t = state.clock.elapsedTime;

    // Small local orbit
    satellite.current.position.x =
      Math.cos(t * 0.4) * 0.3;

    satellite.current.position.y =
      Math.sin(t * 0.7) * 0.08;

    satellite.current.position.z =
      Math.sin(t * 0.4) * 0.3;

    // Slow rotation
    satellite.current.rotation.y += delta * 0.4;
  });

  return (
    <group
      ref={satellite}
      scale={0.05}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/satellite.glb");