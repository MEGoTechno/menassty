import { useEffect, useState } from "react";

const randBars = () =>
  Array.from({ length: 9 }, () => +(0.25 + Math.random() * 0.75).toFixed(2));

/** Fake "live" numbers that refresh every 2 seconds. Replace with real API data. */
export default function useLiveData() {
  const [online, setOnline] = useState(1248);
  const [bars, setBars] = useState(randBars);
  const [prog, setProg] = useState(62);
  const [done, setDone] = useState(1);
  const [lc, setLc] = useState(86);

  useEffect(() => {
    const id = setInterval(() => {
      setBars(randBars());
      setProg((p) => (p >= 96 ? 40 : p + Math.ceil(Math.random() * 9)));
      setDone((d) => (d + 1) % 4);
      setOnline(1248 + Math.round((Math.random() - 0.4) * 60));
      setLc(80 + Math.round(Math.random() * 20));
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return { online, bars, prog, done, lc };
}
