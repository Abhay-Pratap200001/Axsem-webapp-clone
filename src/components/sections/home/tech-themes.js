// One colour world per technology group, in the order of techGroups.
// Light backgrounds take dark text and dark ones take white, so words stay readable.
const onDark = { fg: "255 255 255", text: "#ffffff", from: "#ff8a5c", to: "#c9a2ff" };
const onLight = { fg: "20 18 43", text: "#14122b", from: "#c2410c", to: "#5b2d91" };

export const themes = [
  { bg: "#0b2a4f", tone: "dark", ...onDark }, // Frontend: deep blue
  { bg: "#07382f", tone: "dark", ...onDark }, // Backend & Data: deep green
  { bg: "#e4f2ff", tone: "light", ...onLight }, // Mobile: pale sky
  { bg: "#fff0dc", tone: "light", ...onLight }, // Cloud: warm cream
  { bg: "#2b0f47", tone: "dark", ...onDark }, // APIs: deep plum
];
