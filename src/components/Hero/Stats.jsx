import useCountUp from "../../hooks/useCountUp";
import { useI18n } from "../../i18n/LanguageProvider";

export default function Stats() {
  const { t, fmt, pct } = useI18n();
  const centers = useCountUp(120, 1800);
  const students = useCountUp(50, 1800);
  const uptime = useCountUp(100, 1800);

  return (
    <div className="stats">
      <div><b>+{fmt(centers)}</b><span>{t.nav.features}</span></div>
      <div><b>+{fmt(students)}</b><span>{t.nav.creative}</span></div>
      <div><b>{pct(uptime)}</b><span>{t.uptime}</span></div>
    </div>
  );
}
