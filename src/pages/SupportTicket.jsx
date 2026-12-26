import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, BookOpen, CircleQuestionMark, Headphones, MessageSquare, Send } from "lucide-react";
import GrowthShell from "../components/sections/growth/GrowthShell.jsx";
import FormCard from "../components/sections/growth/FormCard.jsx";
import Field from "../components/sections/growth/Field.jsx";
import SiteLink from "../components/layout/SiteLink.jsx";
import Magnetic from "../components/ui/Magnetic.jsx";
import { handOff } from "../components/sections/growth/handOff.js";
import { rise } from "../components/sections/growth/motion.js";

const hero = { pattern: "contact", crumbs: ["Support", "Raise Ticket"], pill: "Support", title: "Raise a", highlight: "Support Ticket", text: "Having an issue? We're here to help. Submit a ticket.", tag: "Support Ticket" };
const categories = ["Technical Issue", "Billing / Payment", "Feature Request", "Feedback", "Complaint", "Other"];
const priorities = ["Low - General Inquiry", "Medium - Issue Affecting Work", "High - Major Issue", "Urgent - System Down"];
const hours = ["Mon - Fri: 10 AM - 7 PM", "Saturday: 10 AM - 2 PM", "Sunday: Closed"];

export default function SupportTicket() {
  const form = useState({});
  const values = form[0];
  const send = (e) => {
    e.preventDefault();
    handOff({
      subject: `Support Ticket: ${values.subject}`,
      to: "support@axsemsoftwares.com",
      rows: [["Full Name", values.name], ["Email", values.email], ["Mobile", values.mobile], ["Client ID", values.client], ["Category", values.category], ["Priority", values.priority], ["Description", values.description]],
    });
  };

  return (
    <GrowthShell hero={hero}>
      <div className="gh-split">
        <FormCard icon={MessageSquare} title="Submit Your Request" text="Fill in the details below and we'll get back to you">
          <form onSubmit={send} className="ct-form gh-form">
            <Field form={form} name="name" label="Full Name" placeholder="John Doe" autoComplete="name" />
            <Field form={form} name="email" label="Email Address" type="email" placeholder="john@company.com" autoComplete="email" />
            <Field form={form} name="mobile" label="Mobile Number" type="tel" placeholder="9876543210" pattern="[0-9]{10}" title="10 digit mobile number" />
            <Field form={form} name="client" label="Client ID" placeholder="AXS-12345" optional />
            <Field form={form} name="category" label="Category" options={categories} hint="Select Category" />
            <Field form={form} name="priority" label="Priority" options={priorities} hint="Select Priority" optional />
            <Field form={form} name="subject" label="Subject" placeholder="Brief summary of your issue" wide />
            <Field form={form} name="description" label="Description" placeholder="Describe your issue in detail..." area max={2000} />
            <label className="gh-check"><input type="checkbox" required /><span>I agree to the <SiteLink path="/terms">Terms</SiteLink> and <SiteLink path="/privacy">Privacy Policy</SiteLink></span></label>
            <div className="gh-actions">
              <Link to="/" className="gh-ghost"><ArrowLeft className="size-4" aria-hidden />Cancel</Link>
              <Magnetic><button type="submit" className="ct-send fx-shine">Submit Ticket<Send className="size-4" aria-hidden /></button></Magnetic>
            </div>
          </form>
        </FormCard>
        <aside className="gh-aside">
          <h2><Headphones className="size-5" aria-hidden />Need Quick Help?</h2>
          <ul>
            {[[CircleQuestionMark, "Check our FAQ", "/faq"], [BookOpen, "Browse Knowledge Base", "/knowledge-base"]].map(([Icon, label, path], i) => (
              <motion.li key={label} {...rise(i)}><SiteLink path={path} className="gh-tile"><span><Icon className="size-4" aria-hidden /></span><strong>{label}</strong></SiteLink></motion.li>
            ))}
          </ul>
          <motion.a {...rise(2)} href="tel:+919532701285" className="gh-urgent"><small>For urgent issues:</small><strong>+91 953 270 1285</strong></motion.a>
          <motion.div {...rise(3)} className="gh-help"><h3>Support Hours</h3>{hours.map((line) => <p key={line}>{line}</p>)}</motion.div>
        </aside>
      </div>
    </GrowthShell>
  );
}
