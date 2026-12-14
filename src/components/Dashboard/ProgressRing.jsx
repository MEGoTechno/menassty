import { useI18n } from "../../i18n/LanguageProvider";

export default function ProgressRing({ value }) {
  const { pct } = useI18n();
  return (
    <div className="ring">
      <svg viewBox="0 0 80 80">
        <defs>
          <linearGradient id="g">
            <stop offset="0" style={{ stopColor: "var(--a)" }} />
            <stop offset="1" style={{ stopColor: "var(--b)" }} />
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r="32" fill="none" stroke="#242a55" strokeWidth="9" />
        <circle
          cx="40" cy="40" r="32" fill="none" stroke="url(#g)" strokeWidth="9"
          strokeLinecap="round" strokeDasharray="201"
          style={{ strokeDashoffset: 201 * (1 - value / 100), transition: "stroke-dashoffset 1.2s ease" }}
        />
      </svg>
      <b>{pct(value)}</b>
    </div>
  );
}
