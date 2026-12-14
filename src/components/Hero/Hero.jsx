import { useNavigate } from "react-router-dom";
import { useI18n } from "../../i18n/LanguageProvider";
import Stats from "./Stats";

export default function Hero({ online }) {
  const { t, fmt } = useI18n();
  const navigate = useNavigate()
  return (
    <section className="copy">
      <span className="pill">
        <span className="dot" />
        <span>{fmt(online)}</span> {t.pill}
      </span>
      <h1>{t.h1a}<em>{t.h1b}</em>{t.h1c}</h1>
      <p>{t.desc}</p>
      <div className="cta">
        <button className="btn p" type="button" onClick={() => navigate('/features')}>{t.hero.strengths}</button>
        <button className="btn s" type="button" onClick={() => location.href = ("https://wa.me/201001902943")}>{t.hero.contact} ▸</button>
      </div>
      {/* <Stats /> */}
    </section>
  );
}
