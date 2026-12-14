import { useEffect, useState } from "react";

/** Ease-out count-up from 0 to `to`, with optional start delay (ms). */
export default function useCountUp(to, dur = 1500, delay = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf;
    const timer = setTimeout(() => {
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, dur, delay]);

  return value;
}
