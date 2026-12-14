import { useEffect, useRef, useState } from "react";
import "./About.css";

// Lucide-style 24x24 stroke icons, no extra dependency needed.
// Each icon is a list of path "d" strings.
const ICONS = {
    // Platform
    payment: [
        "M2 7h20",
        "M2 11h20",
        "M5 16h2",
        "M11 16h4",
        "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    ],

    question: [
        "M9.09 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3",
        "M12 17h.01",
        "M12 22a10 10 0 1 0 0-20a10 10 0 0 0 0 20z",
    ],

    layers: [
        "m12 2 10 5-10 5L2 7z",
        "m2 12 10 5 10-5",
        "m2 17 10 5 10-5",
    ],

    shield: [
        "M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z",
        "m9 12 2 2 4-4",
    ],

    zap: [
        "M13 2 3 14h9l-1 8 10-12h-9z",
    ],

    code: [
        "m16 18 6-6-6-6",
        "m8 6-6 6 6 6",
        "m14 4-4 16",
    ],

    center: [
        "M3 3h8v8H3z",
        "M13 3h8v8h-8z",
        "M3 13h8v8H3z",
        "M13 13h8v8h-8z",
    ],

    search: [
        "M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0",
        "m21 21-4.3-4.3",
    ],

    users: [
        "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        "M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
        "M22 21v-2a4 4 0 0 0-3-3.87",
        "M16 3.13a4 4 0 0 1 0 7.75",
    ],

    chart: [
        "M3 3v18h18",
        "M18 17V9",
        "M13 17V5",
        "M8 17v-3",
    ],

    support: [
        "M12 3a9 9 0 0 0-9 9v3a3 3 0 0 0 3 3h1v-7H6a6 6 0 0 1 12 0h-1v7h1a3 3 0 0 0 3-3v-3a9 9 0 0 0-9-9z",
        "M17 18c-1 2-3 3-5 3h-2",
        "M10 21h2",
    ],

    // Designs
    color: [
        "M12 22a10 10 0 1 1 10-10c0 2-1 3-3 3h-2a2 2 0 0 0-2 2c0 1.5-1 5-3 5z",
        "M7.5 10h.01",
        "M11.5 6h.01",
        "M16.5 8h.01",
        "M17 12h.01",
    ],

    design: [
        "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
        "m16 3 5 5",
        "m12 12 9-9",
        "M8 16h.01",
        "M8 12h.01",
    ],

    help: [
        "M12 8v4l3 2",
        "M12 22a10 10 0 1 0 0-20a10 10 0 0 0 0 20z",
        "M8 2 5 5",
        "M16 2l3 3",
    ],
};

function Icon({ name }) {
    // allow a custom React element instead of a string key
    if (typeof name !== "string") return name;
    const paths = ICONS[name];
    if (!paths) return null;
    return (
        <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths.map((d) => (
                <path key={d} d={d} />
            ))}
        </svg>
    );
}

export default function AboutCards({ items = [], className = "" }) {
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
            { threshold: 0.12 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <ul
            ref={ref}
            className={`ac ${inView ? "ac--in" : ""} ${className}`.trim()}
        >
            {items.map((item, i) => (
                <li key={item.id ?? item.title} className="ac__card" style={{ "--i": i }}>
                    <span className="ac__badge">
                        <span className="ac__icon">
                            <Icon name={item.icon} />
                        </span>
                    </span>

                    <h3 className="ac__title">{item.title}</h3>
                    <p className="ac__text">{item.text}</p>

                    <span className="ac__node" aria-hidden="true" />
                </li>
            ))}
        </ul>
    );
}

/*
  Usage:

  <SectionTitle label="About us" title="Why teams build with us" subtitle="..." />
  <AboutCards />

  Or with your own data:

  <AboutCards items={[{ id: "x", icon: "shield", title: "...", text: "..." }]} />
*/