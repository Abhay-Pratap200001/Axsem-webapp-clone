import { lazy, Suspense, useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Toaster } from "sonner";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import FloatingActions from "./components/layout/FloatingActions.jsx";
import ScrollProgress from "./components/ui/ScrollProgress.jsx";
import PageBackdrop from "./components/effects/PageBackdrop.jsx";
import { useSmoothScroll } from "./hooks/useSmoothScroll.js";

const Home = lazy(() => import("./pages/Home.jsx"));
const Company = lazy(() => import("./pages/Company.jsx"));
const Journey = lazy(() => import("./pages/Journey.jsx"));
const Team = lazy(() => import("./pages/Team.jsx"));
const Service = lazy(() => import("./pages/Service.jsx"));
const Product = lazy(() => import("./pages/Product.jsx"));
const Portfolio = lazy(() => import("./pages/Portfolio.jsx"));
const OurClients = lazy(() => import("./pages/OurClients.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Blogs = lazy(() => import("./pages/Blogs.jsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.jsx"));

export default function App() {
  const location = useLocation();
  const scrollToTop = useSmoothScroll();
  const previous = useRef(location);

  // A link to the page you are already on keeps the path but creates a new location:
  // glide back to the top. Changing pages is handled after the exit animation below.
  useEffect(() => {
    const { key, pathname } = previous.current;
    if (key !== location.key && pathname === location.pathname) scrollToTop({ smooth: true });
    previous.current = location;
  }, [location, scrollToTop]);

  return (
    <>
      <PageBackdrop />
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
        <motion.main
          key={location.pathname}
          className="min-h-screen overflow-x-clip"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <Suspense fallback={<div className="min-h-screen bg-ink" />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about/company" element={<Company />} />
              <Route path="/about/journey" element={<Journey />} />
              {/* The live site spells this URL "journay"; keep old links working. */}
              <Route path="/about/journay" element={<Navigate to="/about/journey" replace />} />
              <Route path="/about/team" element={<Team />} />
              <Route path="/services/:slug" element={<Service />} />
              <Route path="/products/:slug" element={<Product />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/clients" element={<OurClients />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blogs/:slug" element={<BlogPost />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <FloatingActions onTop={() => scrollToTop({ smooth: true })} />
      <Toaster richColors position="bottom-center" />
    </>
  );
}
