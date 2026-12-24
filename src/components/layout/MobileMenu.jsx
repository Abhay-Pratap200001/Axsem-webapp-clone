import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { ChevronDown } from "lucide-react";
import SiteLink from "./SiteLink.jsx";
import { isActive } from "../../lib/menu.js";
import { menu } from "../../data/nav.js";
import { cn } from "../../lib/cn.js";

export default function MobileMenu({ onNavigate }) {
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(() => menu.find((m) => !m.path && isActive(m, pathname))?.name);
  const [listRef] = useAutoAnimate();
  const row = "flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-semibold";

  return (
    <ul ref={listRef}>
      {menu.map((entry) => (
        <li key={entry.name}>
          {entry.path ? (
            <SiteLink path={entry.path} onClick={onNavigate} className={cn(row, isActive(entry, pathname) && "bg-mist text-brand")}>{entry.name}</SiteLink>
          ) : (
            <>
              <button type="button" className={cn(row, "cursor-pointer", expanded === entry.name && "text-brand")} aria-expanded={expanded === entry.name} onClick={() => setExpanded(expanded === entry.name ? null : entry.name)}>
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
