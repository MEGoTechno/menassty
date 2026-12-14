import { useEffect, useRef } from "react";
import { useI18n } from "../../i18n/LanguageProvider";
import "./Timeline.css";

export default function Timeline({ items }) {
  const { t } = useI18n();
  const timelineItems = items ?? t.timeline.items;
  const listRef = useRef(null);

  // 1) Reveal each item once it scrolls into view
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const nodes = list.querySelectorAll(".tl-item");

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-active"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-active");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0.15 }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [timelineItems]);

  // 2) Fill the center line while scrolling (and stop it at a centered last item)
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();

      // If the last item is "center", the line ends at its dot
      let end = 0;
      const last = list.lastElementChild;
      if (last && last.classList.contains("tl-item--center")) {
        const dot = last.querySelector(".tl-item__dot");
        if (dot) {
          const d = dot.getBoundingClientRect();
          end = Math.max(0, rect.bottom - (d.top + d.height / 2));
        }
      }
      list.style.setProperty("--rail-end", `${end}px`);

      const railHeight = Math.max(1, rect.height - end);
      const trigger = window.innerHeight * 0.6;
      const progress = Math.min(1, Math.max(0, (trigger - rect.top) / railHeight));
      list.style.setProperty("--progress", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let ro;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(onScroll);
      ro.observe(list);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (ro) ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [timelineItems]);

  // 3) Soft light that follows the pointer inside a card
  const handlePointerMove = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="tl" aria-label={t.timeline.ariaLabel}>
      <ol className="tl__list" ref={listRef}>
        <span className="tl__rail" aria-hidden="true">
          <span className="tl__rail-fill" />
        </span>

        {timelineItems.map((item, i) => {
          const side = item.side ?? (i % 2 === 0 ? "right" : "left");
          return (
            <li key={`${item.title}-${i}`} className={`tl-item tl-item--${side}`}>
              <span className="tl-item__date" aria-hidden="true">
                {item.date}
              </span>

              <span className="tl-item__dot" aria-hidden="true" />

              <article className="tl-card" onPointerMove={handlePointerMove}>
                <span className="tl-card__date">{item.date}</span>
                {item.tag && <span className="tl-card__tag">{item.tag}</span>}
                <h3 className="tl-card__title">{item.title}</h3>
                <p className="tl-card__text">{item.description}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}