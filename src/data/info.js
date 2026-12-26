// Text copied from the live site's Careers, Testimonials, Privacy, Terms, Sitemap and FAQ pages.
// Knowledge Base, Packages and Print Design do not exist there, so they only reuse text from elsewhere on the site.

const hero = (crumb, pill, title, highlight, text) => ({ pattern: "contact", crumbs: [crumb], pill, title, highlight, text, tag: crumb });

export const careers = {
  hero: hero("Careers", "Join Axsem", "Build Your Career", "With Purpose", "We're building a team of curious, driven, and kind people who want to create meaningful technology and grow together."),
  stats: [["50+", "Team Members"], ["100+", "Projects Delivered"], ["98%", "Client Satisfaction"], ["5+", "Years Experience"]],
  culture: [["People First", "We value humans over hierarchy. Respect, trust, and empathy guide how we work together."], ["Growth Mindset", "We invest in learning, mentorship, and continuous improvement at every career stage."], ["Ownership Culture", "You own your work end-to-end. Accountability and autonomy go hand in hand here."]],
  perks: [["Fast Track Growth", "Clear career paths with rapid progression"], ["Work-Life Balance", "Flexible hours & remote-first culture"], ["Premium Tools", "Latest tech & learning resources"], ["Team Rewards", "Performance bonuses & team outings"]],
  roles: [
    { title: "Frontend Developer", type: "Full Time", place: "Remote / Hybrid", years: "1-4 Years", text: "Build modern, performant interfaces using React, Tailwind, and animation-driven UX." },
    { title: "Backend Developer", type: "Full Time", place: "Onsite", years: "2-5 Years", text: "Design scalable APIs, databases, and secure backend systems for real-world products." },
    { title: "AI / ML Engineer", type: "Full Time", place: "Remote", years: "1-3 Years", text: "Work on AI-driven tools, automation pipelines, and next-gen SaaS products." },
  ],
};

export const testimonialsHero = hero("Testimonials", "Testimonials", "What Our", "Clients Say", "Hear from our happy clients about their experience with Axsem");

export const privacy = {
  hero: hero("Privacy Policy", "Data Protection", "Privacy", "Policy", "Your privacy is important to us. This policy outlines how we collect, use, and protect your information."),
  updated: "Last updated: February 2026",
  groups: [
    { title: "Information We Collect", items: [["Personal Information", "Name, email, phone number, and company details when you contact us or use our services."], ["Technical Data", "IP address, browser type, device information, and cookies for improving user experience."], ["Usage Data", "Pages visited, time spent, and interaction patterns to analyze and improve our services."], ["Communication Data", "Messages, feedback, and inquiry details you provide through forms or email."]] },
    { title: "How We Use Your Information", ticks: ["Provide and maintain our services", "Improve and personalize user experience", "Communicate about updates, offers, and support", "Comply with legal obligations", "Protect against fraud and abuse"], note: ["Your Data is Secure", "We use industry-standard encryption and security measures"] },
    { title: "Your Rights", items: [["Access", "You can request a copy of the personal data we hold about you."], ["Correction", "Request correction of inaccurate or incomplete data."], ["Deletion", "Request deletion of your data where no legal obligation requires retention."]] },
  ],
  close: ["Questions About Our Privacy Policy?", "We're here to help. Contact us with any questions."],
};

export const terms = {
  hero: hero("Terms of Service", "Agreement Overview", "Terms of", "Service", "Please read our terms carefully before using our services."),
  groups: [
    { title: "By Using Our Services, You Agree To", items: [["Acceptable Use", "You agree to use our services only for lawful purposes and in accordance with these terms."], ["Account Security", "You are responsible for maintaining the confidentiality of your account credentials."], ["Intellectual Property", "All content, features, and functionality remain our exclusive property."], ["Service Modifications", "We reserve the right to modify or discontinue services at any time."]] },
    { title: "Service Commitments", ticks: ["Professional and timely service delivery", "Clear communication and project updates", "Quality assurance and testing", "Confidentiality of your project details", "Post-delivery support as agreed"], note: ["Partnership Approach", "We work as your technology partner, not just a vendor"] },
    { title: "What We Don't Do", items: [["No Guarantees", "We don't guarantee specific business outcomes or revenue projections."], ["Third-Party Services", "We're not responsible for third-party tools or external integrations."], ["Force Majeure", "We aren't liable for delays caused by circumstances beyond our control."]] },
  ],
  close: ["Questions About These Terms?", "We're happy to clarify any aspect of our terms."],
};

export const sitemapHero = hero("Sitemap", "All Pages", "Site", "Map", "Find all the pages on our website in one place.");
export const faqHero = hero("FAQ", "Help Center", "Frequently Asked", "Questions", "Find answers to common questions about our services, pricing, and support.");
export const knowledgeHero = hero("Knowledge Base", "Help Center", "Knowledge", "Base", "Answers and help from Axsem Softwares.");
export const packagesHero = hero("Packages", "Packages", "Our", "Packages", "Choose the package that fits your project.");
export const printHero = hero("Print Design", "Graphic Design", "Print", "Bundle", "Complete print collateral — business card, letterhead, brochure, standee, and flyer.");
