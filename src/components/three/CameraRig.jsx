import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const target = new THREE.Vector3();

export default function CameraRig() {
  const { camera, mouse } = useThree();

  useFrame(() => {
    // Small mouse parallax
    camera.position.x += (mouse.x * 0.25 - camera.position.x * 0.02) * 0.02;
    camera.position.y += (mouse.y * 0.15 - camera.position.y * 0.02) * 0.02;

    // Look forward instead of back to origin
    target.set(
      camera.position.x,
      camera.position.y,
      camera.position.z - 15
    );

    camera.lookAt(target);
  });

  return null;
}