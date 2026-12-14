import useTilt from "../../hooks/useTilt";
import Dashboard from "../Dashboard/Dashboard";
import FloatingChips from "../FloatingChips/FloatingChips";
import "./Laptop.css";

export default function Laptop({ bars, prog, done, lc }) {
  const { stageRef, rigRef, scrRef, onPointerMove, onPointerLeave } = useTilt();

  return (
    <section className="stage" ref={stageRef} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="rig" ref={rigRef}>
        <div className="lid">
          <Dashboard scrRef={scrRef} bars={bars} prog={prog} done={done} />
        </div>
        <div className="base" />
        <FloatingChips lc={lc} />
      </div>
    </section>
  );
}
