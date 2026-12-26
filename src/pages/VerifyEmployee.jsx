import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Check, Phone, Search, Shield, Users } from "lucide-react";
import GrowthShell from "../components/sections/growth/GrowthShell.jsx";
import FormCard from "../components/sections/growth/FormCard.jsx";
import Magnetic from "../components/ui/Magnetic.jsx";
import { rise } from "../components/sections/growth/motion.js";

const hero = { pattern: "contact", crumb: "Verify Employee", pill: "Verification", title: "Employee", highlight: "Verification", text: "Verify if someone claiming to be an Axsem employee is legitimate.", tag: "Employee Verification" };
const why = [[Shield, "Stay Protected", "Avoid scams from people pretending to be Axsem employees"], [Check, "Verify Authenticity", "Confirm if someone is a legitimate Axsem team member"], [Users, "Build Trust", "Ensure you're working with real Axsem professionals"], [Phone, "Need Help?", "Contact us anytime for verification assistance"]];

export default function VerifyEmployee() {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [asked, setAsked] = useState("");
  const verify = (e) => {
    e.preventDefault();
    setAsked(id.trim() || email.trim());
  };
  const reset = () => {
    setId("");
    setEmail("");
    setAsked("");
  };

  return (
    <GrowthShell hero={hero}>
      <div className="gh-split">
        <FormCard icon={Shield} title="Verify Employee" text="Enter Employee ID or Email to verify">
          <form onSubmit={verify} className="ct-form">
            <input aria-label="Employee ID" placeholder="Enter Employee ID (e.g., AXS-EMP-001)" value={id} onChange={(e) => setId(e.target.value)} required={!email} />
            <span className="gh-or">or</span>
            <input aria-label="Email address" type="email" placeholder="Enter Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required={!id} />
            <div className="gh-actions">
              <button type="button" onClick={reset} className="gh-ghost">Reset</button>
              <Magnetic><button type="submit" className="ct-send fx-shine"><Search className="size-4" aria-hidden />Verify Now</button></Magnetic>
            </div>
          </form>
          {/* There is no staff database on this site, so it never says yes or no. */}
          <motion.p key={asked} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="ct-note" role="status">
            {asked ? <>“{asked}” can’t be checked on this website yet. Please <Link to="/contact">contact us</Link> to confirm this person.</> : "Enter Employee ID (e.g., AXS-EMP-001) or registered email to verify"}
          </motion.p>
        </FormCard>
        <aside className="gh-aside">
          <h2><Shield className="size-5" aria-hidden />Why Verify Employees?</h2>
          <p>Protect your business from fraud and verify that individuals claiming to represent Axsem Softwares are genuinely part of our team.</p>
          <ul>
            {why.map(([Icon, title, text], i) => (
              <motion.li key={title} {...rise(i)} className="gh-tile"><span><Icon className="size-4" aria-hidden /></span><div><strong>{title}</strong><p>{text}</p></div></motion.li>
            ))}
          </ul>
        </aside>
      </div>
    </GrowthShell>
  );
}
