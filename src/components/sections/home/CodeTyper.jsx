import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { CheckCircle2, LoaderCircle } from "lucide-react";

// Each line is a list of pieces that alternate between a keyword (or a quoted value) and plain code.
const snippet = (file, name, variable, fields, action) => ({
  file,
  lines: [
    ["import", ` { ${name} } `, "from", " 'Axsem Softwares'"],
    ["const", ` ${variable} = `, "new", ` ${name}({`],
    ...fields.map(([key, value]) => ["", `  ${key}: `, "", `'${value}',`]),
    ["", "})"],
    ["await", ` ${variable}.${action}()`],
  ],
});

const snippets = [
  snippet("axsem-project.jsx", "Solution", "project", [["vision", "ambitious"], ["quality", "premium"], ["delivery", "on-time"]], "launch"),
  snippet("axsem-mobile.jsx", "MobileApp", "app", [["platforms", "iOS & Android"], ["design", "user-friendly"], ["speed", "fast"]], "publish"),
  snippet("axsem-cloud.jsx", "Cloud", "infra", [["scale", "on-demand"], ["security", "built-in"], ["backups", "automatic"]], "deploy"),
];
const length = ({ lines }) => lines.reduce((sum, line) => sum + line.join("").length, 0);
const HOLD = 2600; // how long a finished snippet stays

/** A code window that types a snippet, rubs it out, types the next, and never stops. */
export default function CodeTyper() {
  const still = useReducedMotion();
  const { ref, inView } = useInView();
  const [{ at, count, erasing }, setTyping] = useState({ at: 0, count: 0, erasing: false });
  const current = snippets[at];
  const total = length(current);
  const shown = still ? total : count;
  const done = shown >= total;

  useEffect(() => {
    if (!inView || still) return undefined;
    const full = !erasing && count >= total;
    const timer = setTimeout(() => {
      setTyping((t) => {
        if (full) return { ...t, erasing: true };
        if (!t.erasing) return { ...t, count: t.count + 1 };
        if (t.count > 0) return { ...t, count: Math.max(0, t.count - 6) };
        return { at: (t.at + 1) % snippets.length, count: 0, erasing: false };
      });
    }, full ? HOLD : erasing ? 16 : 24);
    return () => clearTimeout(timer);
  }, [inView, still, count, erasing, total]);

  // Characters shown so far are shared out line by line; the cursor sits on the first unfinished one.
  const sizes = current.lines.map((line) => line.join("").length);
  const before = sizes.map((_, i) => sizes.slice(0, i).reduce((sum, size) => sum + size, 0));
  const typingAt = sizes.findIndex((size, i) => shown < before[i] + size);
  const cursorAt = still ? -1 : typingAt === -1 ? sizes.length - 1 : typingAt;

  return (
    <div ref={ref}>
      <div className="mb-4 flex items-center gap-2">
        <span className="size-3 rounded-full bg-[#ff5f57]" /><span className="size-3 rounded-full bg-[#febc2e]" /><span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-white/60">{current.file}</span>
      </div>
      <pre className="overflow-hidden font-mono text-[0.68rem] leading-7 sm:text-sm">
        {current.lines.map((parts, i) => {
          const starts = parts.map((_, j) => before[i] + parts.slice(0, j).join("").length);
          return (
            // A line keeps its height while empty, so the window never changes size.
            <code key={i} className="block h-7 whitespace-pre">
              {parts.map((part, j) => {
                const piece = part.slice(0, Math.max(0, shown - starts[j]));
                return <span key={j} className={j % 2 ? "text-white/85" : part.startsWith("'") ? "text-emerald-300" : "text-[#ff9a6e]"}>{piece}</span>;
              })}
              {i === cursorAt && <span aria-hidden className="ml-px inline-block h-[1.1em] w-[2px] animate-pulse bg-brand align-middle" />}
            </code>
          );
        })}
      </pre>
      <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-400/10 px-3 py-2 text-xs text-emerald-300">
        {done ? <><CheckCircle2 className="size-4" /> Build successful — 0 errors, 0 warnings</> : <><LoaderCircle className="size-4 animate-spin" /> Building…</>}
      </p>
    </div>
  );
}
