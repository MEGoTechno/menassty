import { useEffect, useState } from "react";
import { useI18n } from "../../i18n/LanguageProvider";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

// Data-driven: add or reorder links here. `key` maps to t.nav[key];
// `fallback` is used until you add that key to your translations.
const LINKS = [
  { key: "features", fallback: "Features", href: "/features", side: "start" },
  { key: "portfolio", fallback: "Portfolio", href: "/portfolio", side: "start" },
  { key: "value", fallback: "Value", href: "/value", side: "end" },
  { key: "services", fallback: "Services", href: "/services", side: "end" },
];

export default function Navbar({ }) {
  const { t, toggleLang } = useI18n();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate()

  // close the mobile menu on Escape or when the viewport grows to desktop
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 761px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const onNavigate = (path, e) => {
    e.preventDefault()
    navigate(path)
    setOpen(false)
  }

  const label = (l) => t.nav?.[l.key] ?? l.fallback;
  const renderLinks = (side) =>
    LINKS.filter((l) => l.side === side).map((l) => (
      <li key={l.key}>
        <a className="tbtn" href={l.href} onClick={(e) => onNavigate(l.href, e)}>
          {label(l)}
        </a>
      </li>
    ));

  return (
    <header className={`nv ${open ? "nv--open" : ""}`}>
      <nav className="nv__bar" aria-label="Main">
        <a className="nv__logo" href="/" onClick={(e) => {
          onNavigate("/", e)
        }}>
          <img src="/menassty-logo.png" alt={t.brand} />
        </a>

        <button
          type="button"
          className="nv__burger"
          aria-expanded={open}
          aria-controls="nv-menu"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="nv__menu" id="nv-menu">
          <ul className="nv__side nv__side--start">{renderLinks("start")}</ul>
          <ul className="nv__side nv__side--end">
            {renderLinks("end")}
            <li className="nv__tools">
              <button className="tbtn tbtn--icon" type="button" onClick={() => location.href = ("https://wa.me/201001902943")}>
                {t.nav?.contact ?? "Contact Us"}
              </button>
              <button className="tbtn tbtn--icon" type="button" onClick={toggleLang}>
                {t.nav?.lang ?? "EN / ع"}
              </button>
            </li>
          </ul>
        </div>

        <span className="nv__node nv__node--s" aria-hidden="true" />
        <span className="nv__node nv__node--e" aria-hidden="true" />
      </nav>
    </header>
  );
}