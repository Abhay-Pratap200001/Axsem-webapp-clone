import confetti from "canvas-confetti";
import { toast } from "sonner";
import { company } from "../../../data/site.js";
import { prefersReducedMotion } from "../../../lib/prefersReducedMotion.js";

/**
 * The site has no server, so a filled-in form is handed to the visitor's own
 * email app or WhatsApp, ready for them to send.
 */
export function handOff({ subject, rows, to = company.email, whatsapp }) {
  const body = rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n");
  if (!prefersReducedMotion()) confetti({ particleCount: 90, spread: 70, origin: { y: 0.8 } });
  if (whatsapp) {
    window.open(`${company.whatsapp}?text=${encodeURIComponent(`${subject}\n${body}`)}`, "_blank", "noreferrer");
    toast.success("WhatsApp is opening. Press send there to deliver it.");
  } else {
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Your email app is opening. Press send there to deliver it.");
  }
}
