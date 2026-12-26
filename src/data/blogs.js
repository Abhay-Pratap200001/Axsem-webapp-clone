import analytics from "../assets/images/analytics.svg";
import cloud from "../assets/images/cloud.svg";
import code from "../assets/images/code.svg";
import design from "../assets/images/design.svg";
import growth from "../assets/images/growth.svg";
import mobile from "../assets/images/mobile.svg";
import team from "../assets/images/team-collab.svg";
import travel from "../assets/images/travel.svg";
import workspace from "../assets/images/workspace.svg";

export const categories = ["All", "Technology", "Design", "Business", "Development", "Marketing"];

// Listed on axsemsoftwares.com/blogs. Their text is copied from the live article pages.
const live = (slug, title, excerpt, date, image, path, sections = []) => ({ slug, title, excerpt, date, image, path, sections, category: "General", minutes: 5, author: "Axsem Team" });

// The live site shows this same text under both of the articles that open.
const website = [
  ["We Provide Professional Website Development Services", ["In today’s digital age, your website is often the first impression your business makes. At Axsem Softwares Private Limited, we understand the importance of creating a website that is not only visually appealing but also functional, responsive, and results-driven. That’s why we offer professional website development services tailored to meet the unique needs of your business."]],
  ["Why a Professional Website Matters", ["A professionally developed website does more than just look good. It:"], ["Builds credibility with your audience", "Improves user experience (UX)", "Boosts SEO performance", "Supports lead generation and conversions", "Reflects your brand’s identity"], [
    "Whether you're a startup, a growing brand, or an established business, having a robust online presence is essential to stand out in the competitive market.",
    "At Axsem Softwares Private Limited, we offer a comprehensive range of website development services to help your business stand out online. Our offerings include custom website design that reflects your unique brand identity, responsive development for seamless performance across all devices, and robust e-commerce solutions tailored for both small shops and large-scale platforms. We also specialize in CMS integration with systems like WordPress and Joomla, empowering you to manage your content with ease. With SEO-friendly architecture built into every project, your site will be optimized for better visibility on search engines. Plus, our ongoing support and maintenance ensure your website remains secure, updated, and performing at its best.",
  ]],
];

// DEMO articles: sample writing to show the layout. Replace or remove before launch.
const demo = (slug, category, title, excerpt, date, minutes, image, parts) => ({ slug, category, title, excerpt, date, minutes, image, sections: parts.map(([heading, text]) => [heading, [text]]), author: "Axsem Team", demo: true });

export const posts = [
  live("impact-of-ui-ux-design", "The Impact of UI/UX Design: Creating Seamless and Engaging User Experiences", "Improve user experience with intuitive, engaging, and seamless UI/UX design.", "Aug 20, 2026", design, "/blog-detail/the-impact-of-ui/ux-design:-creating-seamless-and-engaging-user-experiences"),
  live("seamless-software-performance", "Best Practices for Ensuring Seamless Software Performance", "It is a long established fact that a reader will be distracted by the readable content.", "Aug 18, 2026", code, "/blog-detail/best-practices-for-ensuring-seamless-software-performance", website),
  live("art-of-graphic-design", "The Art of Graphic Design: Transforming Brands with Creativity and Innovation", "Enhance brand identity with stunning, creative, and impactful graphic designs", "Aug 18, 2026", workspace, "/blog-detail/the-art-of-graphic-design:-transforming-brands-with-creativity-and-innovation", website),
  demo("choosing-a-tech-stack", "Technology", "How to Choose a Tech Stack for Your Next Product", "A simple way to compare tools without getting lost in trends.", "Dec 18, 2026", 4, cloud, [
    ["Start with the problem", "List what the product must do in its first year. A tool is only a good choice if it makes those jobs easier, so write the jobs down before comparing names."],
    ["Think about the team", "A familiar tool that your team can debug at midnight often beats a newer one that nobody knows well. Hiring and training are part of the cost."],
    ["Keep the exit open", "Prefer tools with clear documentation and standard data formats. If you outgrow one, moving should be work, not a rewrite of everything."],
  ]),
  demo("five-habits-of-clear-interfaces", "Design", "Five Habits of Clear Interfaces", "Small design choices that help people finish what they came to do.", "Dec 12, 2026", 3, mobile, [
    ["One main action", "Give each screen one obvious next step. Other choices can stay, but they should look quieter than the main one."],
    ["Plain words", "Name buttons after what happens when you press them. Save, Send and Delete are easier to trust than clever phrases."],
    ["Show what changed", "After an action, confirm it where the person is looking. A short message is enough if it says what happened and what to do next."],
  ]),
  demo("before-you-automate", "Business", "Before You Automate, Write the Process Down", "Automation works best on a process that people already understand.", "Dec 05, 2026", 4, team, [
    ["Describe it in steps", "Write who does what, in what order, and what they need to start. Gaps show up quickly once the steps are on one page."],
    ["Remove before you add", "Ask which steps exist only out of habit. Automating a step that is not needed just makes it happen faster."],
    ["Measure one thing", "Pick a single number, such as hours spent each week, and note it before you change anything. It tells you whether the work paid off."],
  ]),
  demo("faster-pages-checklist", "Development", "A Short Checklist for Faster Web Pages", "Practical checks to run before you ship a page.", "Nov 28, 2026", 5, analytics, [
    ["Weigh the images", "Serve pictures at the size they are shown and in a modern format. Images are often the heaviest part of a page."],
    ["Load what is needed", "Split code so visitors download only the page they opened. Load the rest when they ask for it."],
    ["Test on a real phone", "A fast laptop hides problems. Try the page on a mid-range phone and a slow connection before calling it done."],
  ]),
  demo("content-that-answers", "Marketing", "Write Content That Answers Real Questions", "Turn the questions customers already ask into useful pages.", "Nov 20, 2026", 3, growth, [
    ["Collect the questions", "Look through calls, emails and chat messages. The wording people use is the wording they will search for."],
    ["Answer first", "Put the answer near the top, then explain. Readers who want detail will keep going."],
    ["Keep it current", "Set a date to review each page. An old answer can do more harm than no answer."],
  ]),
  demo("planning-a-mobile-app", "Development", "Planning a Mobile App: What to Decide First", "Four early decisions that shape cost and timelines.", "Nov 14, 2026", 4, travel, [
    ["Who it is for", "Describe the first group of users and the one task they need most. Everything else can wait for a later release."],
    ["Which phones", "Decide whether you need Android, iOS or both at the start. It affects the tools, the testing and the budget."],
    ["Offline or online", "If people will use the app with a weak signal, plan for it now. Adding offline support later is much harder."],
  ]),
];
