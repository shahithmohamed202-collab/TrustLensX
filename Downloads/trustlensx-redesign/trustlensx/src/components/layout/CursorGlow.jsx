import { useEffect } from "react";

export default function CursorGlow() {
  useEffect(() => {
    const glow = document.createElement("div");

    glow.style.position = "fixed";
    glow.style.width = "300px";
    glow.style.height = "300px";
    glow.style.borderRadius = "50%";
    glow.style.pointerEvents = "none";
    glow.style.background =
      "radial-gradient(circle, rgba(0,245,255,.15), transparent 70%)";

    glow.style.zIndex = "1";

    document.body.appendChild(glow);

    const move = (e) => {
      glow.style.left = e.clientX - 150 + "px";
      glow.style.top = e.clientY - 150 + "px";
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
      glow.remove();
    };
  }, []);

  return null;
}