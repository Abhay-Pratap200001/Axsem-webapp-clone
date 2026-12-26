import { Cloud, Code2, Database, Headphones, KeyRound, LayoutDashboard, Palette, ShieldCheck, Smartphone, Target, Timer, MapPin, Lightbulb, Gem, HeartHandshake, Users, Bot } from "lucide-react";
import workspace from "../assets/images/workspace.svg";
import mobile from "../assets/images/mobile.svg";
import cloud from "../assets/images/cloud.svg";
import design from "../assets/images/design.svg";
import analytics from "../assets/images/analytics.svg";
import code from "../assets/images/code.svg";
import teamCollab from "../assets/images/team-collab.svg";
import growth from "../assets/images/growth.svg";
import travel from "../assets/images/travel.svg";
import founding from "../assets/images/founding.svg";
import designFlick from "../assets/images/project-design-flick.svg";
import omaxe from "../assets/images/project-omaxe.svg";
import bharat from "../assets/images/project-bharat.svg";
import avatar from "../assets/images/project-avatar.svg";

export const story = [
  "Axsem Softwares was born from a simple belief — that small and mid-sized businesses deserve the same quality of software as Fortune 500 companies. We started in 2020 with a team of three, a handful of ideas, and an unwavering commitment to excellence.",
  "Today, we're a full-stack digital agency delivering web applications, mobile solutions, ERP systems, and cloud infrastructure to clients across industries. Our work doesn't end at deployment — we build lasting partnerships and evolve your product as your business grows.",
];
export const highlights = ["Full-cycle product development", "Dedicated post-launch support", "Agile & transparent process", "Domain-driven architecture"];

export const values = [
  { icon: Lightbulb, title: "Innovation First", text: "We push boundaries with cutting-edge tech." },
  { icon: Gem, title: "Uncompromising Quality", text: "Every line of code is crafted with precision." },
  { icon: HeartHandshake, title: "Client-Centric", text: "Your success is our success." },
  { icon: Users, title: "Collaborative Spirit", text: "Transparent communication, agile execution." },
];

export const services = [
  { icon: Code2, label: "Web Development", title: "Custom Web Applications", text: "Scalable, high-performance web apps built with React, Next.js, and Node.js.", tags: ["React / Next.js", "REST & GraphQL APIs", "SEO-optimized", "Performance-first"], metric: "80+ Web Projects", image: workspace, path: "/services/web-development" },
  { icon: Smartphone, label: "Mobile Development", title: "iOS & Android Apps", text: "Cross-platform mobile apps with Flutter and React Native.", tags: ["Flutter & React Native", "Offline-first apps", "Push notifications", "App Store deployment"], metric: "40+ Apps Launched", image: mobile, path: "/services/mobile-apps" },
  { icon: Cloud, label: "Cloud & DevOps", title: "Cloud Infrastructure", text: "AWS, GCP, and Azure deployment with CI/CD pipelines.", tags: ["AWS / GCP / Azure", "Docker & Kubernetes", "CI/CD pipelines", "24/7 monitoring"], metric: "99.9% Uptime SLA", image: cloud, path: "/services/it-maintenance" },
  { icon: Palette, label: "UI/UX Design", title: "Product Design & UX", text: "Research-driven design that converts.", tags: ["User research", "Figma prototyping", "Design systems", "Usability testing"], metric: "100% Client Approval", image: design, path: "/services/ui-ux" },
  { icon: LayoutDashboard, label: "ERP & CRM", title: "ERP & Business Systems", text: "Custom ERP, CRM, and inventory systems.", tags: ["Inventory management", "Billing & invoicing", "HR & payroll", "Custom dashboards"], metric: "30+ ERP Deployments", image: analytics, path: "/services/software-development" },
  { icon: ShieldCheck, label: "Security", title: "Security & Maintenance", text: "Security audits, performance optimization, and support.", tags: ["Security audits", "Performance tuning", "Regular updates", "Dedicated support"], metric: "5+ Years Support", image: code, path: "/services/it-maintenance" },
];

export const techGroups = [
  { icon: Code2, name: "Frontend", items: ["React", "Next.js"] },
  { icon: Database, name: "Backend & Data", items: ["Node.js", "Python", "MongoDB", "PostgreSQL"] },
  { icon: Smartphone, name: "Mobile", items: ["Flutter", "React Native"] },
  { icon: Cloud, name: "Cloud", items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes"] },
  { icon: Bot, name: "APIs", items: ["REST", "GraphQL", "API integrations"] },
];

export const process = ["Discovery", "Design", "Development", "Testing", "Launch", "Support"];

const product = (title, category, badge, tagline, text, path) => ({ title, category, badge, tagline, text, path });
export const products = [
  product("CRM Software", "Business", "50+ Businesses", "Manage Customers. Grow Your Business.", "Manage leads, customers, follow-ups, sales pipelines, and client relationships from one powerful CRM platform.", "/products/crm"),
  product("LMS System", "Education", "50+ Institutes", "Smart Learning Made Easy.", "Create, manage, and deliver online courses with student tracking, assessments, certificates, and learning analytics.", "/products/lms"),
  product("Ecommerce Platform", "Business", "100+ Stores", "Sell Online Without Limits.", "Launch and manage your online store with products, inventory, orders, payments, and customer management.", "/products/ecommerce"),
  product("Real Estate Platform", "Business", "50+ Agencies", "Smart Property Management.", "Manage property listings, leads, agents, clients, site visits, and property sales from one platform.", "/products/real-estate"),
  product("HR & Payroll System", "Business", "50+ Companies", "Simplify HR Operations.", "Manage employees, attendance, payroll, leave, recruitment, and performance with automated HR tools.", "/products/hr-payroll"),
  product("School Management System", "Education", "50+ Schools", "Complete School Administration.", "Manage students, teachers, fees, attendance, exams, transport, and communication efficiently.", "/products/school-management"),
  product("Tour Booking Platform", "Business", "50+ Travel Agencies", "Manage Tours Effortlessly.", "Handle tour packages, bookings, payments, itineraries, customers, and travel operations seamlessly.", "/products/tour-booking"),
  product("AI Solutions", "Business", "AI Powered", "Intelligent Automation for Growth.", "AI-powered solutions for automation, customer support, analytics, lead generation, and business optimization.", "/products/ai-solutions"),
  product("NGO Management System", "Business", "50+ NGOs", "Manage Impact Efficiently.", "Manage donors, beneficiaries, projects, donations, volunteers, campaigns, and reports in one place.", "/products/ngo-management"),
  product("Offline & Online Tuition Software", "Education", "50+ Coaching Centers", "Smart Coaching Management.", "Manage classes, students, attendance, fees, online sessions, and study materials effortlessly.", "/products/offline"),
  product("Attendance System", "Business", "100+ Organizations", "Accurate Attendance Tracking.", "Track attendance, work hours, leaves, shifts, and reports with real-time monitoring and analytics.", "/products/attendance"),
];

export const projects = [
  { title: "Design Flick Studio", tagline: "Creative Digital Solutions That Drive Business Growth", tags: ["Digital Marketing", "SEO", "Social Media Marketing", "Google Ads"], metric: "24/7 Online Service Accessibility", image: designFlick, path: "/portfolio/project/design-flick-studio" },
  { title: "Omaxe Group", tagline: "Turning Dreams into Reality", tags: ["Real Estate", "Property Development", "Residential", "Commercial"], metric: "31 Cities with Property Presence", image: omaxe, path: "/portfolio/project/omaxe-group" },
  { title: "Bharat Bhagya Vidhata", tagline: "Empowering Communities. Building a Better Tomorrow.", tags: ["NGO", "Social Welfare", "Community Development", "Charity"], metric: "24/7 Online Information Accessibility · 1 Centralized Social Welfare Platform", image: bharat, path: "/portfolio/project/bharat-bhagya-vidhata" },
  { title: "Avatar Sewa Sansthan", tagline: "Serving Society. Empowering Lives.", tags: ["NGO", "Social Services", "Charity", "Community Development"], metric: "24/7 Online Information Accessibility · 1 Centralized NGO Information Platform", image: avatar, path: "/portfolio/project/avatar-sewa-sansthan" },
];

export const reasons = [
  { icon: Timer, title: "6+ Years of Proven Experience", sub: "Real-world execution", text: "80+ products delivered across industries. We help you avoid costly mistakes and build scalable software.", metric: "80+ Projects" },
  { icon: Target, title: "On-Time Delivery", sub: "Predictable timelines", text: "Agile sprints with weekly demos ensure transparency and on-time project delivery.", metric: "99% On-Time" },
  { icon: Headphones, title: "Post-Launch Support", sub: "We stay with you", text: "Dedicated support team for enhancements, bug fixes, and scaling after launch.", metric: "24/7 Support" },
  { icon: KeyRound, title: "100% Code Ownership", sub: "No vendor lock-in", text: "You own the full source code, database, and documentation. Your product, your control.", metric: "Full Ownership" },
  { icon: LayoutDashboard, title: "Results-Driven Approach", sub: "Focused on ROI", text: "We measure success by business growth, efficiency, and measurable outcomes.", metric: "3x Avg ROI" },
  { icon: MapPin, title: "Indian Business Experts", sub: "Local market mastery", text: "Deep expertise in GST, Razorpay, compliance, and Indian business workflows.", metric: "500+ Clients" },
];

// The reviews and reviewer labels shown on the live home page.
export const testimonials = [
  { quote: "I am truly impressed by their top-notch services and excellent quality. The team is professional and goes above and beyond with their kind and helpful behaviour. Highly recommend them for their dedication and expertise.", name: "Mr. Ravi Kumar Yadav", role: "Founder (Tuitionwords.com)" },
  { quote: "Their services are simply outstanding! They deliver quality work with a smile. The team's polite and cooperative behaviour made the entire experience smooth and enjoyable. A big thumbs up for their amazing efforts.", name: "Mr. Ashwani Dubay", role: "Founder (Vision Consultancy Group) · Lucknow" },
  { quote: "From start to finish, the services were exceptional. The quality of work exceeded expectations, and the staff's friendly and respectful behaviour was heartwarming. Truly a great example of professionalism and care.", name: "Mr. Praveen Kumar", role: "Simply India Holiday Travels" },
];

export const reviewers = ["Rajesh · ERP System", "Priya · Mobile App", "Amit · SaaS Platform", "Sarah · E-Commerce", "Vikram · Web Application", "Neha · EdTech Platform"];

export const posts = [
  { title: "The Impact of UI/UX Design: Creating Seamless and Engaging User Experiences", meta: "Axsem Engineering · Aug 20, 2026", excerpt: "Improve user experience with intuitive, engaging, and seamless UI/UX design.", image: design, path: "/blog-detail/the-impact-of-ui/ux-design:-creating-seamless-and-engaging-user-experiences" },
  { title: "Best Practices for Ensuring Seamless Software Performance", meta: "Axsem · Aug 18, 2026", image: code, path: "/blog-detail/best-practices-for-ensuring-seamless-software-performance" },
  { title: "The Art of Graphic Design: Transforming Brands with Creativity and Innovation", meta: "Axsem · Aug 18, 2026", image: workspace, path: "/blog-detail/the-art-of-graphic-design:-transforming-brands-with-creativity-and-innovation" },
];

/** Illustrations for the cards that have no picture of their own, keyed by card title. */
export const productImages = {
  "CRM Software": analytics,
  "LMS System": teamCollab,
  "Ecommerce Platform": mobile,
  "Real Estate Platform": founding,
  "HR & Payroll System": growth,
  "School Management System": design,
  "Tour Booking Platform": travel,
  "AI Solutions": code,
  "NGO Management System": cloud,
  "Offline & Online Tuition Software": workspace,
  "Attendance System": analytics,
};
export const reasonImages = [founding, workspace, teamCollab, code, growth, travel];
