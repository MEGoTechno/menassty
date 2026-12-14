import { useEffect, useRef } from "react";
import prefersReducedMotion from "../../hooks/useReducedMotion";
import "./NetworkBackground.css";

export default function NetworkBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const g = cv.getContext("2d");
    const rm = prefersReducedMotion();
    const s = getComputedStyle(document.documentElement);
    const c1 = s.getPropertyValue("--a").trim();
    const c2 = s.getPropertyValue("--b").trim();
    let W, H, P = [], mx = -999, my = -999, raf;

    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth;
      H = innerHeight;
      cv.width = W * d;
      cv.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(48, Math.floor((W * H) / 26000));
      P = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const draw = () => {
      g.clearRect(0, 0, W, H);
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        if (!rm) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        for (let j = i + 1; j < P.length; j++) {
          const q = P[j];
          const dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 19600) {
            g.globalAlpha = (1 - d / 19600) * 0.22;
            g.strokeStyle = c1;
            g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
          }
        }
        const mdx = p.x - mx, mdy = p.y - my, md = mdx * mdx + mdy * mdy;
        if (md < 28900) {
          g.globalAlpha = (1 - md / 28900) * 0.5;
          g.strokeStyle = c2;
          g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(mx, my); g.stroke();
        }
        g.globalAlpha = 0.55;
        g.fillStyle = c2;
        g.beginPath(); g.arc(p.x, p.y, 2, 0, 6.283); g.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) draw();
    };

    size();
    draw();
    addEventListener("resize", size);
    addEventListener("pointermove", onMove);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas id="net" ref={ref} />;
}
