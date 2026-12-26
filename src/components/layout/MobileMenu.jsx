import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { ChevronDown } from "lucide-react";
import SiteLink from "./SiteLink.jsx";
import { isActive } from "../../lib/menu.js";
import { menu } from "../../data/nav.js";
import { cn } from "../../lib/cn.js";
import TapPill from "../ui/TapPill.jsx";

export default function MobileMenu({ onNavigate }) {
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(() => menu.find((m) => !m.path && isActive(m, pathname))?.name);
  const [listRef] = useAutoAnimate();
  const row = "relative isolate flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-semibold";

  // The pill sits on the open group, or else on the page you are on.
  const chosen = expanded ?? menu.find((m) => isActive(m, pathname))?.name;
  const pill = (name) => chosen === name && <TapPill id="mobile-pill" className="absolute inset-0 -z-10 rounded-2xl bg-brand/12" />;

  return (
    <ul ref={listRef}>
      {menu.map((entry) => (
        <li key={entry.name}>
          {entry.path ? (
            <SiteLink path={entry.path} onClick={onNavigate} className={cn(row, chosen === entry.name && "text-brand")}>{pill(entry.name)}{entry.name}</SiteLink>
          ) : (
            <>
              <button type="button" className={cn(row, "cursor-pointer", expanded === entry.name && "text-brand")} aria-expanded={expanded === entry.name} onClick={() => setExpanded(expanded === entry.name ? null : entry.name)}>
                {pill(entry.name)}
                {entry.name}
                <ChevronDown className={cn("size-4 transition-transform", expanded === entry.name && "rotate-180")} />
              </button>
              {expanded === entry.name && (
                <div className="ml-4 border-l-2 border-brand/30 pl-2">
                  {(entry.items ?? entry.groups.flatMap((g) => g.items)).map((i) => (
                    <SiteLink key={i.path} path={i.path} onClick={onNavigate} className="block rounded-xl px-4 py-2.5 text-sm text-muted hover:text-brand">{i.name}</SiteLink>
                  ))}
                </div>
              )}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
