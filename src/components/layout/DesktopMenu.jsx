import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import SiteLink from "./SiteLink.jsx";
import { menu } from "../../data/nav.js";
import { isActive } from "../../lib/menu.js";
import { cn } from "../../lib/cn.js";
import TapPill from "../ui/TapPill.jsx";

const itemClass = "relative isolate block rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition-all hover:pl-5 hover:text-brand";
const topClass = "relative isolate flex cursor-pointer items-center gap-1 whitespace-nowrap px-2 py-5 text-[13px] font-semibold transition-colors hover:text-brand 2xl:px-3 2xl:text-sm";

export default function DesktopMenu() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(null);
  const [hover, setHover] = useState(null);
  const [item, setItem] = useState(null);
  const close = () => {
    setOpen(null);
    setItem(null);
  };
  const barPill = (name) => hover === name && <TapPill id="nav-pill" className="absolute inset-x-0 inset-y-3.5 -z-10 rounded-full bg-brand/12" />;
  const link = (i) => (
    <SiteLink key={i.path} path={i.path} onClick={close} onMouseEnter={() => setItem(i.path)} onFocus={() => setItem(i.path)} className={itemClass}>
      {item === i.path && <TapPill id="drop-pill" className="absolute inset-0 -z-10 rounded-xl bg-brand/12" />}
      {i.name}
    </SiteLink>
  );

  return (
    <motion.ul layoutRoot className="hidden items-center xl:flex" onMouseLeave={() => setHover(null)} onKeyDown={(e) => e.key === "Escape" && close()}>
      {menu.map((entry, index) => {
        const active = isActive(entry, pathname);
        const underline = active && <span className="absolute inset-x-2 bottom-3 h-0.5 rounded bg-brand" />;
        if (entry.path) {
          return (
            <li key={entry.name} onMouseEnter={() => setHover(entry.name)}>
              <SiteLink path={entry.path} className={cn(topClass, active && "text-brand")}>{barPill(entry.name)}{entry.name}{underline}</SiteLink>
            </li>
          );
        }
        const shown = open === entry.name;
        return (
          <li key={entry.name} className="relative" onMouseEnter={() => { setOpen(entry.name); setHover(entry.name); }} onMouseLeave={close} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}>
            <button type="button" className={cn(topClass, (active || shown) && "text-brand")} aria-expanded={shown} onClick={() => setOpen(entry.name)}>
              {barPill(entry.name)}
              {entry.name}
              <ChevronDown className={cn("size-3.5 transition-transform", shown && "rotate-180")} />
              {underline}
            </button>
            <AnimatePresence>
              {shown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.18 }}
                  className={cn("card absolute top-full !rounded-2xl p-2", entry.groups ? "grid w-[28rem] grid-cols-2 gap-2" : "w-60", index > 5 ? "right-0" : "left-0")}
                >
                  {entry.items?.map(link)}
                  {entry.groups?.map((group) => (
                    <div key={group.title}>
                      <p className="px-4 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-brand">{group.title}</p>
                      {group.items.map(link)}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </motion.ul>
  );
}
