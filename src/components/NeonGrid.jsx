export default function NeonGrid() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        height: "50%",
        background:
          "linear-gradient(rgba(59,130,246,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.15) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        transform: "perspective(500px) rotateX(60deg)",
        transformOrigin: "bottom",
        zIndex: 0,
        animation: "gridMove 10s linear infinite"
      }}
    />
  );
}