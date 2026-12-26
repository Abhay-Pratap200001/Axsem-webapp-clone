import { useCallback, useState } from "react";
import App from "./App.jsx";
import LogoIntro from "./components/effects/LogoIntro.jsx";
import { prefersReducedMotion } from "./lib/prefersReducedMotion.js";

// The page is built only when the intro is ending, so that it animates in where it can be seen.
export default function Site() {
  const [ready, setReady] = useState(() => prefersReducedMotion());
  const reveal = useCallback(() => setReady(true), []);
  return (
    <>
      {ready && <App />}
      <LogoIntro onReveal={reveal} />
    </>
  );
}
