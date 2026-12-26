import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import SplitHeading from "../components/ui/SplitHeading.jsx";
import Words from "../components/ui/Words.jsx";
import BlogCard from "../components/sections/blog/BlogCard.jsx";
import { posts } from "../data/blogs.js";
import { FancyContext } from "../lib/fancy.js";
import "../components/sections/service/service.css";
import "../components/sections/product/product.css";
import "../components/sections/blog/blog.css";

const style = { card: "spin", text: "rise" };

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/blogs" replace />;

  const related = posts.filter((p) => Boolean(p.demo) === Boolean(post.demo) && p.slug !== slug).slice(0, 3);

  return (
    <FancyContext.Provider value={style}>
      <div className="sv-page pd-page" key={slug}>
        <section className="bl-head">
          <div className="bl-head-inner">
            <Link to="/blogs" className="bl-back"><ArrowLeft className="size-4" aria-hidden />All articles</Link>
            <p className="bl-meta bl-meta-light">{post.category} · {post.date} · {post.minutes} min read · {post.author}</p>
            <SplitHeading as="h1" text={post.title} className="bl-h1" />
            {post.demo && <p className="bl-note">Demo article: sample writing to show the layout.</p>}
          </div>
        </section>
        <div className="sv-body">
          <article className="bl-article">
            <motion.img src={post.image} alt="" initial={{ opacity: 0, scale: 0.85, rotateX: 30 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }} transition={{ duration: 0.8, delay: 0.2 }} style={{ transformPerspective: 1000 }} />
            <p className="bl-lead"><Words text={post.excerpt} /></p>
            {post.sections.map(([heading, text, list, after = []]) => (
              <section key={heading}>
                <SplitHeading text={heading} className="sv-h2" />
                {text.map((part) => <p key={part}><Words text={part} /></p>)}
                {list && <ol className="list-decimal space-y-1.5 pl-6 text-muted">{list.map((item) => <li key={item}>{item}</li>)}</ol>}
                {after.map((part) => <p key={part}><Words text={part} /></p>)}
              </section>
            ))}
            {!post.sections.length && <p className="text-center text-muted">The full article is not available yet.</p>}
          </article>
          <section>
            <SplitHeading text={post.demo ? "More demo articles" : "Related Articles"} className="sv-h2" />
            <ul className="bl-grid mt-6">{related.map((p) => <li key={p.slug}><BlogCard post={p} /></li>)}</ul>
          </section>
        </div>
      </div>
    </FancyContext.Provider>
  );
}
