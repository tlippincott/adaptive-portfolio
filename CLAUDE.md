<!-- GSD:project-start source:PROJECT.md -->
## Project

**Adaptive Portfolio**

A static-first portfolio website with an identity chooser landing page. Recruiters and hiring managers select which professional role they're evaluating — Help Desk, Implementation Specialist, Software Engineer, or Software Analyst — and are routed into a tailored view that presents the same underlying work reframed for that role, with role-specific skills, project positioning, and a downloadable resume.

**Core Value:** A single portfolio that speaks directly to each recruiter's specific hiring context — the same professional history positioned for four distinct roles.

### Constraints

- **Static-first**: No runtime server — output must be deployable as static files
- **Tech stack**: JavaScript framework preferred (Astro recommended for static output and zero-JS-by-default philosophy); open to alternatives
- **Hosting**: Hostinger existing option; Vercel or Netlify preferred for JS framework workflows (auto-deploy, preview URLs)
- **Content**: Real content available for one identity at launch; other identities launch as placeholders until filled
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
### Core Framework
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Astro | 6.3.x (current stable) | Static site generator, page routing, component authoring | Zero JS by default, file-based routing generates pre-rendered HTML pages per role, View Transitions for smooth identity-switch navigation, deploys to any static host as plain files. Directly matches the project constraint of static-first with no runtime server. |
| TypeScript | bundled with Astro | Type safety across component props and role data | Astro has first-class TypeScript support. Role data (4 identities) is a structured data contract — typing it prevents silent mismatches across pages. |
### CSS
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Tailwind CSS | 4.3.x (current stable) | Utility-first styling | v4 is now CSS-first (no tailwind.config.js — configure via `@theme` in CSS). Zero-config content detection. Builds are 5x faster than v3. Enables bold, distinctive visual design through direct utility composition without naming CSS classes for single-use styles. Native CSS custom properties for all theme tokens. |
### State Management (Identity Chooser)
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| nanostores | 1.3.x | Persist selected role identity across page navigation | Sub-1 KB, zero dependencies, framework-agnostic. Pairs with `@nanostores/persistent` to sync selected role to localStorage so returning visitors land on their last-viewed identity. Official Astro docs recommend nanostores for cross-island state sharing. |
| @nanostores/persistent | latest | Persist role selection to localStorage | Synchronizes the identity atom to localStorage automatically. Used to preserve role context across View Transitions and on return visits. |
### Supporting Libraries
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Astro `ClientRouter` (built-in) | included in Astro 6 | View Transitions / SPA-like navigation | Add to the root layout to enable smooth animated transitions when navigating between role pages. Prevents full page reloads on identity switch. |
| @fontsource packages | latest | Self-hosted web fonts | Use when a distinctive font is chosen. Self-hosting avoids GDPR/privacy concerns from Google Fonts and eliminates a render-blocking third-party request. |
## Alternatives Considered
| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Framework | Astro 6 | Next.js 15 | Mandatory React runtime ships even with `output: 'export'` static mode (~87 KB min JS per page). No native View Transitions. Static export disables API Routes, so none of Next's server features are available anyway — you pay the framework cost for zero framework benefit. |
| Framework | Astro 6 | Eleventy 3.0 | No built-in type-safe content collections, no View Transitions, templating is Nunjucks/Liquid/Handlebars by default (not component-based). The structured 4-identity data model benefits from typed schemas Eleventy doesn't provide out of the box. |
| Framework | Astro 6 | Plain HTML/CSS/JS | No shared layouts, no component reuse, Tailwind pipeline requires build tooling anyway, 4-role pattern would require manual file duplication. Equivalent build complexity for significantly worse developer experience. |
| CSS | Tailwind v4 | CSS Modules | Good isolation, but naming overhead for decorative one-off styles is high. No utility layer means more context switching. Viable if Tailwind classes in markup feel verbose. |
| CSS | Tailwind v4 | vanilla CSS + custom properties | Valid for a small project but lacks the utility layer. With one developer building 4-identity views, the iteration speed benefit of Tailwind is meaningful. |
| State | nanostores | URL state (role in URL param) | URL state (`?role=engineer`) would require JavaScript to read the param on every page load and dynamically swap content — that is a client-rendered pattern and contradicts the static-first model. Pre-rendered per-role pages (`/role/software-engineer`) are the static approach. nanostores just handles the persistence and active-state UI on top. |
| State | nanostores | React/Zustand | Astro pages are not React apps. Pulling in a React state library for a lightweight identity picker is massively over-engineered. nanostores works across any framework Astro uses. |
## Deployment Options
### Option A: Vercel (Recommended for active development)
- Connect GitHub repo; Vercel auto-detects Astro and pre-fills build settings.
- Build command: `astro build`
- Output directory: `dist`
- Zero configuration required for a fully static Astro site.
- Preview deployments on every pull request / branch push — useful for testing each identity view.
- Free tier is generous for a portfolio site.
- No adapter needed (Astro static output is plain files — `dist/` uploads directly to Vercel's CDN).
### Option B: Netlify (Equivalent to Vercel)
- Same workflow as Vercel: connect Git repo, Netlify auto-detects Astro.
- Build command: `astro build`, publish directory: `dist`
- Netlify Functions available if a contact form or similar is added later (not needed for v1).
- Branch previews work the same way.
- Choose Netlify if you have an existing Netlify account or prefer its interface.
### Option C: Hostinger (Existing hosting, viable fallback)
- Build the site locally with `npm run build` (outputs to `dist/`).
- Upload the contents of `dist/` to the `public_html/` directory via Hostinger's hPanel File Manager or FTP (FileZilla, port 21 / SFTP port 65002 on Premium+ plans).
- Hostinger's hPanel has a Git integration (in the Advanced section) that can pull from a GitHub repo — reduces manual upload steps.
- GitHub Actions can automate deploy-on-push via SSH/SFTP, but requires setup effort.
- **Recommendation:** Start with Vercel or Netlify for the development phase. They provide preview URLs per branch and CI/CD out of the box. Migrate to Hostinger only if there is a strong reason (cost, domain consolidation) — the static files themselves are host-agnostic.
## Installation
# Create Astro project (choose "Empty" template, enable TypeScript)
# Navigate into project
# Add Tailwind CSS v4 via Astro CLI (uses @tailwindcss/vite automatically)
# Add nanostores for cross-island state
### Project structure for multi-identity routing
## Confidence Assessment
| Area | Confidence | Source | Notes |
|------|------------|--------|-------|
| Astro as framework choice | HIGH | Context7, official Astro docs, multiple comparison articles | v6.3.x current stable; zero-JS default confirmed |
| Tailwind v4 CSS-first config | HIGH | Official tailwindcss.com release post + Astro 5.2 blog | `@astrojs/tailwind` deprecated; use Vite plugin |
| Astro View Transitions | HIGH | Context7 + official Astro docs | `ClientRouter` built-in; `transition:persist` available |
| nanostores for identity state | HIGH | Official Astro docs "share state between islands" recipe | 1.3.x current; `@nanostores/persistent` for localStorage |
| Vercel / Netlify deployment | HIGH | Official Astro deployment guides | Zero config for static output |
| Hostinger deployment | MEDIUM | Community guides, no official Astro integration | Manual FTP or Git pull workflow; functional but less automated |
## Sources
- Astro official deployment docs: https://docs.astro.build/en/guides/deploy/
- Astro View Transitions docs: https://docs.astro.build/en/guides/view-transitions/
- Astro share state between islands: https://docs.astro.build/en/recipes/sharing-state-islands/
- Astro 5.2 Tailwind v4 integration announcement: https://astro.build/blog/astro-520/
- Tailwind CSS v4.0 release: https://tailwindcss.com/blog/tailwindcss-v4
- Astro vs Next.js comparison (BetterLink): https://eastondev.com/blog/en/posts/dev/20251202-astro-vs-nextjs-comparison/
- Eleventy vs Astro (CloudCannon): https://cloudcannon.com/blog/eleventy-11ty-vs-astro/
- nanostores npm: https://www.npmjs.com/package/nanostores
- Hostinger FTP deployment: https://grokipedia.com/page/Uploading_files_to_Hostinger_via_FTP
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
