import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { company } from "../../data/site.js";
import Magnetic from "../ui/Magnetic.jsx";
import ChatWidget from "./ChatWidget.jsx";

const bubble = "float-bubble grid size-12 place-items-center rounded-full text-white shadow-xl transition hover:scale-110 sm:size-14";

export default function FloatingActions({ onTop }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 600));

  return (
    <>
      {/* WhatsApp and call sit on the left; the chat has the right-hand corner. */}
      <div className="fixed bottom-4 left-4 z-40 flex gap-3">
        <Magnetic><a href={company.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={`${bubble} bg-emerald-500`}><MessageCircle /></a></Magnetic>
        <Magnetic><a href={company.phoneHref} aria-label="Call us" className={`${bubble} bg-gradient-to-br from-brand to-[#ff7a45]`}><Phone /></a></Magnetic>
      </div>
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
        <AnimatePresence>
          {scrolled && (
            <motion.button type="button" onClick={onTop} aria-label="Back to top" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="grid size-11 cursor-pointer place-items-center rounded-full bg-ink/90 text-white shadow-lg">
              <ArrowUp className="size-5" />
            </motion.button>
          )}
        </AnimatePresence>
        <ChatWidget />
      </div>
    </>
  );
}
