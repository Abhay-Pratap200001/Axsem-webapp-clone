import { motion } from "motion/react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import SplitHeading from "../../ui/SplitHeading.jsx";
import Words from "../../ui/Words.jsx";
import { company } from "../../../data/site.js";

const rows = [
  [Phone, company.phone, company.phoneHref],
  [Mail, company.email, `mailto:${company.email}`],
  [MapPin, company.address, company.mapUrl],
  [Clock, "Mon – Sat · 9:00 AM – 7:00 PM"],
];

export default function ContactInfo() {
  return (
    <motion.section className="ct-card fx-edge" initial={{ opacity: 0, x: -80, rotateY: 30 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ type: "spring", stiffness: 60, damping: 14 }} style={{ transformPerspective: 1200 }}>
      <SplitHeading text="Contact Information" className="ct-title" />
      <p className="ct-lead"><Words text="We’d love to hear from you. Whether it’s a business inquiry, project discussion, or general question — our inbox is always open." /></p>
      <ul className="ct-rows">
        {rows.map(([Icon, label, href], i) => {
          const Tag = href ? "a" : "p";
          const outside = href?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};
          return (
            <motion.li key={label} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.3 + i * 0.12 }}>
              <Tag href={href} {...outside} className="ct-row">
                <span className="ct-icon" style={{ animationDelay: `${i * 0.6}s` }}><Icon className="size-[18px]" aria-hidden /></span>
                {label}
              </Tag>
            </motion.li>
          );
        })}
      </ul>
      <iframe src={company.mapEmbed} title="Location Map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="ct-map" />
      <p className="ct-note"><strong>Note:</strong> For careers, please visit our Careers page or email us directly with the role mentioned.</p>
    </motion.section>
  );
}
