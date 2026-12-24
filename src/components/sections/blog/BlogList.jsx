import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RotateCw, Search } from "lucide-react";
import BlogCard from "./BlogCard.jsx";
import { categories, posts } from "../../../data/blogs.js";
import { cn } from "../../../lib/cn.js";
import TapPill from "../../ui/TapPill.jsx";

export default function BlogList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [round, setRound] = useState(0);
  const needle = query.trim().toLowerCase();
  const shown = posts.filter((p) => (category === categories[0] || p.category === category) && `${p.title} ${p.excerpt}`.toLowerCase().includes(needle));

  const refresh = () => {
    setQuery("");
    setCategory(categories[0]);
    setRound(round + 1);
  };

  return (
    <section>
      <div className="bl-controls">
        <label className="bl-search">
          <Search className="size-4" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles..." aria-label="Search articles" />
        </label>
        <div className="bl-cats" role="group" aria-label="Category">
          {categories.map((name) => (
            <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)} className={cn("bl-cat", name === category && "bl-cat-on")}>
              {name === category && <TapPill id="bl-cat" className="bl-cat-bg" />}
              <span className="relative">{name}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={refresh} className="bl-refresh">
          <motion.span className="block" animate={{ rotate: round * 360 }}><RotateCw className="size-4" aria-hidden /></motion.span>Refresh
        </button>
      </div>
      <p className="bl-count" aria-live="polite">{shown.length} articles found</p>
      <motion.ul layout className="bl-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((post, i) => (
            <motion.li key={`${round}-${post.title}`} layout initial={{ opacity: 0, y: 70, rotate: (i % 3 - 1) * 9, scale: 0.8 }} whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }} viewport={{ once: true, amount: 0.1 }} exit={{ opacity: 0, scale: 0.5, rotateY: 90 }} transition={{ type: "spring", stiffness: 90, damping: 13, delay: (i % 3) * 0.12 }}>
              <BlogCard post={post} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
