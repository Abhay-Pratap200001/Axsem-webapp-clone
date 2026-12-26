import analytics from "../../../assets/images/analytics.svg";
import avatar from "../../../assets/images/project-avatar.svg";
import bharat from "../../../assets/images/project-bharat.svg";
import code from "../../../assets/images/code.svg";
import design from "../../../assets/images/design.svg";
import designFlick from "../../../assets/images/project-design-flick.svg";
import founding from "../../../assets/images/founding.svg";
import growth from "../../../assets/images/growth.svg";
import mobile from "../../../assets/images/mobile.svg";
import omaxe from "../../../assets/images/project-omaxe.svg";
import teamCollab from "../../../assets/images/team-collab.svg";
import travel from "../../../assets/images/travel.svg";
import workspace from "../../../assets/images/workspace.svg";

/** Cover pictures by project title. Replace with real screenshots when there are some. */
export const projectImages = {
  "Design Flick Studio": designFlick,
  "Omaxe Group": omaxe,
  "Bharat Bhagya Vidhata": bharat,
  "Avatar Sewa Sansthan": avatar,
  "VS Legal Associates": workspace,
  "Expert Indians": mobile,
  "Royal Group": teamCollab,
  "Simply India Holidays Tour & Travels": travel,
  "Sky Vision Group Consultancy": growth,
  "The Soul Code Astrologer": design,
  "Holy Home Convent School": founding,
  "RetailFlow ERP": analytics,
};

// Two titles carry a suffix after a dash, so match on how the title begins.
export const coverFor = (title) => Object.entries(projectImages).find(([name]) => title.startsWith(name))?.[1] ?? code;
