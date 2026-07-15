import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function Earth() {
  const earth = useRef();
  const { scene } = useGLTF("/models/earth.glb");

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame((state, delta) => {
    if (!earth.current) return;

    // Rotate Earth
    earth.current.rotation.y += delta * 0.15;

    // Gentle floating only
    earth.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
  });

  return (
    <group
      ref={earth}
      scale={0.45}
    >
      {/* Earth */}
      <primitive object={scene} />

      {/* Atmosphere Glow */}
      <mesh>
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshBasicMaterial
          color="#4FC3F7"
          transparent
          opacity={0.18}
          side={2}
        />
      </mesh>
    </group>
  );
}

useGLTF.preload("/models/earth.glb");