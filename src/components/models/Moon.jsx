import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function Moon() {
  const moon = useRef();
  const { scene } = useGLTF("/models/moon.glb");

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame((state, delta) => {
    if (!moon.current) return;

    const t = state.clock.elapsedTime;

    // Slow rotation
    moon.current.rotation.y += delta * 0.12;

    // Float only (don't change X or Z)
    moon.current.position.y =
      Math.sin(t * 0.8) * 0.12;
  });

  return (
    <group
      ref={moon}
      scale={0.008}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/moon.glb");