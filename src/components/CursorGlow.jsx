import { useEffect } from "react";

export default function CursorGlow() {

  useEffect(() => {

    const glow = document.createElement("div");

    glow.style.position = "fixed";
    glow.style.width = "250px";
    glow.style.height = "250px";
    glow.style.borderRadius = "50%";
    glow.style.pointerEvents = "none";
    glow.style.background =
      "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 60%)";
    glow.style.transform = "translate(-50%, -50%)";
    glow.style.zIndex = "5";

    document.body.appendChild(glow);

    const moveGlow = (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", moveGlow);

    return () => {
      window.removeEventListener("mousemove", moveGlow);
      document.body.removeChild(glow);
    };

  }, []);

  return null;
}