import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Clock, Gift, MessageCircle, Phone, Send, Star, Zap } from "lucide-react";
import GrowthShell from "../components/sections/growth/GrowthShell.jsx";
import FormCard from "../components/sections/growth/FormCard.jsx";
import Field from "../components/sections/growth/Field.jsx";
import SiteLink from "../components/layout/SiteLink.jsx";
import Magnetic from "../components/ui/Magnetic.jsx";
import { handOff } from "../components/sections/growth/handOff.js";
import { rise } from "../components/sections/growth/motion.js";

const hero = { pattern: "contact", crumb: "Client Registration", pill: "Registration", title: "Register as a", highlight: "Client", text: "Get started with Axsem Softwares. Tell us about your project.", tag: "Client Registration" };
const services = ["Web Development", "Mobile App Development", "Custom Software", "UI/UX Design", "Digital Marketing", "SEO Services", "Graphic Design", "IT Support"];
const budgets = ["Under ₹50,000", "₹50,000 - ₹1 Lakh", "₹1 Lakh - ₹5 Lakh", "₹5 Lakh - ₹10 Lakh", "Above ₹10 Lakh", "Not Sure Yet"];
const why = [[Zap, "Quick Response", "Get personalized quotes within 24 hours"], [Star, "Priority Support", "Dedicated account manager for you"], [Clock, "Free Consultation", "30-minute free consultation included"], [Gift, "Exclusive Offers", "Access to special discounts"]];

export default function ClientRegister() {
  const form = useState({});
  const values = form[0];
  const send = (e) => {
    e.preventDefault();
    handOff({
      subject: "Client Registration",
      whatsapp: e.nativeEvent.submitter?.value === "whatsapp",
      rows: [["Full Name", values.name], ["Company", values.company], ["Email", values.email], ["Mobile", values.mobile], ["City", values.city], ["Service", values.service], ["Budget", values.budget], ["Project", values.details]],
    });
  };

  return (
    <GrowthShell hero={hero}>
      <div className="gh-split">
        <FormCard icon={Send} title="Get Started" text="Tell us about yourself and your project needs">
          <form onSubmit={send} className="ct-form gh-form">
            <Field form={form} name="name" label="Full Name" placeholder="John Doe" autoComplete="name" />
            <Field form={form} name="company" label="Company Name" placeholder="Your Company" optional />
            <Field form={form} name="email" label="Email Address" type="email" placeholder="john@company.com" autoComplete="email" />
            <Field form={form} name="mobile" label="Mobile Number" type="tel" placeholder="9876543210" pattern="[0-9]{10}" title="10 digit mobile number" />
            <Field form={form} name="city" label="City" placeholder="Your city" optional />
            <Field form={form} name="service" label="Service Interest" options={services} hint="Select a Service" />
            <Field form={form} name="budget" label="Budget Range" options={budgets} hint="Select Budget Range" wide />
            <Field form={form} name="details" label="Project Details" placeholder="Describe your project requirements..." area max={1000} optional />
            <label className="gh-check"><input type="checkbox" required /><span>I agree to the <SiteLink path="/terms">Terms</SiteLink> and <SiteLink path="/privacy">Privacy Policy</SiteLink></span></label>
            <div className="gh-actions">
              <Link to="/" className="gh-ghost"><ArrowLeft className="size-4" aria-hidden />Cancel</Link>
              <button type="submit" value="whatsapp" className="gh-ghost gh-green"><MessageCircle className="size-4" aria-hidden />WhatsApp</button>
              <Magnetic><button type="submit" className="ct-send fx-shine">Submit<ArrowRight className="size-4" aria-hidden /></button></Magnetic>
            </div>
          </form>
        </FormCard>
        <aside className="gh-aside">
          <h2>Why Register?</h2>
          <ul>
            {why.map(([Icon, title, text], i) => (
              <motion.li key={title} {...rise(i)} className="gh-tile"><span><Icon className="size-4" aria-hidden /></span><div><strong>{title}</strong><p>{text}</p></div></motion.li>
            ))}
          </ul>
          <div className="gh-help"><p>Need immediate assistance?</p><Link to="/contact" className="ct-send fx-shine"><Phone className="size-4" aria-hidden />Contact Us</Link></div>
        </aside>
      </div>
    </GrowthShell>
  );
}
