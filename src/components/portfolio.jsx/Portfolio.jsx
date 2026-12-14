import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../../i18n/LanguageProvider";
import "./Portfolio.css";

/* Project data: each item carries its own `tag`, `url` and `image`.
   `image` is a 16:9 thumbnail (1280x720 works best), `hue` colors the
   fallback art when there is no image, and `url` is optional. */
const platformDescription = "⦿- Comprehensive Question Bank for students \n ⦿- Integrated Online Payments (Fawry, Automatic Vodafone cash or any mobile wallet ...etc) \n ⦿- Student progress Tracking ...."

const ITEMS = [
    {
        name: "Center Ads",
        kind: "2027 Launch Campaign | Introducing Our Team of 40 Top Teachers.",
        initial: "A",
        hue: 200,
        image: "", // e.g. "/thumbs/albadr.jpg"
        // url: "www.mrelbeltagy.com", // add the link when the site is public
        tag: { label: "Graphic Design", bg: "#b8f3c9", color: "#0b3220" },
        description:
            "Successfully delivered a large-scale teacher announcement campaign, featuring 40 educators within a 10-day execution period (August 4–16, 2026), ahead of the 2027 academic year.",
    },
    {
        name: "walidelshafy.com",
        kind: "A High-Quality Chemistry Education Platform",
        initial: "W",
        hue: 165,
        image: "/walidelshafy.png",
        url: "https://walidelshafy.com",
        tag: { label: "Web development", bg: "#34d683", color: "#062014" },
        description: platformDescription
    },
    {
        name: "Herr Elemy",
        kind: "A Specialized German Language Learning Platform",
        initial: "H",
        hue: 140,
        image: "/herrelemy.png",
        url: "https://herrelemy.com", // add the Herr Elemy link here
        tag: { label: "Web development", bg: "#7be0a8", color: "#062014" },
        description: platformDescription,
    },
    {
        name: "mrelbeltagy.com",
        kind: "Geology & Biology — A unique platform for unique teacher",
        initial: "M",
        hue: 155,
        image: "/mrelbeltagy.png",
        url: "https://mrelbeltagy.com",
        tag: { label: "SaaS", bg: "#0b2a1c", color: "#9ff0c4", border: "#34d683" },
        description: platformDescription,
    },
    {
        name: "Teachers Campaign",
        kind: "High quality specified Designs for Our special teachers",
        initial: "T",
        hue: 300,
        image: "",
        url: "",
        tag: { label: "Graphic designs", bg: "#e9f6ec", color: "#0f6b3f" },
        description: `
    Every teacher has a unique vision, teaching style, and personal identity.
    Each one builds a distinctive approach and engaging to students with respect of
    teaching profession deserves, far beyond superficial trends or
    unnecessary distractions.
`,
    },
];

const RAD = Math.PI / 180;
const wrap180 = (a) => ((((a % 360) + 360) % 360) + 180) % 360 - 180;

export default function Portfolio({
    items = ITEMS,
    autoplay = true,
    interval = 4500,
}) {
    const { t } = useI18n();
    const sourceItems = items?.length ? items : ITEMS;

    const displayItems = sourceItems.map((item, i) => {
        const localized = t.portfolio?.items?.[i] || {};

        return {
            ...item,
            ...localized,
            description: localized.descriptionKey
                ? t.portfolio[localized.descriptionKey] || item.description
                : localized.description || item.description,
        };
    });
    const n = displayItems.length;
    const step = 360 / n;

    const ringRef = useRef(null);
    const cardRefs = useRef([]);
    const state = useRef({
        rot: 0,
        target: 0,
        radius: 0,
        last: null,
        down: null,
        moved: false,
        paused: false,
        active: -1,
    });
    const [active, setActive] = useState(0);

    const go = useCallback(
        (i) => {
            const s = state.current;
            s.target += wrap180(-i * step - s.target);
        },
        [step]
    );

    const nav = useCallback(
        (dir) => {
            const s = state.current;
            s.target = Math.round(s.target / step) * step + dir * step;
        },
        [step]
    );

    useEffect(() => {
        const s = state.current;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let raf;

        const layout = () => {
            const w = cardRefs.current[0]?.offsetWidth || 260;
            s.radius = Math.round((w / 2 + 36) / Math.tan(Math.PI / n));
            cardRefs.current.forEach((c, i) => {
                if (c) c.style.transform = `rotateY(${i * step}deg) translateZ(${s.radius}px)`;
            });
            s.last = null;
        };

        const render = () => {
            s.rot = reduce ? s.target : s.rot + (s.target - s.rot) * 0.1;
            if (Math.abs(s.target - s.rot) < 0.02) s.rot = s.target;
            if (s.rot !== s.last) {
                s.last = s.rot;
                ringRef.current.style.transform = `translateZ(${-s.radius}px) rotateY(${s.rot}deg)`;
                cardRefs.current.forEach((c, i) => {
                    if (!c) return;
                    const f = Math.cos(wrap180(i * step + s.rot) * RAD);
                    c.style.opacity = (0.28 + 0.72 * Math.pow((f + 1) / 2, 1.4)).toFixed(3);
                    c.style.zIndex = Math.round(f * 100) + 100;
                });
                const idx = ((Math.round(-s.rot / step) % n) + n) % n;
                if (idx !== s.active) {
                    s.active = idx;
                    setActive(idx);
                }
            }
            raf = requestAnimationFrame(render);
        };

        const onMove = (e) => {
            if (!s.down) return;
            const dx = e.clientX - s.down.x;
            if (Math.abs(dx) > 6) s.moved = true;
            if (s.moved) {
                s.target = s.down.r + dx * 0.35;
                s.rot = s.target;
            }
        };
        const onUp = () => {
            if (!s.down) return;
            s.down = null;
            ringRef.current?.parentElement.classList.remove("pc-drag");
            s.target = Math.round(s.target / step) * step;
            setTimeout(() => (s.moved = false), 0);
        };

        layout();
        render();
        window.addEventListener("resize", layout);
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);

        const timer =
            autoplay && !reduce
                ? setInterval(() => {
                    if (!s.paused && !s.down && !document.hidden) nav(-1);
                }, interval)
                : null;

        return () => {
            cancelAnimationFrame(raf);
            clearInterval(timer);
            window.removeEventListener("resize", layout);
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
        };
    }, [n, step, autoplay, interval, nav]);

    const onPointerDown = (e) => {
        const s = state.current;
        s.down = { x: e.clientX, r: s.target };
        s.moved = false;
        e.currentTarget.classList.add("pc-drag");
    };

    const onKeyDown = (e) => {
        if (e.key === "ArrowRight") {
            nav(-1);
            e.preventDefault();
        } else if (e.key === "ArrowLeft") {
            nav(1);
            e.preventDefault();
        }
    };

    const setPaused = (v) => () => (state.current.paused = v);
    const current = displayItems[active];

    return (
        <section
            className="pc"
            onMouseEnter={setPaused(true)}
            onMouseLeave={setPaused(false)}
            onFocus={setPaused(true)}
            onBlur={setPaused(false)}
        >
            <header className="pc-head">
                <h1>{t.portfolio.title}</h1>
                <p>{t.portfolio.description}</p>
            </header>

            <div
                className="pc-stage"
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label={t.portfolio.ariaLabel}
                onPointerDown={onPointerDown}
                onKeyDown={onKeyDown}
            >
                <div className="pc-ring" ref={ringRef}>
                    {displayItems.map((it, i) => {
                        const tag = it.tag;
                        return (
                            <button
                                key={i}
                                ref={(el) => (cardRefs.current[i] = el)}
                                className={`pc-card${i === active ? " pc-on" : ""}`}
                                style={{ "--hue": it.hue }}
                                tabIndex={i === active ? 0 : -1}
                                onClick={() => !state.current.moved && go(i)}
                            >
                                <span className="pc-art">
                                    {tag && (
                                        <span
                                            className="pc-tag"
                                            style={{
                                                "--tag-bg": tag.bg,
                                                "--tag-fg": tag.color,
                                                "--tag-bd": tag.border || tag.bg,
                                            }}
                                        >
                                            {tag.label}
                                        </span>
                                    )}
                                    {it.image ? (
                                        <img
                                            className="pc-img"
                                            src={it.image}
                                            alt={it.name}
                                            loading="lazy"
                                            draggable={false}
                                        />
                                    ) : (
                                        <b>{it.initial}</b>
                                    )}
                                </span>
                                <span className="pc-name">{it.name}</span>
                                <span className="pc-kind">{it.kind}</span>
                                <div className="content">

                                </div>

                                {it.url && (
                                    <a
                                        className="pc-link"
                                        href={it.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {t.portfolio.visit} ↗
                                    </a>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="pc-info" aria-live="polite">
                <h2>{current.name}</h2>
                <p>{current.description}</p>
                {current.url && (
                    <a
                        className="pc-link"
                        href={current.url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {t.portfolio.visit} ↗
                    </a>
                )}
            </div>

            <div className="pc-ctl">
                <button className="pc-arrow" aria-label="Previous project" onClick={() => nav(1)}>
                    &#8592;
                </button>
                <div className="pc-dots">
                    {displayItems.map((it, i) => (
                        <button
                            key={it.name}
                            className="pc-dot"
                            aria-label={`${t.portfolio.show} ${it.name}`}
                            aria-current={i === active}
                            onClick={() => go(i)}
                        />
                    ))}
                </div>
                <button className="pc-arrow" aria-label={t.portfolio.next} onClick={() => nav(-1)}>
                    &#8594;
                </button>
            </div>
        </section>
    );
}