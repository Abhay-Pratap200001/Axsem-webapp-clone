import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import TopBar from "./TopBar.jsx";
import DesktopMenu from "./DesktopMenu.jsx";
import MobileMenu from "./MobileMenu.jsx";
import ThemeToggle from "../ui/ThemeToggle.jsx";
import { SITE } from "../../data/nav.js";
import Magnetic from "../ui/Magnetic.jsx";

const partner = `${SITE}/partner/register`;
const partnerClass = "whitespace-nowrap rounded-full border border-brand px-4 py-2 text-[13px] font-semibold text-brand transition hover:bg-brand hover:text-white";

export default function Navbar() {
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState(null);
  const { pathname } = useLocation();
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <TopBar />
      <nav aria-label="Main" className="border-b border-ink/8 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/" aria-label="Axsem Softwares, home" className="shrink-0 self-start pt-1.5">
            <img src="/brand/logo-192.png" alt="Axsem Softwares Pvt. Ltd. logo" width="72" height="72" className="size-[4.5rem] rounded-full border border-brand/30 bg-white shadow-lg" />
          </Link>
          <DesktopMenu />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Magnetic className="hidden sm:block"><a href={partner} className={`${partnerClass} inline-block`}>Partner With Us</a></Magnetic>
            <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full bg-ink text-white xl:hidden" onClick={() => setOpenOn(open ? null : pathname)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" data-lenis-prevent initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="card mx-3 mt-2 max-h-[75dvh] overflow-y-auto p-3 pt-5 xl:hidden">
            <MobileMenu onNavigate={() => setOpenOn(null)} />
            <a href={partner} className={`${partnerClass} mt-3 block py-3 text-center sm:hidden`}>Partner With Us</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
