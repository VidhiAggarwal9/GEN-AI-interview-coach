import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function ParticlesBackground() {

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: {
          color: {
            value: "#0f2027"
          }
        },
        fpsLimit: 60,
        particles: {
          number: {
            value: 60
          },
          color: {
            value: "#ffffff"
          },
          links: {
            enable: true,
            color: "#ffffff",
            distance: 150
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
      style={{
        position: "fixed",
        zIndex: -1
      }}
    />
  );
}

export default ParticlesBackground;