import { Stars } from "@react-three/drei";

export default function StarBackground() {
  return (
    <Stars
      radius={250}
      depth={120}
      count={12000}
      factor={5}
      saturation={0}
      fade
      speed={0.8}
    />
  );
}