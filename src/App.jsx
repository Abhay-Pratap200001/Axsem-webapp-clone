import { lazyPage } from "./lib/lazyPage.jsx";
import { Suspense, useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Toaster } from "sonner";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import FloatingActions from "./components/layout/FloatingActions.jsx";
import ScrollProgress from "./components/ui/ScrollProgress.jsx";
import PageBackdrop from "./components/effects/PageBackdrop.jsx";
import LineTransition from "./components/effects/LineTransition.jsx";
import { useSmoothScroll } from "./hooks/useSmoothScroll.js";
import { usePauseOffscreen } from "./hooks/usePauseOffscreen.js";
import { useSoftText } from "./hooks/useSoftText.js";

const Home = lazyPage(() => import("./pages/Home.jsx"));
const Company = lazyPage(() => import("./pages/Company.jsx"));
const Journey = lazyPage(() => import("./pages/Journey.jsx"));
const Team = lazyPage(() => import("./pages/Team.jsx"));
const Service = lazyPage(() => import("./pages/Service.jsx"));
const Product = lazyPage(() => import("./pages/Product.jsx"));
const Portfolio = lazyPage(() => import("./pages/Portfolio.jsx"));
const OurClients = lazyPage(() => import("./pages/OurClients.jsx"));
const Contact = lazyPage(() => import("./pages/Contact.jsx"));
const Package = lazyPage(() => import("./pages/Package.jsx"));
const Blogs = lazyPage(() => import("./pages/Blogs.jsx"));
const BlogPost = lazyPage(() => import("./pages/BlogPost.jsx"));

const Info = lazyPage(() => import("./pages/Info.jsx"));
const Marketing = lazyPage(() => import("./pages/Marketing.jsx"));
const ProductStrategy = lazyPage(() => import("./pages/ProductStrategy.jsx"));
const PartnerRegister = lazyPage(() => import("./pages/PartnerRegister.jsx"));
const PartnerLogin = lazyPage(() => import("./pages/PartnerLogin.jsx"));
const ClientRegister = lazyPage(() => import("./pages/ClientRegister.jsx"));
const VerifyEmployee = lazyPage(() => import("./pages/VerifyEmployee.jsx"));
const SupportTicket = lazyPage(() => import("./pages/SupportTicket.jsx"));

const INFO = ["/about/careers", "/testimonials", "/privacy", "/terms", "/sitemap", "/faq", "/knowledge-base", "/packages", "/packages/graphic-print"];

const PAGE_AT = [
  [new RegExp(`^(${INFO.join("|")})/?$`), Info],
  [/^\/about\/company/, Company],
  [/^\/about\/journ/, Journey],
  [/^\/about\/team/, Team],
  [/^\/services\//, Service],
  [/^\/products\//, Product],
  [/^\/packages\//, Package],
  [/^\/portfolio\/clients/, OurClients],
  [/^\/portfolio/, Portfolio],
  [/^\/contact/, Contact],
  [/^\/blogs\/./, BlogPost],
  [/^\/blogs/, Blogs],
  [/^\/marketing$/, Marketing],
  [/^\/product$/, ProductStrategy],
  [/^\/partner\/register$/, PartnerRegister],
  [/^\/partner\/login$/, PartnerLogin],
  [/^\/client\/register$/, ClientRegister],
  [/^\/verify\/employee$/, VerifyEmployee],
  [/^\/support\/ticket$/, SupportTicket],
];

// Fetches the page whose link was just clicked, while the line is still drawing.
const loadPage = (pathname) => PAGE_AT.find(([pattern]) => pattern.test(pathname))?.[1].load();

// Behind the line transition nobody can see the old page fade, so it leaves at once.
const covered = () => Boolean(document.querySelector("[data-transition]"));
const PAGE = {
  enter: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0 },
  leave: () => ({ opacity: 0, y: -12, ...(covered() && { transition: { duration: 0 } }) }),
};

export default function App() {
  const location = useLocation();
  usePauseOffscreen();
  const scrollToTop = useSmoothScroll();
  useSoftText();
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
          variants={PAGE}
          initial="enter"
          animate="shown"
          exit="leave"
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
              <Route path="/packages/*" element={<Package />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/clients" element={<OurClients />} />
              <Route path="/contact" element={<Contact />} />
              {INFO.map((path) => <Route key={path} path={path} element={<Info />} />)}
              <Route path="/marketing" element={<Marketing />} />
              <Route path="/product" element={<ProductStrategy />} />
              <Route path="/partner/register" element={<PartnerRegister />} />
              <Route path="/partner/login" element={<PartnerLogin />} />
              <Route path="/client/register" element={<ClientRegister />} />
              <Route path="/verify/employee" element={<VerifyEmployee />} />
              <Route path="/support/ticket" element={<SupportTicket />} />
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
      <LineTransition loadPage={loadPage} />
    </>
  );
}
