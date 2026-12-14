import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../../i18n/LanguageProvider";
import "./Carousel.css";
import SelectedDetails from "./SelectedDetails";

const DEFAULT_SLIDES = [
  {
    tag: "Education",
    title: "Web Development",
    text: "High quality platforms + all Tools you wish in online",
    c1: "#0b7a75",
    c2: "#064852",
    image: 'https://scontent.faly1-2.fna.fbcdn.net/v/t39.30808-6/648150032_122102627313020014_4626960642957949821_n.jpg?stp=dst-jpg_tt6&cstp=mx1638x2048&ctp=s1638x2048&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEAv1dzsiKfDxthIuJEiyYwr8J8_wq1B2evwnz_CrUHZ1JOxGR9qywojCjbHoY-kOUvNr0VgPntRykGrz4HWO81&_nc_ohc=bj2yHexNoqsQ7kNvwEPO8YJ&_nc_oc=AdrbHi4pJ0OiPB3oPQ8clSoFxYOvlEBUVfr-ft7fQmco2jfbqnlfaXa1YeuQ4Sk-hBk&_nc_zt=23&_nc_ht=scontent.faly1-2.fna&_nc_gid=jiCUenVZu14WxlORKp-dyg&_nc_ss=7b3a8&oh=00_AQXex3E8Z8y-VDzQdJqlkSTyyLKqgFhzIb-LAKQkMwSj6g&oe=6B239BBF',
    imageMode: "full",
    details: {
      subtitle: "Education Platform",
      description: "A complete platform designed to improve the online learning experience.",
      features: [
        "Online learning management",
        "Student progress tracking",
        "Interactive learning tools",
      ],
      // link: "https://example.com",
    },
  },
  {
    tag: "SaaS",
    title: "Social inbox",
    text: "Pages, Messenger and WhatsApp in one shared inbox for every client.",
    image: 'https://scontent.faly1-2.fna.fbcdn.net/v/t39.30808-6/648228190_122102627427020014_6427172841325333832_n.jpg?stp=dst-jpg_tt6&cstp=mx1638x2048&ctp=s1638x2048&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeE7NpgDsoKelqLG3uGGKsEGF1xblnbdCAYXXFuWdt0IBs0dRpJjTZlXFu4G5iB8UmkDnLvxJ6llLBVESpy_xDUR&_nc_ohc=NE1LIKzpraAQ7kNvwGuMm74&_nc_oc=AdoN3A_kneGSgDceVlaSvEcJ3mJsFaKsPZrsWHvVqe9Gp35L4Y_xLxnanNfIBf9Nv3A&_nc_zt=23&_nc_ht=scontent.faly1-2.fna&_nc_gid=hd0hT74oVxZNeVoX8s9DeA&_nc_ss=7b3a8&oh=00_AQWzZqbJ6tE6tMgcwQGupO7gHU6Xv8qtU1CyntUBozpr7g&oe=6B23A6AC',
    imageMode: 'full',
    c1: "#3a3fcf",
    c2: "#202483",
  },

  {
    imageMode: "full",
    image: 'https://scontent.faly1-2.fna.fbcdn.net/v/t39.30808-6/648226571_122102627367020014_3608618121549265597_n.jpg?stp=dst-jpg_tt6&cstp=mx1638x2048&ctp=s1638x2048&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGRGvlL2THQRpHZLOjTpwkLcBqL39_3eMtwGovf3_d4y6IIpHDDDUPnj-lZjxEPWrwpmDfANbfguoz8rFuwqRx3&_nc_ohc=HxWBLqCF_DgQ7kNvwEem0R0&_nc_oc=AdpvwdP21uHwFzzJorEMmVPqTxwbGxWPsJpG5srie7mn8XfzRsKlrgqvVp6qTubHvcQ&_nc_zt=23&_nc_ht=scontent.faly1-2.fna&_nc_gid=c9Fm-rVTP8NAy5XB3ywqCQ&_nc_ss=7b3a8&oh=00_AQUDv5qWjUaqPJlvzGTHhpFvhrNQKiGwLfUwspAY_OUWNg&oe=6B23B98B',
    tag: "Community",
    title: "Student Q&A",
    text: "Ask, answer and earn trust points inside each community.",
    c1: "#b0245f",
    c2: "#69123f",
  }, {
    tag: "Language",
    title: "Learning portal",
    text: "Structured levels, exercises and live sessions for new learners.",
    c1: "#0b7a75", //"#2c5e9e"
    c2: "#064852", //"#15325d"
    image: 'https://scontent.faly1-2.fna.fbcdn.net/v/t39.30808-6/641242214_122095312341020014_793226572550603857_n.jpg?stp=dst-jpg_tt6&cstp=mx1200x630&ctp=s1200x630&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeH1nH9zOoTisuBDNYhRPxAikVvDm2BOt0qRW8ObYE63StlAoK6rNT43a-eEQwxCIpGrA86v---5sEnnV7KQurQE&_nc_ohc=kkZzSk_fkXQQ7kNvwHDUv5Q&_nc_oc=Adp_rE5-dIKmrnH981Ahh1sXVV8TckqTxr2VmIA3prvwt4UHrN_I6ppFNYRxYg8_GVA&_nc_zt=23&_nc_ht=scontent.faly1-2.fna&_nc_gid=d9xfUUHg8pzYc6EGezWM0A&_nc_ss=7b3a8&oh=00_AQV0JLUpY8rIVOXRuYzak5nSSQifqT-p7U7SnMfn0FaH3Q&oe=6B23994E'
  },
  {
    tag: "Management",
    title: "Center manager",
    text: "Attendance, groups, payments and parent updates in one place.",
    c1: "#2f7d3b",
    imageMode: "full",
    c2: "#17461f",
    image: 'https://scontent.faly1-2.fna.fbcdn.net/v/t39.30808-6/648114180_122102627481020014_4834579649124600283_n.jpg?stp=dst-jpg_tt6&cstp=mx1638x2048&ctp=s1638x2048&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGKN5cJ8yvD2t4g_EtAVDFTFlEMfZENcJgWUQx9kQ1wmCEoFtkVuENLQmq7TVzqA4rd4Nbt0X0LDKI8vHz1D0KQ&_nc_ohc=mShx8d3BP_oQ7kNvwEbT032&_nc_oc=AdquIEgNnVhe9YBhCj53XVlvR3a02jLchLIFzLCJ7TQuHXWdesYc8jjtWkNUTBdjgQI&_nc_zt=23&_nc_ht=scontent.faly1-2.fna&_nc_gid=J6XX7JUcFnJ6b9VQLdhj1g&_nc_ss=7b3a8&oh=00_AQV9l7uHOy0BkJhZwWw_mvEViMC4agS1WZtSvMWuA5bWJg&oe=6B239D8E'
  },

];

export default function Carousel({
  slides = DEFAULT_SLIDES,
  initial = 0,
  autoPlay = 0, // milliseconds; 0 turns it off
  onSelect, // called with (slide, index) when the centered card's button is pressed
}) {
  const { t } = useI18n();
  const displaySlides = slides.map((slide, i) => ({
    ...slide,
    ...(t.carousel.slides[i] || {}),
  }));
  const [selectedProject, setSelectedProject] = useState(null);
  const n = displaySlides.length;
  const [active, setActive] = useState(initial);
  const [paused, setPaused] = useState(false);
  const drag = useRef({ x: null, moved: false });

  const go = useCallback((i) => setActive(((i % n) + n) % n), [n]);
  const next = useCallback(() => setActive((a) => (a + 1) % n), [n]);
  const prev = useCallback(() => setActive((a) => (a - 1 + n) % n), [n]);

  useEffect(() => {
    if (!autoPlay || paused) return;
    const id = setInterval(next, autoPlay);
    return () => clearInterval(id);
  }, [autoPlay, paused, next]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e) => {
    const { x } = drag.current;
    if (x == null) return;
    const dx = e.clientX - x;
    if (Math.abs(dx) > 50) {
      drag.current.moved = true;
      dx < 0 ? next() : prev();
    }
    drag.current.x = null;
  };

  return (
    <section
      className="c3d"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.carousel.ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="c3d__stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={() => (drag.current.x = null)}
      >
        {displaySlides.map((s, i) => {
          let d = i - active;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const abs = Math.abs(d);
          const isActive = d === 0;
          const mode = s.image ? (s.imageMode === "full" ? "full" : "top") : "none";

          return (
            <article
              key={s.title + i}
              className={`c3d__card c3d__card--${mode}${isActive ? " is-active" : ""}${abs > 2 ? " is-hidden" : ""}`}
              style={{
                "--o": d,
                "--abs": Math.min(abs, 3),
                "--c1": s.c1,
                "--c2": s.c2,
                zIndex: 10 - abs,
              }}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              aria-hidden={abs > 2}
            >
              {s.image && (
                <div className="c3d__media">
                  <img
                    src={s.image}
                    alt={s.imageAlt || ""}
                    draggable={false}
                    loading="lazy"
                  />
                </div>
              )}

              {/* {s.image && <img className="carousel_image" src={s.image} />} */}
              <span className="c3d__tag">{s.tag}</span>
              {mode === "none" && (
                <>
                  <span className="c3d__ring c3d__ring--a" aria-hidden="true" />
                  <span className="c3d__ring c3d__ring--b" aria-hidden="true" />
                </>
              )}

              <div className="c3d__body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {isActive && s.details && (
                  <button
                    type="button"
                    className="c3d__cta"
                    onClick={() => setSelectedProject(s)}
                  >
                    {t.carousel.viewProject}
                  </button>
                )}
              </div>

              {!isActive && abs <= 2 && (
                <button
                  type="button"
                  className="c3d__hit"
                  aria-label={`Show ${s.title}`}
                  onClick={() => {
                    if (!drag.current.moved) go(i);
                    drag.current.moved = false;
                  }}
                />
              )}
            </article>
          );
        })}
      </div>

      <div className="c3d__controls">
        <button type="button" className="c3d__arrow" onClick={prev} aria-label={t.carousel.previous}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="c3d__dots">
          {displaySlides.map((s, i) => (
            <button
              key={i}
              type="button"
              className={`c3d__dot${i === active ? " is-active" : ""}`}
              aria-label={`${t.carousel.goTo} ${s.title}`}
              aria-current={i === active}
              onClick={() => go(i)}
            />
          ))}
        </div>

        <button type="button" className="c3d__arrow" onClick={next} aria-label={t.carousel.next}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      {selectedProject && (
        <SelectedDetails
          slide={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}