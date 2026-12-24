import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { Check, Monitor, ScanFace, Smartphone } from "lucide-react";
import Value from "../../ui/CountValue.jsx";

/** The live site's dashboard mock-ups (NGO, offline and attendance), brought to life. */
export default function DashMock({ title, kpis, bars, devices, face }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <div ref={ref} className="pd-window pd-mock">
      <div className="pd-bar"><i /><i /><i /><span>{title}</span></div>
      <div className="pd-mock-body">
        {devices && (
          <div className="pd-devices">
            {devices.map(([name, state, kind], i) => {
              const Icon = name.includes("Mobile") ? Smartphone : Monitor;
              return (
                <motion.div key={name} className="pd-device" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                  <Icon className="size-6" />
                  <span>{name}</span>
                  <em className={`pd-state pd-state-${kind}`}>{state}</em>
                </motion.div>
              );
            })}
            <span aria-hidden className="pd-link"><i /><i /><i /></span>
          </div>
        )}
        {face && (
          <div className="pd-face">
            <span className="pd-face-ring" />
            <span className="pd-face-ring" />
            <span className="pd-face-core"><ScanFace className="size-11" /><span aria-hidden className="pd-scan" /></span>
            <motion.p className="pd-matched" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1, type: "spring" }}><Check className="size-3.5" />{face}</motion.p>
          </div>
        )}
        <div className="pd-kpis">
          {kpis.map(([value, label], i) => (
            <motion.div key={label} className={i ? "pd-kpi" : "pd-kpi pd-kpi-hot"} initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring" }}>
              <p><Value value={value} run={inView} /></p>
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
        {bars?.map(([label, percent], i) => (
          <div key={label} className="pd-meter">
            <span>{label}</span>
            <div><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: inView ? percent / 100 : 0 }} transition={{ delay: 0.3 + i * 0.15, duration: 1.2, ease: "easeOut" }} /></div>
            <b>{percent}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}
