// Menu structure copied from axsemsoftwares.com.
export const SITE = "https://axsemsoftwares.com";

/** Only these routes exist in this app; every other path opens on the live site. */
const local = { "/": "/", "/about/company": "/about/company", "/about/journay": "/about/journey", "/about/team": "/about/team", "/services/web-development": "/services/web-development", "/services/mobile-apps": "/services/mobile-apps", "/services/ui-ux": "/services/ui-ux", "/services/digital-marketing": "/services/digital-marketing", "/services/it-maintenance": "/services/it-maintenance", "/services/software-development": "/services/software-development", "/services/graphic-design": "/services/graphic-design", "/services/seo": "/services/seo", "/products/crm": "/products/crm", "/products/lms": "/products/lms", "/products/ecommerce": "/products/ecommerce", "/products/real-estate": "/products/real-estate", "/products/hr-payroll": "/products/hr-payroll", "/products/school-management": "/products/school-management", "/products/tour-booking": "/products/tour-booking", "/products/ai-solutions": "/products/ai-solutions", "/products/ngo-management": "/products/ngo-management", "/products/offline": "/products/offline", "/products/attendance": "/products/attendance", "/portfolio": "/portfolio", "/portfolio/clients": "/portfolio/clients", "/portfolio/project": "/portfolio", "/projects": "/portfolio", "/blogs": "/blogs", "/contact": "/contact" };
export const linkProps = (path) => (local[path] ? { to: local[path] } : { href: SITE + path });

const list = (entries) => entries.map(([name, path]) => ({ name, path }));

export const menu = [
  { name: "Home", path: "/" },
  { name: "About Us", items: list([["CEO and Founder", "/about/company"], ["Our Journey", "/about/journay"], ["Our Team", "/about/team"]]) },
  { name: "Our Services", items: list([["Web Development", "/services/web-development"], ["Mobile App Development", "/services/mobile-apps"], ["UI/UX Design", "/services/ui-ux"], ["Digital Marketing", "/services/digital-marketing"], ["It Maintenance", "/services/it-maintenance"], ["Software Development", "/services/software-development"], ["Graphic Design", "/services/graphic-design"], ["SEO Services", "/services/seo"]]) },
  { name: "Our Product", items: list([["CRM Software", "/products/crm"], ["LMS System", "/products/lms"], ["Ecommerce Platform", "/products/ecommerce"], ["Real Estate Platform", "/products/real-estate"], ["HR & Payroll System", "/products/hr-payroll"], ["School Management System", "/products/school-management"], ["Tour Booking Platform", "/products/tour-booking"], ["AI Solutions", "/products/ai-solutions"], ["Ngo Managment System", "/products/ngo-management"], ["Offline & Online Tuition Software", "/products/offline"], ["Attendance System", "/products/attendance"]]) },
  { name: "Our Portfolio", items: list([["Our Projects", "/portfolio"], ["Our Clients", "/portfolio/clients"]]) },
  { name: "Packages", groups: [
    { title: "Website Packages", items: list([["Basic Website", "/packages/website-basic"], ["Standard Website", "/packages/website-standard"], ["Dynamic Website", "/packages/website-dynamic"]]) },
    { title: "Software Packages", items: list([["Basic Software", "/packages/basic-software"], ["Premium Software", "/packages/premium-software"]]) },
    { title: "Digital Marketing Packages", items: list([["Basic SEO", "/packages/digital-basic"], ["Advanced SEO", "/packages/digital-advanced"], ["Social Media", "/packages/digital-social"]]) },
    { title: "Graphic Design Packages", items: list([["Logo Design", "/packages/graphic-logo"], ["Graphic Design", "/packages/graphic-design"], ["Branding", "/packages/graphic-design/branding"]]) },
  ] },
  { name: "Blogs", path: "/blogs" },
  { name: "Contact Us", path: "/contact" },
  { name: "Growth Hub", items: list([["Marketing Strategy", "/marketing"], ["Product Strategy", "/product"], ["Partner Registration", "/partner/register"], ["Partner Login", "/partner/login"], ["Client Registration", "/client/register"], ["Employee Verification", "/verify/employee"], ["Raise Support Ticket", "/support/ticket"]]) },
];

export const footerColumns = [
  { title: "Services", links: list([["Website Development", "/services/web-development"], ["Mobile App Development", "/services/mobile-apps"], ["Digital Marketing", "/services/digital-marketing"], ["Graphic Designing", "/services/graphic-design"], ["UI & UX Designing", "/services/ui-ux"], ["Software Development", "/services/software-development"], ["IT Maintenance", "/services/it-maintenance"], ["SEO Services", "/services/seo"]]) },
  { title: "Products", links: list([["CRM Software", "/products/crm"], ["LMS System", "/products/lms"], ["E-Commerce Platform", "/products/ecommerce"], ["Real Estate Platform", "/products/real-estate"], ["HR & Payroll System", "/products/hr-payroll"], ["School Management", "/products/school-management"], ["AI Solutions", "/products/ai-solutions"], ["NGO Management", "/products/ngo-management"]]) },
  { title: "Company", links: list([["About Us", "/about/company"], ["Our Team", "/about/team"], ["Our Journey", "/about/journay"], ["Careers", "/about/careers"], ["Testimonials", "/testimonials"], ["Our Clients", "/portfolio/clients"], ["Projects", "/portfolio"], ["Blogs", "/blogs"], ["Partner Portal", "/partner/register"]]) },
  { title: "Quick Links", links: list([["Contact Us", "/contact"], ["Careers", "/about/careers"], ["Partner Login", "/partner/login"], ["Client Registration", "/client/register"], ["Employee Verification", "/verify/employee"], ["Raise Ticket", "/support/ticket"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"], ["Sitemap", "/sitemap"]]) },
];
