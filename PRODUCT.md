# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** Recruiters, hiring managers, and technical leads at software companies (local Ethiopian tech firms, remote-first startups, and international companies) evaluating Ashenafi for a full-time Software Engineer role. They spend 30–90 seconds on a first visit deciding whether to read further or close.

**Secondary:** Potential freelance/contract clients needing a full-stack or mobile engineer for a project. They are less technical, focus on past work and credibility signals.

## Product Purpose

A personal portfolio website that presents Ashenafi Bizuwork Gebreyohannes as a credible, hireable Full-Stack & Mobile Software Engineer. It surfaces his identity, featured projects (ERP systems, real-time backends, Flutter apps), technical skills, and experience in a way that earns a recruiter's trust and prompts them to reach out or download his CV. Success means a recruiter sends an email or downloads the CV.

## Positioning

A portfolio built by a software engineer who can ship production-grade full-stack ERP systems, real-time backends, and Flutter mobile apps — not just toy projects — demonstrated through interactive 3D architecture visualizations and real case studies with engineering decisions, not just screenshots.

## Operating Context

- Viewed on desktop (recruiters at desks) and mobile (quick checks between meetings)
- Dark mode and light mode both in use
- Visitors arrive from LinkedIn, GitHub, referrals, or job application links
- They compare it against 5–10 other portfolios in the same session
- The site is live at https://my-portofolio-five-pink.vercel.app
- Content managed via Sanity CMS at /studio
- Deployed on Vercel, GitHub repo: ashenafi2806/My_Portofolio

## Capabilities and Constraints

- Next.js 16.5 App Router, React 19, TypeScript, Tailwind CSS v4
- Framer Motion (motion v14) for all animations
- Three.js + React Three Fiber for 3D hero scene and ERP architecture viewer
- Sanity v6 CMS for all content (profile, projects, skills, experience, education, certificates)
- Resend for contact form email delivery
- GitHub GraphQL API for real contribution graph
- Cloudflare Turnstile for contact form bot protection
- Single accent color: emerald green (#047857 light / #10b981 dark)
- Fonts: Geist Sans (body) + JetBrains Mono (code/labels)
- prefers-reduced-motion respected everywhere
- WebGL gracefully degraded on low-end devices

## Brand Commitments

- Name: Ashenafi Bizuwork (displayed as "AB" monogram in navbar)
- Accent: emerald green — the single brand color, used for CTAs, active states, highlights
- Monospace font for all technical labels, metrics, and code-adjacent text
- Terminal/system aesthetic: labels like `system.focus`, `core :: service-cluster`
- Tone: direct, confident, technical but not intimidating

## Evidence on Hand

- 6 real shipped projects with case studies (Textile ERP, AlFerid, Social Spark, Org Platform, Flutter App, Medical ERP)
- 700+ algorithmic problems solved (LeetCode + Codeforces)
- 2 years professional experience (RedFox ICT Solutions, A2SV internship)
- Real profile photo uploaded to Sanity
- CV PDF uploaded to Sanity
- GitHub contribution graph (real data via API)
- Interactive 3D ERP architecture visualization (Three.js)

## Product Principles

1. **Show, don't just tell** — interactive 3D visualizations and real case studies over bullet lists
2. **Speed of trust** — recruiters decide in 30 seconds; the hero must earn attention immediately
3. **Technical credibility without jargon** — non-technical visitors (HR) can read it; technical visitors see depth
4. **Every interaction earns its weight** — animations and effects serve comprehension, not decoration
5. **Content-first** — Sanity CMS means copy is always current; the site never goes stale

## Accessibility & Inclusion

- prefers-reduced-motion: all animations disabled or reduced
- Keyboard navigation: full focus-ring system
- Screen reader: semantic HTML, ARIA roles on all interactive elements
- Color contrast: emerald on dark/light backgrounds meets WCAG AA
