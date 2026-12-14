import { useEffect, useRef } from "react";
import prefersReducedMotion from "./useReducedMotion";

/** Pointer-driven 3D tilt with idle floating animation and a screen glare. */
export default function useTilt() {
  const stageRef = useRef(null);
  const rigRef = useRef(null);
  const scrRef = useRef(null);
  const target = useRef({ x: -16, y: 8 });
  const hover = useRef(false);

  useEffect(() => {
    const rm = prefersReducedMotion();
    let cx = -16, cy = 8, raf, visible = true;

    const frame = (t) => {
      const tg = target.current;
      if (!hover.current && !rm) {
        const dir = document.documentElement.dir === "rtl" ? -1 : 1;
        tg.x = dir * (-14 + Math.sin(t / 1800) * 10);
        tg.y = 8 + Math.cos(t / 2300) * 4;
      }
      cx += (tg.x - cx) * 0.08;
      cy += (tg.y - cy) * 0.08;
      rigRef.current.style.setProperty("--ry", cx.toFixed(2) + "deg");
      rigRef.current.style.setProperty("--rx", cy.toFixed(2) + "deg");
      scrRef.current.style.setProperty("--gx", ((cx + 30) * 5 - 100).toFixed(0) + "%");
      if (visible) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !visible) raf = requestAnimationFrame(frame);
      visible = en.isIntersecting;
    });
    io.observe(stageRef.current);

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const onPointerMove = (e) => {
    const r = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.8;
    const py = (e.clientY - r.top) / r.height - 0.8;
    target.current = { x: px * 34, y: 6 - py * 22 };
    hover.current = true;
  };
  const onPointerLeave = () => {
    hover.current = false;
  };

  return { stageRef, rigRef, scrRef, onPointerMove, onPointerLeave };
}
