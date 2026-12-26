import { toast } from "sonner";
import Reveal from "../../ui/Reveal.jsx";
import Words from "../../ui/Words.jsx";
import Magnetic from "../../ui/Magnetic.jsx";
import FollowText from "../../effects/FollowText.jsx";

export default function Newsletter() {
  // There is no mailing service behind this site yet, so say so instead of pretending.
  const submit = (e) => {
    e.preventDefault();
    toast.info("Subscriptions are not connected yet. Your email was not saved.");
  };

  return (
    <Reveal>
      <section className="bl-news fx-edge">
        <FollowText as="h2" text="Stay Updated" className="sv-cta-title" />
        <p className="sv-cta-sub"><Words text="Get the latest insights delivered directly to your inbox. No spam, unsubscribe anytime." /></p>
        <form onSubmit={submit} className="bl-form">
          <input type="email" required placeholder="Enter your email" aria-label="Email address" />
          <Magnetic><button type="submit" className="fx-shine">Subscribe</button></Magnetic>
        </form>
      </section>
    </Reveal>
  );
}
