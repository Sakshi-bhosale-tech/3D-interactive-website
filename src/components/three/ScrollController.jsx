import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollController() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0, 6);

    const sections = [
      {
        id: "#hero-section",
        position: { x: 0, y: 0, z: 6 },
        lookAt: { x: 0, y: 0, z: 0 },
      },
      {
        id: "#ai-section",
        position: { x: 0, y: 0, z: -12 },
        lookAt: { x: 0, y: 0, z: -15 },
      },
      {
        id: "#robotics-section",
        position: { x: 0, y: 2, z: -27 },
        lookAt: { x: 0, y: 2, z: -30 },
      },
      {
        id: "#events-section",
        position: { x: 0, y: -1, z: -42 },
        lookAt: { x: 0, y: -1, z: -45 },
      },
      {
        id: "#footer-section",
        position: { x: 0, y: 1, z: -57 },
        lookAt: { x: 0, y: 1, z: -60 },
      },
    ];

    const triggers = [];

    sections.forEach((section) => {
      const trigger = ScrollTrigger.create({
        trigger: section.id,
        start: "top center",
        end: "bottom center",

        onEnter: () => {
          gsap.to(camera.position, {
            ...section.position,
            duration: 2,
            ease: "power2.inOut",
          });

          gsap.to(camera, {
            duration: 2,
            onUpdate: () => {
              camera.lookAt(
                section.lookAt.x,
                section.lookAt.y,
                section.lookAt.z
              );
            },
          });
        },

        onEnterBack: () => {
          gsap.to(camera.position, {
            ...section.position,
            duration: 2,
            ease: "power2.inOut",
          });

          gsap.to(camera, {
            duration: 2,
            onUpdate: () => {
              camera.lookAt(
                section.lookAt.x,
                section.lookAt.y,
                section.lookAt.z
              );
            },
          });
        },
      });

      triggers.push(trigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [camera]);

  return null;
}