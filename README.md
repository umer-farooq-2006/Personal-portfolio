# Umer Farooq — Personal Portfolio

A multi-page personal portfolio website for **Umer Farooq**, Software Engineer and Full-Stack Developer based in Karachi, Pakistan. Built with vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)** — no frameworks, no bundlers — and designed for recruiters, hiring managers, and collaborators who need a fast, accessible overview of background, skills, and experience.

**Live site:** [https://personal-portfolio-alpha-blush-61.vercel.app/](https://personal-portfolio-alpha-blush-61.vercel.app/)

---

## Overview

This portfolio presents professional identity through a clear content hierarchy:

| Page | Purpose |
|------|---------|
| `index.html` | Home — hero, and previews of bio, skills, experience, and contact |
| `bio.html` | Full about section, interests, and call-to-action |
| `skills.html` | Frontend, backend, tools, and professional skills |
| `experience.html` | Work history, achievements, education |
| `contact.html` | Email, LinkedIn, GitHub, and location |
| `404.html` | Custom not-found page |

The project follows **Spec-Driven Development** (Specify / Spec Kit + Qwen), with written specs, plans, and tasks under `specs/` and project principles in `.specify/memory/constitution.md`.

---

## Features

- **Multi-page navigation** with brand header, mobile menu, and consistent footer
- **Responsive, mobile-first layout** (breakpoints from ~480px through 1536px+)
- **Design-token CSS** — colors, spacing (8px grid), typography, shadows, and motion in `css/variables.css`
- **Accessibility-minded UI** — semantic landmarks, skip link, ARIA on controls, focus styles, `prefers-reduced-motion` respect
- **Scroll interactions** — reveal-on-scroll, header scroll state, subtle hero parallax (disabled when reduced motion is preferred)
- **SEO basics** — meta description, Open Graph / Twitter cards, JSON-LD Person schema
- **SVG icon sprite** — LinkedIn, GitHub, email, and UI icons without external icon libraries
- **Custom 404 page** for broken or unknown routes
- **Zero build step** — open locally or deploy static files directly

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Markup | HTML5 (semantic structure) |
| Styling | CSS3 — custom properties, Flexbox/Grid, BEM-style class naming |
| Script | Vanilla JavaScript (ES6+), Intersection Observer, `requestAnimationFrame` |
| Hosting | Static hosting (Vercel) |
| Version control | Git & GitHub |
| Process | Spec-Driven Development (Specify + Qwen) |

**Principles (constitution):** simplicity first, responsive design, WCAG 2.1 AA aims, performance budget (target &lt;3s on 3G, &lt;500KB page weight), content-first structure, professional aesthetics.

---

## Project Structure

```text
Personal-portfolio/
├── index.html              # Home / landing
├── bio.html                # About
├── skills.html             # Skills & expertise
├── experience.html         # Experience & education
├── contact.html            # Contact & social links
├── 404.html                # Not found
├── css/
│   ├── variables.css       # Design tokens
│   ├── reset.css           # Base reset
│   ├── layout.css          # Page layout, header, footer, hero
│   ├── components.css      # Buttons, cards, forms, sections
│   ├── responsive.css      # Media queries
│   └── accessibility.css   # Focus, skip-link, a11y helpers
├── js/
│   ├── main.js             # Nav, smooth scroll, reveal, parallax
│   └── navigation.js       # Extended nav / keyboard helpers
├── assets/
│   ├── images/             # Profile and media assets
│   └── icons/              # Favicon and related icons
├── specs/                  # Feature specs, plans, tasks, research
├── history/prompts/        # Spec-kit prompt history records
├── .specify/               # Constitution, templates
├── QWEN.md                 # Agent / SDD rules
└── README.md
```

---

## Getting Started

### Prerequisites

- A modern browser (Chrome, Firefox, Edge, or Safari)
- Optional: a local static server (recommended for accurate relative paths and routing)

### Run locally

Clone the repository:

```bash
git clone https://github.com/umer-farooq-2006/Personal-portfolio.git
cd Personal-portfolio
```

**Option A — open files directly**

Open `index.html` in your browser.

**Option B — local static server** (recommended)

```bash
# Python 3
python -m http.server 5500

# Or Node (if npx is available)
npx serve .
```

Then visit `http://localhost:5500` (or the port your tool prints).

No `npm install` is required for the site itself. The repo has no runtime Node dependencies.

---

## Pages & Content Snapshot

- **Role:** Software Engineer · Full-Stack Developer · Problem Solver  
- **Location:** Karachi, Pakistan  
- **Education:** Bachelor of Software Engineering — Virtual University of Pakistan (undergraduate from 2025)  
- **Skills highlight:** HTML5, CSS3, JavaScript, Next.js, Tailwind CSS, TypeScript, Python, C++, Git/GitHub, accessibility, responsive design  
- **Experience:** Self projects (Front-End), IT training academic projects, Web Development Intern at NayaQadam  

### Contact

| Channel | Link |
|---------|------|
| Email | [umerfarooq13000@gmail.com](mailto:umerfarooq13000@gmail.com) |
| LinkedIn | [umer-farooq-0a60992b6](https://www.linkedin.com/in/umer-farooq-0a60992b6) |
| GitHub | [umer-farooq-2006](https://github.com/umer-farooq-2006) |

---

## Architecture Notes

### CSS

Styles are split by concern and loaded in a fixed order on each page:

1. `variables.css` → tokens  
2. `reset.css` → normalize  
3. `layout.css` → structure  
4. `components.css` → UI pieces  
5. `responsive.css` → breakpoints  
6. `accessibility.css` → a11y enhancements  

Theming is driven by CSS custom properties (primary blue, accent amber, slate neutrals, spacing scale, shadow system).

### JavaScript

`js/main.js` (loaded with `defer`) initializes:

- Mobile nav toggle and `aria-expanded` updates  
- Smooth scrolling fallback for older browsers  
- Scroll-reveal via Intersection Observer  
- Header scrolled state  
- Subtle hero parallax (skipped when `prefers-reduced-motion: reduce`)

`js/navigation.js` adds deeper keyboard and mobile-menu behavior and can be included where needed.

### Accessibility & SEO

- Skip-to-content link, landmark roles, labeled navigation  
- Meaningful `alt` text on profile imagery  
- Meta tags and structured data for search / social previews  
- Touch-friendly targets and keyboard-friendly controls as design goals in the constitution  

---

## Deployment

The site is static and deploys cleanly to any static host.

**Current production:** [Vercel](https://personal-portfolio-alpha-blush-61.vercel.app/)

Typical Vercel flow:

1. Import the GitHub repository in the Vercel dashboard  
2. Framework preset: **Other** (static)  
3. Output / root: project root (no build command)  
4. Deploy  

Alternatives: Netlify, GitHub Pages, Cloudflare Pages — same static root.

For SPA-style 404 handling on Vercel/Netlify, map unknown routes to `404.html` if your host does not do that by default.

---

## Development Approach

Built with **Spec-Driven Development**:

1. **Constitution** — non-negotiable principles (simplicity, responsive, a11y, performance)  
2. **Specify** — user stories and acceptance criteria (`specs/001-portfolio-website/`, redesign specs)  
3. **Plan & tasks** — implementation breakdown  
4. **Implement** — HTML/CSS/JS aligned to the specs  

Agent and workflow docs live in `QWEN.md` and `.specify/`.

---

## Browser Support

Targets current evergreen browsers. Progressive enhancement: content and basic navigation remain usable if JavaScript is limited or disabled.

---

## Customization

To adapt this portfolio for yourself:

1. Update name, role, and copy in all HTML pages  
2. Replace profile image under `assets/images/`  
3. Point social links and email to your accounts  
4. Adjust design tokens in `css/variables.css`  
5. Refresh Open Graph / Twitter / JSON-LD meta tags with your URL and image  

---

## License

This project is provided for **learning and personal reference**. All rights reserved by Umer Farooq unless otherwise noted. Ask before reusing substantial design or content commercially.

---

## Author

**Umer Farooq**  
Software Engineer · Full-Stack Developer · Problem Solver  
Karachi, Pakistan  

[Portfolio](https://personal-portfolio-alpha-blush-61.vercel.app/) · [GitHub](https://github.com/umer-farooq-2006) · [LinkedIn](https://www.linkedin.com/in/umer-farooq-0a60992b6) · [Email](mailto:umerfarooq13000@gmail.com)
