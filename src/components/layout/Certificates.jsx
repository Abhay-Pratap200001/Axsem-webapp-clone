import { useRef, useState } from "react";
import { X } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import iso from "../../assets/images/certificates/iso-9001.png";
import msme from "../../assets/images/certificates/msme.png";
import gst from "../../assets/images/certificates/gst.png";
import incorporation from "../../assets/images/certificates/incorporation.png";
import gem from "../../assets/images/certificates/gem.png";
import startup from "../../assets/images/certificates/startup-india.png";
import "./certificates.css";

const items = [
  ["ISO 9001:2015 Certified", iso],
  ["Ministry of MSME, Govt. of India", msme],
  ["GSTIN 09ABCCA3017F1Z3 · CIN U46512UP2025PTC217914", gst],
  ["Axsem Softwares Private Limited · incorporated 28/02/2025", incorporation],
  ["Government e Marketplace (GeM)", gem],
  ["#startupindia", startup],
];

/** The company's registrations. Click one to read it at full size. */
export default function Certificates() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(0);
  const [title, image] = items[open];

  return (
    <>
      <ul className="cert-row">
        {items.map(([name, src], i) => (
          <li key={name}>
            <Reveal delay={i * 0.07}>
              <button type="button" className="cert" aria-label={`View ${name}`} onClick={() => { setOpen(i); dialog.current.showModal(); }}>
                <img src={src} alt={name} loading="lazy" />
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
      {/* A click on the dimmed backdrop lands on the dialog itself. */}
      <dialog ref={dialog} className="cert-view" aria-label={title} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <img src={image} alt={title} />
        <p>{title}</p>
        <button type="button" aria-label="Close" onClick={() => dialog.current.close()}><X className="size-5" aria-hidden /></button>
      </dialog>
    </>
  );
}
