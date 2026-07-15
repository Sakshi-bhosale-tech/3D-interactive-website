import { Sparkles } from "@react-three/drei";

export default function Galaxy() {
  return (
    <Sparkles
      count={300}
      scale={[30, 20, 20]}
      size={4}
      speed={0.2}
      color="#66FCF1"
    />
  );
}