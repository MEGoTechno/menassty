import { useI18n } from "../../i18n/LanguageProvider";
import "./FloatingChips.css";

export default function FloatingChips({ lc }) {
  const { t, fmt } = useI18n();
  return (
    <>
      <div className="chip c1">
        <div className="ic" style={{ background: "#e5e5ff" }}>🎓</div>
        <div><b>{t.hero.chipContent}</b><span>{t.chip1s}</span></div>
      </div>
      <div className="chip c2">
        <div className="ic" style={{ background: "#d9f7ef" }}>✅</div>
        <div><b>{t.hero.chipSecured}</b><span>{t.chip2s}</span></div>
      </div>
      <div className="chip c3">
        <div className="ic" style={{ background: "#ffe9db" }}>🔴</div>
        <div><b>{t.hero.chipGrowth}</b><span>{t.joined.replace("{n}", fmt(lc))}</span></div>
      </div>
    </>
  );
}
