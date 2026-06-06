import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticlesBackground() {

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1
      }}
      options={{
        background: {
          color: "#020617"
        },
        fpsLimit: 60,
        particles: {
          number: {
            value: 80
          },
          color: {
            value: "#3b82f6"
          },
          links: {
            enable: true,
            distance: 150,
            color: "#3b82f6",
            opacity: 0.4
          },
          move: {
            enable: true,
            speed: 1
          },
          size: {
            value: 3
          },
          opacity: {
            value: 0.5
          }
        }
      }}
    />
  );
}