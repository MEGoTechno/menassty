import { useEffect, useRef, useState } from "react";
import "./SectionTitle.css";

const CORNERS = ["tl", "tr", "br", "bl"]; // clockwise, drives the pulse order

export default function SectionTitle({
  label,
  title,
  subtitle,
  as: Tag = "h2",
  className = "", isLight = false, noDots = false
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`st ${inView ? "st--in" : ""} ${noDots && 'st--no-dots'} ${isLight ? "light-st" : ""} ${className}`.trim()}>
      {label && (
        <span className="st__label">
          <i className="st__label-dot" aria-hidden="true" />
          {label}
        </span>
      )}

      <Tag style={{ color: isLight && "#fff" }} className="st__title">{title}</Tag>
      {subtitle && <p style={{ color: isLight && "#fff" }} className="st__sub">{subtitle}</p>}

      {CORNERS.map((pos, i) => (
        <span
          key={pos}
          className={`st__node st__node--${pos}`}
          style={{ "--i": i }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/*
  Usage:

  <SectionTitle
    label="Our work"
    title="Platforms we’ve built and shipped"
    subtitle="From the first idea to a live product used every day."
  />
*/