// Real technology marks (react-icons) with a colour that reads on the dark panel.
import { FaAws } from "react-icons/fa6";
import { SiDocker, SiFlutter, SiGooglecloud, SiGraphql, SiKubernetes, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact } from "react-icons/si";
import { TbApi, TbPlugConnected } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";

/** name → [icon, colour, the way it moves] */
export const techIcons = {
  React: [SiReact, "#38bdf8", "spin"],
  "Next.js": [SiNextdotjs, "#f1f5f9", "float"],
  "Node.js": [SiNodedotjs, "#4ade80", "float"],
  Python: [SiPython, "#facc15", "sway"],
  MongoDB: [SiMongodb, "#34d399", "sway"],
  PostgreSQL: [SiPostgresql, "#60a5fa", "float"],
  Flutter: [SiFlutter, "#22d3ee", "float"],
  "React Native": [SiReact, "#38bdf8", "spin"],
  AWS: [FaAws, "#fb923c", "sway"],
  GCP: [SiGooglecloud, "#f87171", "float"],
  Azure: [VscAzure, "#3b9cf6", "float"],
  Docker: [SiDocker, "#38bdf8", "sway"],
  Kubernetes: [SiKubernetes, "#818cf8", "spin"],
  REST: [TbApi, "#f472b6", "beat"],
  GraphQL: [SiGraphql, "#e879f9", "spin"],
  "API integrations": [TbPlugConnected, "#fbbf24", "beat"],
};
