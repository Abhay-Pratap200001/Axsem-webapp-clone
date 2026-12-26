// lucide-react no longer ships brand marks, so these are small local paths.
const paths = {
  Facebook: "M14 8h3V4h-3c-2.800 0-4.500 1.800-4.500 4.600V11H7v4h2.500v7h4v-7h3l.6-4h-3.6V8.900c0-.6.300-.9.500-.9z",
  Instagram: "M7.500 3h9A4.500 4.500 0 0 1 21 7.500v9a4.500 4.500 0 0 1-4.500 4.500h-9A4.500 4.500 0 0 1 3 16.500v-9A4.500 4.500 0 0 1 7.500 3zm0 2A2.500 2.500 0 0 0 5 7.500v9A2.500 2.500 0 0 0 7.500 19h9a2.500 2.500 0 0 0 2.500-2.500v-9A2.500 2.500 0 0 0 16.500 5zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.700-3.800a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200z",
  LinkedIn: "M4 9h3.800v12H4zM5.900 3a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400zM10.200 9h3.600v1.700c.6-1 1.900-2 3.800-2 3.200 0 4.400 2 4.400 5.300v7h-3.800v-6.500c0-1.600-.3-2.800-1.900-2.800-1.800 0-2.300 1.300-2.300 3v6.300h-3.800z",
  X: "M3 3h5l4.500 6.200L18 3h2.500l-6.800 7.700L21 21h-5l-4.900-6.700L5.200 21H2.700l7.2-8.200z",
  YouTube: "M12 5c5 0 8 .3 8.800.8.900.6 1.200 2.500 1.200 6.200s-.3 5.600-1.200 6.200c-.8.5-3.800.8-8.800.8s-8-.3-8.800-.8C2.300 17.600 2 15.700 2 12s.3-5.600 1.200-6.200C4 5.3 7 5 12 5zm-2 3.500v7l6-3.500z",
  WhatsApp: "M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.300A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.100 14.900l-.4-.2-2.700.7.7-2.600-.3-.4A8 8 0 0 1 12 4zM8.500 7.500c-.7.6-1 1.600-.6 2.800 1 2.600 3.100 4.700 5.800 5.700 1.200.4 2.300.1 2.900-.7l.2-1.100-2.300-1.100-1 1.200c-1.700-.7-3-2-3.800-3.500l.9-1.100-1-2.300z",
  Mail: "M3 5h18v14H3zm2 3v9h14V8l-7 5z",
};

export default function SocialIcon({ name, href, label = name, className = "" }) {
  const external = href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};
  const Tag = href ? "a" : "span";
  return (
    <Tag href={href || undefined} aria-label={label} title={label} className={`grid size-10 place-items-center rounded-full border border-current/20 transition hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-white ${className}`} {...external}>
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" fillRule="evenodd" aria-hidden><path d={paths[name]} /></svg>
    </Tag>
  );
}
