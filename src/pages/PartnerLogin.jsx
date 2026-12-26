import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Award, Check, DollarSign, Eye, EyeOff, FileText, Shield, TrendingUp, Users } from "lucide-react";
import { toast } from "sonner";
import GrowthShell from "../components/sections/growth/GrowthShell.jsx";
import Magnetic from "../components/ui/Magnetic.jsx";
import { rise } from "../components/sections/growth/motion.js";

const tiles = [[TrendingUp, "Dashboard", "Track referrals and earnings"], [DollarSign, "Commissions", "View and manage earnings"], [FileText, "Documents", "Upload and manage files"], [Shield, "Secure", "Your data is protected"]];

export default function PartnerLogin() {
  const [shown, setShown] = useState(false);
  const soon = (e) => {
    e.preventDefault();
    toast("Partner sign-in isn't available on this website yet.");
  };

  return (
    <GrowthShell>
      <div className="gh-login">
        <motion.section className="gh-login-form" initial={{ opacity: 0, x: -60, rotateY: 25 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ type: "spring", stiffness: 60, damping: 14 }} style={{ transformPerspective: 1200 }}>
          <Link to="/" className="gh-back"><ArrowLeft className="size-4" aria-hidden />Back to Home</Link>
          <span className="gh-medal"><Award className="size-7" aria-hidden /></span>
          <p className="gh-pill">Partner Portal</p>
          <h1>Welcome Back</h1>
          <p>Sign in to your partner account</p>
          <form onSubmit={soon} className="ct-form">
            <label><span>Email Address</span><input type="email" required placeholder="partner@company.com" autoComplete="username" /></label>
            <label>
              <span>Password</span>
              <span className="gh-password">
                <input type={shown ? "text" : "password"} required placeholder="Enter your password" autoComplete="current-password" />
                <button type="button" onClick={() => setShown((s) => !s)} aria-label={shown ? "Hide password" : "Show password"}>{shown ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
              </span>
            </label>
            <div className="gh-row">
              <label className="gh-check"><input type="checkbox" /><span>Remember me</span></label>
              <button type="button" onClick={soon} className="gh-link">Forgot Password?</button>
            </div>
            <Magnetic><button type="submit" className="ct-send fx-shine">Sign In<ArrowRight className="size-4" aria-hidden /></button></Magnetic>
          </form>
          <p className="gh-join">Not a partner yet?<Link to="/partner/register">Register as Partner →</Link></p>
        </motion.section>
        <section className="gh-login-side">
          <h2>Partner Dashboard</h2>
          <p>Access your partner dashboard to manage referrals, track commissions, and grow your business.</p>
          <div className="gh-chips"><span><DollarSign className="size-4" aria-hidden />15% Commission</span><span><Users className="size-4" aria-hidden />500+ Partners</span></div>
          <ul className="gh-quad">
            {tiles.map(([Icon, title, text], i) => (
              <motion.li key={title} {...rise(i)} className="gh-tile"><span><Icon className="size-4" aria-hidden /></span><div><strong>{title}</strong><p>{text}</p></div></motion.li>
            ))}
          </ul>
          <ul className="gh-ticks">{["Trusted by 500+ partners", "24/7 Support", "Instant payouts"].map((line) => <li key={line}><Check className="size-4" aria-hidden />{line}</li>)}</ul>
        </section>
      </div>
    </GrowthShell>
  );
}
