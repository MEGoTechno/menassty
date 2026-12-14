import useCountUp from "../../hooks/useCountUp";
import { useI18n } from "../../i18n/LanguageProvider";
import ProgressRing from "./ProgressRing";
import "./Dashboard.css";

export default function Dashboard({ scrRef, bars, prog, done }) {
  const { t, fmt, pct } = useI18n();
  const students = useCountUp(1248, 1500, 400);
  const attendance = useCountUp(96, 1500, 400);
  const score = useCountUp(87, 1500, 400);

  return (
    <div className="scr" ref={scrRef}>
      <div className="side">
        <i className="on" /><i /><i /><i /><i />
      </div>
      <div className="main">
        <div className="top">
          <b>{t.dashboard}</b>
          <span className="live"><span className="dot" />{t.live}</span>
        </div>
        <div className="tiles">
          <div className="tile"><span>{t.tStudents}</span><b>{fmt(students)}</b></div>
          <div className="tile"><span>{t.tAttendance}</span><b>{pct(attendance)}</b></div>
          <div className="tile"><span>{t.tScore}</span><b>{fmt(score)}</b></div>
        </div>
        <div className="grid">
          <div className="panel">
            <span className="muted">{t.engagement}</span>
            <div className="bars">
              {bars.map((h, i) => <i key={i} style={{ transform: `scaleY(${h})` }} />)}
            </div>
          </div>
          <div className="panel">
            <span className="muted">{t.progress}</span>
            <ProgressRing value={prog} />
            <div className="lessons">
              {t.lessons.map((l, j) => (
                <div key={j} className={j < done ? "d" : ""}><u />{l}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
