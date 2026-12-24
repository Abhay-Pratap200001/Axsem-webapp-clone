import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/cn.js";

const variants = {
  primary: "bg-gradient-to-r from-brand to-ember text-white shadow-lg shadow-brand/30 hover:shadow-xl hover:shadow-brand/40",
  ghost: "glass text-white hover:bg-white/20",
  outline: "border border-ink/15 text-ink hover:border-brand hover:text-brand",
};

/** Renders a router Link (`to`), an anchor (`href`) or a button. */
export default function Button({ to, href, variant = "primary", className, children, ...props }) {
  const Tag = to ? Link : href ? "a" : "button";
  const external = href?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};
  return (
    <Tag
      to={to}
      href={href}
      type={Tag === "button" ? "button" : undefined}
      className={cn("group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5", variants[variant], className)}
      {...external}
      {...props}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Tag>
  );
}
