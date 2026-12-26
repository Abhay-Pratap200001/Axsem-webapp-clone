import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Send } from "lucide-react";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import { company } from "../../../data/site.js";
import { prefersReducedMotion } from "../../../lib/prefersReducedMotion.js";
import Magnetic from "../../ui/Magnetic.jsx";
import FollowText from "../../effects/FollowText.jsx";

const fields = [
  ["name", "Your Name", "Enter your full name", "text", true],
  ["email", "Email Address", "you@example.com", "email", true],
  ["phone", "Phone (Optional)", "+91 9876543210", "tel", false],
  ["subject", "Subject (Optional)", "What's this about?", "text", false],
];
const empty = { name: "", email: "", phone: "", subject: "", message: "" };

/**
 * The site has no server, so the message is handed to the visitor's own
 * email app or WhatsApp, filled in and ready for them to send.
 */
export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const body = () => [`Name: ${values.name}`, `Email: ${values.email}`, values.phone && `Phone: ${values.phone}`, "", values.message].filter((line) => line !== false && line !== undefined).join("\n");

  const send = (e) => {
    e.preventDefault();
    const whatsapp = e.nativeEvent.submitter?.value === "whatsapp";
    if (!prefersReducedMotion()) confetti({ particleCount: 90, spread: 70, origin: { y: 0.8 } });
    if (whatsapp) {
      window.open(`${company.whatsapp}?text=${encodeURIComponent([values.subject, body()].filter(Boolean).join("\n"))}`, "_blank", "noreferrer");
      toast.success("WhatsApp is opening. Press send there to deliver your message.");
    } else {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(values.subject || "Website enquiry")}&body=${encodeURIComponent(body())}`;
      toast.success("Your email app is opening. Press send there to deliver your message.");
    }
  };

  const enter = (i) => ({ initial: { opacity: 0, y: 30, rotateX: -60 }, whileInView: { opacity: 1, y: 0, rotateX: 0 }, viewport: { once: true }, transition: { type: "spring", delay: 0.2 + i * 0.1 }, style: { transformPerspective: 800 } });

  return (
    <motion.section className="ct-card fx-edge" initial={{ opacity: 0, x: 80, rotateY: -30 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ type: "spring", stiffness: 60, damping: 14 }} style={{ transformPerspective: 1200 }}>
      <FollowText as="h2" text="Send Us a Message" className="ct-title" />
      <form onSubmit={send} className="ct-form">
        {fields.map(([key, label, placeholder, type, required], i) => (
          <motion.label key={key} {...enter(i)}>
            <span>{label}</span>
            <input type={type} required={required} placeholder={placeholder} value={values[key]} onChange={set(key)} />
          </motion.label>
        ))}
        <motion.label {...enter(fields.length)}>
          <span>Your Message</span>
          <textarea rows={5} required placeholder="Tell us about your project or idea..." value={values.message} onChange={set("message")} />
        </motion.label>
        <Magnetic><button type="submit" className="ct-send fx-shine">Send Message<Send className="size-4" aria-hidden /></button></Magnetic>
        <Magnetic><button type="submit" value="whatsapp" className="ct-whatsapp"><MessageCircle className="size-4" aria-hidden />Send on WhatsApp</button></Magnetic>
      </form>
    </motion.section>
  );
}
