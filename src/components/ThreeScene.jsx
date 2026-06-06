import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function Particles() {
  const colors = [
    "#00f5ff", // cyan
    "#ff00ff", // pink
    "#00ff88", // green
    "#ffffff", // white
    "#ffcc00"  // yellow
  ];

  // generate particles across full screen
  const particles = Array.from({ length: 40 }, () => ({
    position: [
      (Math.random() - 0.5) * 12,  // X spread
      (Math.random() - 0.5) * 12,  // Y spread
      -Math.random() * 5           // depth
    ],
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 0.15 + 0.05
  }));

  return (
    <>
      {particles.map((p, i) => (
        <Float key={i} speed={1 + Math.random()}>
          <mesh position={p.position}>
            <sphereGeometry args={[p.size, 16, 16]} />
            <meshStandardMaterial color={p.color} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function ThreeScene() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none"
      }}
    >
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={1} />
        <Particles />
      </Canvas>
    </div>
  );
}