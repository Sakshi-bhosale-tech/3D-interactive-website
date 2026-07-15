import Astronaut from "../components/models/Astronaut";
import Earth from "../components/models/Earth";
import Moon from "../components/models/Moon";
import Rocket from "../components/models/Rocket";
import Satellite from "../components/models/Satellite";

import Nebula from "../components/three/Nebula";
import ShootingStars from "../components/three/ShootingStars";
import SpaceGlow from "../components/three/SpaceGlow";
import ScrollController from "../components/three/ScrollController";
import Portal from "../components/three/Portal";
import PortalParticles from "../components/three/PortalParticles";
import SceneLights from "../components/three/SceneLights";
import StarBackground from "../components/three/StarBackground";
import Effects from "../components/three/Effects";
// import CameraRig from "../components/three/CameraRig";

export default function SpaceScene() {
  return (
    <>
      <SceneLights />

      <color attach="background" args={["#020617"]} />

      <StarBackground />

      <Nebula />

      <ShootingStars />

      <SpaceGlow />

      {/* STORY START */}

      <group position={[0, 0, 0]}>
        <Portal />
        <PortalParticles />
        <Astronaut />
      </group>

      <group position={[0, 0, -15]}>
        <Earth />
      </group>

      <group position={[0, 2, -30]}>
        <Moon />
      </group>

      <group position={[0, -1, -45]}>
        <Rocket />
      </group>

      <group position={[0, 1, -60]}>
        <Satellite />
      </group>

      <Effects />

      <ScrollController />

      {/* <CameraRig /> */}
    </>
  );
}