import { Sparkles } from "@react-three/drei";

export default function PortalParticles() {
  return (
    <Sparkles
      count={250}
      scale={[6, 6, 2]}
      size={3}
      speed={0.3}
      opacity={0.8}
      color="#66FCF1"
    />
  );
}