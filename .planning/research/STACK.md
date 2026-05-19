# Technology Stack

**Project:** Adaptive Portfolio — Multi-Identity Static Site
**Researched:** 2026-05-18
**Overall confidence:** HIGH (all core choices verified against official docs and Context7)

---

## Recommended Stack

### Core Framework

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Astro | 6.3.x (current stable) | Static site generator, page routing, component authoring | Zero JS by default, file-based routing generates pre-rendered HTML pages per role, View Transitions for smooth identity-switch navigation, deploys to any static host as plain files. Directly matches the project constraint of static-first with no runtime server. |
| TypeScript | bundled with Astro | Type safety across component props and role data | Astro has first-class TypeScript support. Role data (4 identities) is a structured data contract — typing it prevents silent mismatches across pages. |

**Why Astro over Next.js:** Next.js ships a minimum 87 KB of JavaScript even for a blank static page and requires the React runtime on the client. Astro ships 0 KB by default; JS only enters pages when you add a `client:*` directive. For a portfolio that is mostly read content with one interactive identity chooser, this difference is not marginal — it directly affects Core Web Vitals scores that recruiters' companies' firewalls and load trackers will see. Build times are roughly 3x faster for Astro on comparable page counts.

**Why Astro over Eleventy 3.0:** Eleventy is simpler but lacks type-safe content collections and has no built-in View Transitions support. The multi-identity data model (4 roles × projects × skills) benefits from typed schemas. Eleventy's plugin ecosystem is less standardized and would require more assembly.

**Why Astro over plain HTML:** Plain HTML has zero build tooling — Tailwind utilities require a PostCSS pipeline, shared layouts require copy-paste, and the 4-identity routing pattern would need manual file duplication. Astro gives a component model and a content layer with virtually no runtime cost.

### CSS

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Tailwind CSS | 4.3.x (current stable) | Utility-first styling | v4 is now CSS-first (no tailwind.config.js — configure via `@theme` in CSS). Zero-config content detection. Builds are 5x faster than v3. Enables bold, distinctive visual design through direct utility composition without naming CSS classes for single-use styles. Native CSS custom properties for all theme tokens. |

**Why Tailwind over CSS Modules:** CSS Modules are a good pattern, but for a portfolio where the design language needs to be bold and non-generic, Tailwind allows rapid visual experimentation directly in markup. There is no naming tax for one-off decorative styles. The final CSS output is still scoped and minimal.

**Why Tailwind over vanilla CSS:** Vanilla CSS has no utility layer — every visual variation requires a new class name and context switch to a stylesheet. For a fast-moving project with one developer, Tailwind accelerates iteration substantially. The v4 `@theme` system still lets you define a design token set (colors, fonts, spacing scale) that Tailwind utilities reference — it is not mutually exclusive with design system thinking.

**Note on setup:** As of Astro 5.2+, the `@astrojs/tailwind` integration is deprecated. Use the official `@tailwindcss/vite` Vite plugin instead. Running `npx astro add tailwind` on Astro 5.2+ configures this automatically.

### State Management (Identity Chooser)

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| nanostores | 1.3.x | Persist selected role identity across page navigation | Sub-1 KB, zero dependencies, framework-agnostic. Pairs with `@nanostores/persistent` to sync selected role to localStorage so returning visitors land on their last-viewed identity. Official Astro docs recommend nanostores for cross-island state sharing. |
| @nanostores/persistent | latest | Persist role selection to localStorage | Synchronizes the identity atom to localStorage automatically. Used to preserve role context across View Transitions and on return visits. |

**Architecture note:** The identity chooser on the landing page sets a persistent atom (`selectedRole`). All role-specific pages (`/role/[slug]`) are pre-rendered static HTML at build time. The client-side atom is only needed to (a) remember the selection across sessions and (b) drive the active-state highlight on any persistent navigation element. The actual role routing is static file routing — not runtime JavaScript rendering.

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Astro `ClientRouter` (built-in) | included in Astro 6 | View Transitions / SPA-like navigation | Add to the root layout to enable smooth animated transitions when navigating between role pages. Prevents full page reloads on identity switch. |
| @fontsource packages | latest | Self-hosted web fonts | Use when a distinctive font is chosen. Self-hosting avoids GDPR/privacy concerns from Google Fonts and eliminates a render-blocking third-party request. |

---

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

---

## Deployment Options

### Option A: Vercel (Recommended for active development)

**Confidence:** HIGH — verified against official Astro deployment docs.

- Connect GitHub repo; Vercel auto-detects Astro and pre-fills build settings.
- Build command: `astro build`
- Output directory: `dist`
- Zero configuration required for a fully static Astro site.
- Preview deployments on every pull request / branch push — useful for testing each identity view.
- Free tier is generous for a portfolio site.
- No adapter needed (Astro static output is plain files — `dist/` uploads directly to Vercel's CDN).

### Option B: Netlify (Equivalent to Vercel)

**Confidence:** HIGH — verified against official Astro deployment docs.

- Same workflow as Vercel: connect Git repo, Netlify auto-detects Astro.
- Build command: `astro build`, publish directory: `dist`
- Netlify Functions available if a contact form or similar is added later (not needed for v1).
- Branch previews work the same way.
- Choose Netlify if you have an existing Netlify account or prefer its interface.

### Option C: Hostinger (Existing hosting, viable fallback)

**Confidence:** MEDIUM — Hostinger's deployment is manual or semi-automated; no official Astro integration.

- Build the site locally with `npm run build` (outputs to `dist/`).
- Upload the contents of `dist/` to the `public_html/` directory via Hostinger's hPanel File Manager or FTP (FileZilla, port 21 / SFTP port 65002 on Premium+ plans).
- Hostinger's hPanel has a Git integration (in the Advanced section) that can pull from a GitHub repo — reduces manual upload steps.
- GitHub Actions can automate deploy-on-push via SSH/SFTP, but requires setup effort.
- **Recommendation:** Start with Vercel or Netlify for the development phase. They provide preview URLs per branch and CI/CD out of the box. Migrate to Hostinger only if there is a strong reason (cost, domain consolidation) — the static files themselves are host-agnostic.

---

## Installation

```bash
# Create Astro project (choose "Empty" template, enable TypeScript)
npm create astro@latest my-portfolio

# Navigate into project
cd my-portfolio

# Add Tailwind CSS v4 via Astro CLI (uses @tailwindcss/vite automatically)
npx astro add tailwind

# Add nanostores for cross-island state
npm install nanostores @nanostores/persistent
```

### Project structure for multi-identity routing

```
src/
  content/
    roles/
      help-desk.json
      implementation-specialist.json
      software-engineer.json
      software-analyst.json
  pages/
    index.astro                   # Landing page — identity chooser
    role/
      [slug].astro                # Dynamic route → generates /role/help-desk etc.
  components/
    IdentityChooser.astro
    RoleHero.astro
    SkillsSection.astro
    ProjectCard.astro
  layouts/
    BaseLayout.astro
    RoleLayout.astro
  styles/
    global.css                    # @import "tailwindcss"; + @theme tokens
```

The `[slug].astro` page uses `getStaticPaths()` to pre-render one HTML page per role at build time. No client-side routing or JavaScript is required for the role switch itself — the chooser is a set of links to pre-built pages.

---

## Confidence Assessment

| Area | Confidence | Source | Notes |
|------|------------|--------|-------|
| Astro as framework choice | HIGH | Context7, official Astro docs, multiple comparison articles | v6.3.x current stable; zero-JS default confirmed |
| Tailwind v4 CSS-first config | HIGH | Official tailwindcss.com release post + Astro 5.2 blog | `@astrojs/tailwind` deprecated; use Vite plugin |
| Astro View Transitions | HIGH | Context7 + official Astro docs | `ClientRouter` built-in; `transition:persist` available |
| nanostores for identity state | HIGH | Official Astro docs "share state between islands" recipe | 1.3.x current; `@nanostores/persistent` for localStorage |
| Vercel / Netlify deployment | HIGH | Official Astro deployment guides | Zero config for static output |
| Hostinger deployment | MEDIUM | Community guides, no official Astro integration | Manual FTP or Git pull workflow; functional but less automated |

---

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
