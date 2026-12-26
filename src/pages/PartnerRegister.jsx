import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Send, Upload } from "lucide-react";
import { toast } from "sonner";
import GrowthShell from "../components/sections/growth/GrowthShell.jsx";
import Field from "../components/sections/growth/Field.jsx";
import SiteLink from "../components/layout/SiteLink.jsx";
import Magnetic from "../components/ui/Magnetic.jsx";
import { handOff } from "../components/sections/growth/handOff.js";

const hero = { pattern: "contact", crumb: "Partner With Us", pill: "Partnership", title: "Join Our", highlight: "Partner Network", text: "Partner with Axsem Softwares and grow your business together. Earn commissions by referring clients.", tag: "Partner Registration" };
const steps = [["Basic Info", "Basic Information", "Tell us about yourself or your company"], ["Business Details", "Business Details", "Help us understand your business better"], ["Partnership", "Partnership Details", "Select the areas you're interested in partnering"], ["Documents", "Upload Documents", "Upload required documents for verification"], ["Review", "Review & Submit", "Please review your information before submitting"]];
const types = ["Individual / Freelancer", "Sole Proprietorship", "Partnership Firm", "Private Limited Company", "LLP", "Corporate / Enterprise"];
const areas = ["Web Development", "Mobile App Development", "Digital Marketing", "SEO Services", "IT Services", "Consulting", "Design Services", "Hosting & Domain"];
const needed = ["Business Registration Certificate", "PAN Card / Aadhar Card", "Address Proof", "Passport size photo"];

export default function PartnerRegister() {
  const form = useState({});
  const values = form[0];
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState([]);
  const [files, setFiles] = useState([]);
  const toggle = (area) => setPicked((p) => (p.includes(area) ? p.filter((a) => a !== area) : [...p, area]));
  const choose = (e) => {
    const chosen = [...e.target.files];
    if (chosen.some((file) => file.size > 5 * 1024 * 1024)) toast.error("Each file must be 5MB or smaller.");
    setFiles(chosen.filter((file) => file.size <= 5 * 1024 * 1024).slice(0, 5));
  };

  // Identity numbers and files are left out of the drafted message on purpose.
  const summary = [["Company Name", values.company], ["Contact Person", values.person], ["Mobile", values.mobile], ["Email", values.email], ["Business Type", values.type], ["City", values.city], ["State", values.state], ["Website", values.website], ["GSTIN", values.gstin], ["Partnership Areas", picked.join(", ")], ["Experience (years)", values.experience], ["Message", values.message]];

  const next = (e) => {
    e.preventDefault();
    if (step === 2 && !picked.length) return toast.error("Select at least one partnership area");
    if (step === 3 && !files.length) return toast.error("Please upload at least one document");
    if (step < 4) return setStep(step + 1);
    handOff({ subject: "Partner Application", rows: summary });
  };
  const [, title, text] = steps[step];

  return (
    <GrowthShell hero={hero}>
      <div className="gh-wizard">
        <ol className="gh-steps">
          <motion.i aria-hidden animate={{ scaleX: step / 4 }} transition={{ type: "spring", stiffness: 70 }} />
          {steps.map(([name], i) => (
            <li key={name} className={i <= step ? "gh-on" : undefined} aria-current={i === step ? "step" : undefined}>
              <motion.b animate={{ scale: i === step ? 1.18 : 1, rotate: i < step ? 360 : 0 }}>{i < step ? <Check className="size-4" aria-hidden /> : `0${i + 1}`}</motion.b>
              <span>{name}</span>
            </li>
          ))}
        </ol>
        <AnimatePresence mode="wait" initial={false}>
          <motion.form key={step} onSubmit={next} className="ct-card ct-form gh-form" initial={{ opacity: 0, x: 60, rotateY: -20 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -60, rotateY: 20 }} transition={{ duration: 0.3 }} style={{ transformPerspective: 1200 }}>
            <header className="gh-wide"><h2>{title}</h2><p>{text}</p></header>
            {step === 0 && <>
              <Field form={form} name="company" label="Full Name / Company Name" placeholder="Enter company or individual name" minLength={3} />
              <Field form={form} name="person" label="Contact Person Name" placeholder="Who should we contact?" />
              <Field form={form} name="mobile" label="Mobile Number" type="tel" placeholder="Enter 10-digit mobile" pattern="[0-9]{10}" title="10 digit mobile number" />
              <Field form={form} name="email" label="Email Address" type="email" placeholder="Enter email address" />
              <button type="button" className="gh-ghost" disabled={!values.email} onClick={() => toast("Email verification isn't available yet. You can carry on without it.")}><Send className="size-4" aria-hidden />OTP</button>
            </>}
            {step === 1 && <>
              <Field form={form} name="type" label="Business Type" options={types} hint="Select Business Type" wide />
              <Field form={form} name="city" label="City" placeholder="Enter city name" />
              <Field form={form} name="state" label="State" placeholder="Enter state name" />
              <Field form={form} name="website" label="Website URL" type="url" placeholder="https://yourwebsite.com" optional />
              <Field form={form} name="gstin" label="GSTIN Number" placeholder="15-character GSTIN" pattern="[0-9A-Za-z]{15}" max={15} optional />
              <Field form={form} name="identity" label="Aadhar / PAN Number" placeholder="Enter Aadhar or PAN number" wide />
            </>}
            {step === 2 && <>
              <div className="gh-wide gh-areas">{areas.map((area) => <label key={area} className={picked.includes(area) ? "gh-picked" : undefined}><input type="checkbox" checked={picked.includes(area)} onChange={() => toggle(area)} />{area}</label>)}</div>
              <Field form={form} name="experience" label="Experience in Years" type="number" min={0} max={50} placeholder="e.g., 5" optional wide />
              <Field form={form} name="message" label="Message / Proposal" placeholder="Tell us about your partnership ideas..." area max={500} optional />
            </>}
            {step === 3 && <>
              <label className="gh-wide gh-drop"><Upload className="size-7" aria-hidden /><strong>Drag & Drop files here</strong><span>or click to browse</span><small>Accepted: PDF, JPG, PNG (Max 5MB each, up to 5 files)</small><input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={choose} /></label>
              {files.length > 0 && <ul className="gh-wide gh-files">{files.map((file) => <li key={file.name}><Check className="size-4" aria-hidden />{file.name}</li>)}</ul>}
              <div className="gh-wide"><h3>Required Documents:</h3><ul className="gh-need">{needed.map((n) => <li key={n}>{n}</li>)}</ul></div>
            </>}
            {step === 4 && <>
              <dl className="gh-wide gh-review">{[...summary, ["Documents", files.map((f) => f.name).join(", ")]].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              <p className="gh-wide ct-note">Submitting opens an email with these details. Your Aadhar / PAN number and files are not included or uploaded.</p>
              <label className="gh-check"><input type="checkbox" required /><span>I agree to the <SiteLink path="/terms">Terms & Conditions</SiteLink> and <SiteLink path="/privacy">Privacy Policy</SiteLink></span></label>
            </>}
            <div className="gh-actions">
              {step > 0 && <button type="button" className="gh-ghost" onClick={() => setStep(step - 1)}><ArrowLeft className="size-4" aria-hidden />Previous</button>}
              <Magnetic><button type="submit" className="ct-send fx-shine">{step < 4 ? "Next" : "Submit Application"}<ArrowRight className="size-4" aria-hidden /></button></Magnetic>
            </div>
          </motion.form>
        </AnimatePresence>
      </div>
    </GrowthShell>
  );
}
