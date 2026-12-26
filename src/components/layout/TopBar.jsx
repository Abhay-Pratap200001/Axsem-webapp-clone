import { Mail, MapPin, Phone } from "lucide-react";
import SocialIcon from "../ui/SocialIcon.jsx";
import { company, socials } from "../../data/site.js";
import "./chrome-light.css";

export default function TopBar() {
  return (
    <div className="site-top hidden bg-ink text-xs font-semibold text-white lg:block">
      <div className="mx-auto flex h-9 max-w-[90rem] items-center justify-between px-6">
        <div className="flex gap-6">
          <a href={company.phoneHref} className="flex items-center gap-2 hover:text-brand"><Phone className="size-3.5 text-brand" />{company.phone}</a>
          <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-brand"><Mail className="size-3.5 text-brand" />{company.email}</a>
          <a href={company.mapUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-brand"><MapPin className="size-3.5 text-brand" />{company.addressShort}</a>
        </div>
        <div className="flex gap-2">{socials.map((s) => <SocialIcon key={s.name} {...s} className="!size-6" />)}</div>
      </div>
    </div>
  );
}
