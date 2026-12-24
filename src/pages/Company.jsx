import PageHero from "../components/sections/shared/PageHero.jsx";
import Message from "../components/sections/company/Message.jsx";
import Marquee from "../components/ui/Marquee.jsx";
import founder from "../assets/images/founder-suraj-kumar.webp";
import collab from "../assets/images/team-collab.svg";
import { clientMessage, teamMessage } from "../data/about.js";

export default function Company() {
  return (
    <>
      <PageHero pattern="company" crumb="Founder Message" eyebrow="Founder’s Note" title="A Message From" highlight="Our Founder" text="Gratitude to our clients and appreciation for our team." chip="Suraj Kumar · Founder & CEO" />
      <div className="bg-mist py-6">
        <Message imageFirst badge={{ name: "Suraj Kumar", role: "Founder & CEO" }} message={clientMessage} image={founder} alt="Suraj Kumar, Founder and CEO of Axsem Softwares" />
        {/* Lines taken from the founder's two letters. */}
        <Marquee items={["Your success is our success.", "Thank you once again for choosing us.", "Keep up the good work and stay motivated!"]} className="my-4 -rotate-2" itemClassName="border-transparent bg-gradient-to-r from-indigo-brand to-violet px-8 py-4 font-display text-lg !text-white" />
        <Message message={teamMessage} image={collab} alt="Illustration of the Axsem team at work" signature={{ name: "Suraj Kumar", role: "Founder & CEO, Axsem Softwares Pvt. Ltd." }} />
      </div>
    </>
  );
}
