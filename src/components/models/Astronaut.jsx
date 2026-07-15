import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function Astronaut() {
  const group = useRef();
  const { scene } = useGLTF("/models/astronaut.glb");

  useFrame((state, delta) => {
    if (!group.current) return;

    const t = state.clock.elapsedTime;

    // Smooth floating
    group.current.position.y =
  -0.28 + Math.sin(t * 1.2) * 0.10;

    // Mouse follow
    const targetY = state.mouse.x * 0.25;
    const targetX = -state.mouse.y * 0.08;

    group.current.rotation.y +=
      (targetY - group.current.rotation.y) * 4 * delta;

    group.current.rotation.x +=
      (targetX - group.current.rotation.x) * 4 * delta;

    // Gentle idle roll
    group.current.rotation.z =
      Math.sin(t * 0.7) * 0.02;
  });

  return (
    <group ref={group}>
      <primitive
        object={scene}
        scale={0.65}
        position={[0, -0.9, 0]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
  scene.traverse((child) => {
  if (child.isMesh) {
    child.castShadow = true;
    child.receiveShadow = true;
  }
});
}

useGLTF.preload("/models/astronaut.glb");

