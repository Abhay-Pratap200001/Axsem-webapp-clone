import founder from "../assets/images/founder-suraj-kumar.webp";
import a1 from "../assets/images/avatar-1.svg";
import a2 from "../assets/images/avatar-2.svg";
import a3 from "../assets/images/avatar-3.svg";
import a4 from "../assets/images/avatar-4.svg";

export const departments = ["All", "Leadership", "Engineering", "Design", "Marketing", "AI"];

export const teamStats = [
  { value: 15, suffix: "+", label: "Team Members" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 99, suffix: "+", label: "Client Satisfaction %" },
];

// Names, roles and quotes as shown on the live team page, except Leadership:
// the live page lists a different "Founder & CEO", so the real founder is used.
export const members = [
  { id: 1, name: "Suraj Kumar", role: "Founder & CEO", department: "Leadership", quote: "Your success is our success.", image: founder },
  { id: 2, name: "Priya Nair", role: "CTO", department: "Engineering", quote: "Clean code is not a luxury, it's a discipline.", image: a2 },
  { id: 3, name: "Rohan Gupta", role: "Lead Designer", department: "Design", quote: "Design is the silent ambassador of your brand.", image: a1 },
  { id: 4, name: "Sarah Johnson", role: "Senior Developer", department: "Engineering", quote: "Every bug is an opportunity to learn.", image: a3 },
  { id: 5, name: "Mike Chen", role: "Marketing Head", department: "Marketing", quote: "Data-driven marketing is the future.", image: a4 },
];
