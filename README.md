# Accredian Enterprise — Partial Clone

A pixel-faithful, fully responsive landing page clone of [enterprise.accredian.com](https://enterprise.accredian.com/), built with **Next.js 14 (App Router)**, **Tailwind CSS**, and a working lead-capture API.

---

##  Live Demo

> **Vercel URL:** _(https://accredian-enterprise-second.vercel.app/)_

---

##  Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Fonts | Google Fonts (Inter + Plus Jakarta Sans) |
| API | Next.js Route Handlers (`/api/leads`) |
| Deployment | Vercel |

---

##  Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.ts        # Lead capture API (POST + GET)
│   ├── globals.css             # Global styles + Tailwind
│   ├── layout.tsx              # Root layout with fonts & metadata
│   └── page.tsx                # Main landing page
├── components/
│   ├── Navbar.tsx              # Sticky, scroll-aware navigation
│   ├── Hero.tsx                # Hero section with stats + visual card
│   ├── Partners.tsx            # Partner institution logos strip
│   ├── Features.tsx            # 8-feature grid with hover effects
│   ├── HowItWorks.tsx          # 4-step process section
│   ├── StatsStrip.tsx          # Metrics/proof section
│   ├── Testimonials.tsx        # Customer quote cards
│   ├── ContactForm.tsx         # Lead capture form with validation
│   └── Footer.tsx              # Site footer with links
├── public/                     # Static assets
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

##  Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/accredian-enterprise.git
cd accredian-enterprise

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

##  Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

Or connect your GitHub repo directly at [vercel.com](https://vercel.com) for automatic deployments on push.

---

##  API Reference

### `POST /api/leads`
Captures a lead from the contact form.

**Request Body:**
```json
{
  "name": "Rahul Mehta",
  "email": "rahul@company.com",
  "company": "Acme Corp",
  "phone": "+91 98765 43210",
  "teamSize": "201-500",
  "message": "Looking to upskill our data team"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Lead captured successfully.",
  "id": "1714200000000"
}
```

### `GET /api/leads`
Returns all captured leads (for debug/admin use — protect with auth in production).

---

##  Approach Taken

1. **Reference Analysis** — Fetched and analyzed the live enterprise.accredian.com site to identify all sections, content hierarchy, and key features.
2. **Component Architecture** — Built each page section as an independent, reusable React component with clear separation of concerns.
3. **Design System** — Defined a consistent color palette (primary blue `#1a56db`, accent yellow `#f59e0b`) and typography scale using Tailwind CSS variables.
4. **Mobile-First Responsive** — All components use Tailwind responsive prefixes (`sm:`, `lg:`) ensuring a seamless experience on all screen sizes.
5. **API Integration** — Built a real Next.js Route Handler for lead capture with server-side validation, replacing the need for a third-party form service.
6. **Performance** — Used Next.js built-in font optimization (Google Fonts via `next/font`), no unnecessary client components, and minimal JS bundle.

### Sections Built
- ✅ Sticky responsive Navbar (transparent → solid on scroll)
- ✅ Hero with stats, floating UI cards, and animated badges
- ✅ Partner institutions strip (IITs, IIMs, XLRI, etc.)
- ✅ 8-feature grid with hover effects
- ✅ 4-step "How It Works" process
- ✅ Metrics/proof stats section
- ✅ 3-card testimonials section
- ✅ Lead capture form with client + server validation *(Bonus)*
- ✅ Next.js API route to store leads *(Bonus)*
- ✅ Full site footer with links

---

##  AI Usage Explanation

AI tools (Claude) were used during development in the following ways:

| Area | AI Contribution | Manual Refinement |
|---|---|---|
| Component scaffolding | Generated initial JSX structure and Tailwind class names | Tweaked spacing, color choices, hover effects |
| Content copy | Drafted feature descriptions and testimonial text from reference site | Verified accuracy against actual enterprise.accredian.com content |
| API route | Generated boilerplate POST/GET handler with validation | Added proper error handling, in-memory mock store |
| Responsive layout | Suggested grid breakpoints and flex patterns | Tested on real viewports, adjusted for edge cases |
| Type definitions | Generated TypeScript interfaces | Ensured all props are strictly typed |

**What I modified manually:**
- Fine-tuned color palette to match the Accredian brand identity
- Adjusted animation timings and transition easing
- Restructured the hero card component for better visual hierarchy
- Added the wave SVG divider between hero and content sections
- Validated the form UX flow and error state messaging

---

##  Improvements With More Time

1. **Real Database** — Swap in-memory leads store for a PostgreSQL/MongoDB database (e.g., Prisma + PlanetScale or MongoDB Atlas).
2. **Email Notifications** — Send confirmation email to the lead and alert to the sales team via Resend or Nodemailer.
3. **Authentication-Protected Admin** — Add a `/admin` dashboard with NextAuth.js to view, filter, and export all captured leads.
4. **Animations** — Add scroll-triggered reveal animations using Framer Motion or Intersection Observer for each section.
5. **Dark Mode** — Implement a theme toggle using Tailwind's dark mode and `next-themes`.
6. **i18n** — Add multi-language support for regional enterprise clients.
7. **Blog/CMS** — Integrate a headless CMS (Contentful or Sanity) for the resources section.
8. **SEO** — Add structured data (JSON-LD), OpenGraph images, and sitemap generation.
9. **Analytics** — Integrate Vercel Analytics or PostHog for conversion tracking.
10. **Testing** — Add Playwright E2E tests and Jest unit tests for form validation logic.

---

##  License

This project is a portfolio/assignment submission and is not affiliated with or endorsed by Accredian (FullStack Education Pvt. Ltd.).
