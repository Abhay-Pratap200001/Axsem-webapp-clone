import { useInView } from "react-intersection-observer";
import Flip from "../../ui/Flip.jsx";
import Value from "../../ui/CountValue.jsx";
import Words from "../../ui/Words.jsx";

export default function StatStrip({ stats }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  return (
    <section ref={ref} className="sv-stats" aria-label="Key numbers">
      {stats.map(({ value, label }, i) => (
        <Flip key={label} index={i} columns={4}>
          <div className="sv-stat fx-edge">
            <p className="sv-stat-val"><Value value={value} run={inView} /></p>
            <p className="sv-stat-lbl"><Words text={label} letters /></p>
          </div>
        </Flip>
      ))}
    </section>
  );
}
