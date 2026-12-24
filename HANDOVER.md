# Axsem Softwares website: project handover

Written 24 December 2026. Read this whole file before changing anything.

## 1. The project in brief

- A marketing website for **Axsem Softwares Private Limited** (Lucknow), a rebuild of https://axsemsoftwares.com/ with a more modern, premium design.
- Frontend only, static content. No backend, database, admin panel, CMS or API.
- Project folder: `C:\codeing_folder\officework\axsem-webapp\client`
- **Not a git repository.** There is no history or undo. Consider `git init` before big changes.
- Environment: Windows 11, VS Code, Node 22.

Run these inside `client/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:5173 |
| `npm run build` | Production build into `dist/` |
| `npm run lint` | oxlint (currently clean) |
| `npm run preview` | Serve the built site |

The owner runs the dev server from VS Code. An assistant should not start or stop anything on port 5173. For its own tests, use `npx vite preview --port 4180 --strictPort` after a build, and stop it afterwards.

## 2. Original requirements (from the owner)

- Build **only** Home, About Company, Our Journey and Our Team, connected by navbar and routing.
- Premium agency look: gradients, glassmorphism, subtle shadows, hover effects, a distinct identity per section inside one design system.
- Fully responsive (desktop, laptop, tablet, mobile), no horizontal scrolling or overlap.
- Use the installed packages where they fit. GSAP for complex scroll effects, Motion for UI animation, SplitType for text. Do not stack two animation libraries on one element.
- Keep the **existing company logo**. Do not replace or redesign it.
- **No remote image URLs.** All images are local files.
- Use the provided founder photo for the founder only, never for another team member.
- **Do not invent factual claims** about real employees.
- Reusable, well organised components. No broken imports, no unnecessary packages.
- Respect reduced-motion settings, lazy load, clean up animations and listeners.
- Do not remove or change existing functionality without need.
- Actually test before saying something works.

## 3. Later requests and decisions

1. Menu, footer and content must use the **same names and text as the live website**. The owner objected to headings the assistant had invented. If live content cannot be read, ask for screenshots.
2. **SEO is not needed.** `react-helmet-async` and all its code were removed. `index.html` has one static title.
3. Use the installed packages more for visual effect, starting with Home. Done.
4. Asked whether to add the same effects to the About pages, the owner said **"Not now"**.
5. Animate the four highlight boxes on Home. Done (`HighlightList.jsx`).
6. Refreshing a page, or clicking the current page's link, must return to the top, on all pages, with a smooth animated glide. Done.
7. The owner writes in informal English. Short, plain answers work best.

## 4. Structure

```
axsem-webapp/
  .claude/launch.json
  client/
    index.html            title, favicon, Google Fonts
    public/brand/         axsem-logo-full.jpg, logo-192.png, logo-64.png
    src/
      main.jsx            BrowserRouter, MotionConfig, Swiper CSS
      App.jsx             routes, lazy pages, page transitions, shared layout
      index.css           design tokens and utilities
      pages/              Home, Company, Journey, Team
      components/
        layout/           TopBar, Navbar, DesktopMenu, MobileMenu, Footer, FloatingActions, SiteLink
        sections/home/    Hero, Intro, HighlightList, Services, Expertise, Products, Pricing,
                          TeamPreview, Projects, Clients, Faq, WhyUs, Journal
        sections/shared/  PageHero, TechOrbit, CtaSection, Values
        sections/company/ Message
        sections/journey/ Timeline
        sections/team/    TeamGrid
        ui/               Button, Reveal, RevealImage, SplitHeading, SectionHeading, StatGrid,
                          Marquee, SocialIcon, TiltCard, Magnetic, RotatingWords,
                          ScrollHighlight, ScrollProgress
        effects/          Aurora (OGL), ParticleField (tsParticles), OrbitBadge (Lottie)
      data/               nav, site, home, about, journey, team, pricing, faq
      hooks/              useSmoothScroll
      lib/                cn, menu, prefersReducedMotion
      assets/images/      founder photo, SVG illustrations, orbit.json
```

All page text lives in `src/data/` (plus some headings in the page and section files), so a future CMS or API can replace those files.

## 5. Pages

| Route | File | Contents |
| --- | --- | --- |
| `/` | `pages/Home.jsx` | Hero, Intro, Values, call to action, Services, Expertise, Products, Pricing, Team preview, Projects, Clients, FAQ, Why us, Blog teasers |
| `/about/company` | `pages/Company.jsx` | "A Message From Our Founder": message to clients (with photo), message to team. Menu label: **CEO and Founder** |
| `/about/journey` | `pages/Journey.jsx` | Header and 3-milestone timeline |
| `/about/team` | `pages/Team.jsx` | Header, team stats, department filter, team cards, careers banner |

`/about/journay` (the live site's spelling) redirects to `/about/journey`. Unknown paths redirect to `/`.

**Links to unbuilt pages open the live website.** This is set in `data/nav.js`: only paths in the `local` map are internal. To add a page: create it in `pages/`, add a lazy route in `App.jsx`, and add its path to `local`. `menu.js` then highlights it, and `SiteLink` uses the router.

## 6. Packages

React 19, Vite 8, Tailwind CSS 4 (configured in `index.css`, no config file), react-router-dom 7.

| Package | Used for |
| --- | --- |
| `motion` | Page transitions, menus, reveals, tilt, magnetic buttons, rotating words, highlight cards, scroll progress |
| `gsap` + ScrollTrigger | Heading reveals, scroll highlight, process line, timeline, TechOrbit |
| `lenis` | Smooth scrolling and the glide to top |
| `split-type` | SplitHeading, ScrollHighlight |
| `@formkit/auto-animate` | Mobile menu, tech tabs, products, FAQ, team filter |
| `react-intersection-observer` | RevealImage, StatGrid |
| `@tsparticles/*` | Home header dots that link to the cursor |
| `ogl` | Aurora background (Hero, Expertise) |
| `lottie-react` | Rings in the call-to-action banner |
| `swiper` | 3D coverflow carousel of projects |
| `react-countup` | Counters |
| `canvas-confetti`, `sonner` | "Start a project" click |
| `lucide-react` | Icons |
| `clsx`, `tailwind-merge` | `cn()` helper |

Nothing installed is unused. `@tsparticles/engine` and `oxlint` and the `@types` packages are used indirectly.

## 7. Design system

| Token | Value |
| --- | --- |
| `brand` (orange) | `#f05a28` |
| `ember` (red) | `#e63b2a` |
| `violet` | `#6b3fa0` |
| `indigo-brand` | `#3d3d9e` |
| `ink` (dark) | `#14122b` |
| `muted` (body text) | `#5a5a7a` |
| `mist` (light background) | `#f6f5fc` |

- Fonts: **Sora** for headings (`font-display`), **Plus Jakarta Sans** for body, from Google Fonts.
- Utilities: `container-x` (max width 7xl), `glass`, `card`, `dot-grid`, `.text-gradient` (also covers SplitType characters).
- Common shapes: pill buttons (`Button` variants `primary`, `ghost`, `outline`), cards with `rounded-2xl` to `rounded-[2rem]`, soft coloured shadows.
- Desktop menu shows from `xl`; below that the mobile menu is used.

## 8. Animations

- **Every page:** fade and slide transitions, scroll progress bar, smooth scrolling, animated headings, reveals.
- **Home:** particle and aurora header, changing "We craft ..." line, tilting code window with floating badges, magnetic buttons, word-by-word highlight, four highlight boxes (spring entrance, spinning icons, circling gradient border, hover fill), 3D tilt service cards, filling process line, two marquees, looping project carousel.
- **About pages:** header orbit graphic, message reveals, animated timeline, filterable team grid with image hover.
- **Reduced motion:** Lenis is off and most animation is reduced.

### Return-to-top behaviour (`hooks/useSmoothScroll.js`)

- On `pagehide` the scroll position is saved in `sessionStorage`. After a reload the page is put back there, then glides to the top (1.6 s ease in and out). Any wheel, touch, key or click cancels it.
- Clicking the current page's link creates a new router location with the same path; `App.jsx` sees this and glides up.
- Changing page jumps to the top after the exit animation.
- **Keep** `ScrollTrigger.clearScrollMemory("manual")`. Setting `history.scrollRestoration` directly does not work, because ScrollTrigger restores the browser default. That was the cause of an earlier bug where refresh jumped to the wrong place.
- **Keep** `gsap.ticker.lagSmoothing(0)`, or slow frames stretch the glide out.
- The restore step waits for `main section` to exist, because the footer alone can make the page tall enough too early.

## 9. Features completed

- Four pages, routing, top contact bar, dropdown menus, mobile accordion menu, footer with link columns and contact cards.
- Floating WhatsApp, call and back-to-top buttons.
- Technology tabs, product list, pricing tabs, FAQ, team filter.
- All of the animations above.

## 10. Testing status

Tested in headless Edge at phone, tablet and desktop widths.

- Build and lint pass.
- No horizontal overflow, broken images or console errors in the last full runs.
- Menus, filter, tabs, FAQ and redirects worked.
- Return to top: refresh ends at the top on all four pages (desktop, final version). Link clicks end at the top on desktop and phone sizes.

**Not tested:** real phones, Safari, Firefox, the WhatsApp, phone and email links, and footer same-page links after the final scroll change. The team filter and similar controls were not re-tested after the latest changes.

## 11. Known issues

**Code**

- The main JavaScript file is about 612 KB (207 KB compressed), so the build warns. Splitting vendor chunks would fix it.
- Home may be heavy on weak devices. Headless test frame rates were low on Home (about 10) and Company (about 16) against 50 to 60 on the other pages. Headless mode has no real graphics card, so check on a real laptop and phone before optimising.
- Some counters briefly showed "0+" on a cold first load in automated tests.
- Leftover unused files: `src/App.css`, `src/assets/images/avatar-5.svg`, `avatar-6.svg`, `public/icons.svg`.
- `client/README.md` is still the Vite template.
- The footer uses `/products/ngo` and the menu `/products/ngo-management`. Check which the live site really uses.
- Hosting must send all routes to `index.html`, or refreshing `/about/team` gives "not found".

**Content to confirm with the owner** (these conflict on the live site too)

- Start year appears as 2020, 2024 and 2025.
- Project counts appear as 50+, 300+, 450+ and 500+; client counts and years of experience also differ.
- The TripAxis milestone is dated June 2026, but its text says it launched in June 2021.
- The live team page names a different "Founder & CEO"; Suraj Kumar is used here. The other four members (Priya Nair, Rohan Gupta, Sarah Johnson, Mike Chen) look like sample data.
- Only one client testimonial was available in full, so only that one is shown.

**Placeholders**

- Team avatars, team photo, project covers and blog images are illustrations. Real files are needed from the owner.
- Certifications are shown as text, not badges.

**Not built:** inquiry popup, AI chat, dark mode toggle (all on the live site).

## 12. Remaining tasks

**Waiting for the owner's answer.** They asked why other pages open the old hosted site. The reply was that only four pages exist, and offered:

1. A "Coming soon" page for unbuilt links, so visitors stay on the new site.
2. Building the missing pages group by group, starting with the 8 Services pages on one shared template, with text from the live site.

The suggestion was to do both. No choice has been made yet.

**Unbuilt pages (about 46):** Services (8), Products (11), Portfolio (2), Packages (11), Blogs, Contact, Growth Hub (7), and Careers, Testimonials, Privacy, Terms, Sitemap. The original brief excluded them, so build them only when asked.

**Possible later work:** effects on the About pages, real photos, a contact form ("Start a project" currently opens WhatsApp), bundle splitting, device testing, git setup, deployment.
