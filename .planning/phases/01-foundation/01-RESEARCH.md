# Phase 1: Foundation - Research

**Researched:** 2026-05-19
**Domain:** Astro 6 + Tailwind CSS v4 + TypeScript — static site scaffold with CI/CD
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Data model uses shared base + role overlays. Each project has a base record (name, dates, links, what was built) with per-role framing (headline, impact statement, skills highlighted) as an overlay on the same object. No data duplication.
- **D-02:** TypeScript data files — interfaces in `src/types/`, typed data objects in `src/data/` (e.g., `src/data/projects.ts`, `src/data/identities.ts`). JSON files and Astro Content Collections are explicitly NOT used.
- **D-03:** Full schema locked in Phase 1 with placeholder data — all fields Phase 2 will need are defined now with TODO placeholder strings. Phase 2 fills content without touching type definitions.
- **D-04:** Typed role slugs — union type enforced at compile time: `type RoleSlug = 'software-engineer' | 'help-desk' | 'implementation-specialist' | 'software-analyst';` Identity objects use `RoleSlug` as their key. A typo in data causes a build error.
- **D-05:** Platform is Vercel. Netlify and Hostinger are explicitly NOT used for this project.
- **D-06:** Use Vercel's auto-generated subdomain (`*.vercel.app`) through Phase 1 and Phase 2. Custom domain deferred to Phase 3.
- **D-07:** `main` branch triggers production deployments. Feature branches get preview URLs automatically.
- **D-08:** Vercel must be fully wired in Phase 1 — GitHub repo connected, first deploy confirmed live.
- **D-09:** Visiting `/` in Phase 1 redirects to `/software-engineer`.
- **D-10:** Redirect via `src/pages/index.astro` with `<meta http-equiv="refresh">`. No `vercel.json` redirect rule needed.
- **D-11:** Redirect is temporary — signals to search engines that `/` is not the permanent home.
- **D-12:** No custom 404 page in Phase 1. Vercel's default 404 is sufficient.
- **D-13:** Each role page renders inside a shared layout component. Layout has header/main/footer slots (empty/unstyled in Phase 1) with a role-specific `<h1>`.
- **D-14:** Dynamic route pattern — one file `src/pages/[role].astro` with `getStaticPaths()` returning the 4 role slugs. Adds a 5th identity = one line of data.
- **D-15:** Tailwind CSS v4 installed via `@tailwindcss/vite`. No custom `@theme` tokens in Phase 1 — just Tailwind defaults... **but see UI-SPEC override below.**
- **D-16:** `src/styles/global.css` created with `@import 'tailwindcss'` only. No custom resets in Phase 1.

> **UI-SPEC override on D-15/D-16:** The approved `01-UI-SPEC.md` locks all `@theme` tokens (colors, typography, spacing) in Phase 1. This overrides the "no custom @theme" intent of D-15 — the design tokens ARE committed to `global.css` in this phase so Phase 2 can build against them without redesign. See UI-SPEC Implementation Notes section below.

### Claude's Discretion

- Exact TypeScript interface/type names (`Identity`, `Project`, `RoleOverlay`, etc.)
- File naming conventions within `src/types/` and `src/data/`
- Layout component structure details — slot names and component hierarchy
- Vercel project name

### Deferred Ideas (OUT OF SCOPE)

None declared.

</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| IDEN-02 | Each role has a dedicated stable URL (`/software-engineer`, `/help-desk`, `/implementation-specialist`, `/software-analyst`) — linkable directly from a resume | D-14 dynamic route pattern with `getStaticPaths()` generates exactly these 4 pre-rendered routes at build time; slugs are stable because they are the `RoleSlug` union type values |
| PROJ-02 | Project data is structured as a shared data model with extensible per-role framing fields (easily modifiable if card structure changes) | D-01/D-02/D-03 shared base + overlay TypeScript schema, locked in full in Phase 1 with placeholder data; extensibility comes from the overlay being a separate typed object, not inline fields |

</phase_requirements>

---

## Summary

Phase 1 is a greenfield scaffold phase with no existing code to integrate against. The technical work divides into three independent streams: (1) Astro project initialization with TypeScript schema, (2) Tailwind CSS v4 integration with design tokens from the approved UI-SPEC, and (3) Vercel CI/CD wiring. All three streams converge at the first successful deployment.

The stack is fully locked and well-documented. Astro 6.3.5 is current stable, requires Node 22+ (satisfied — Node 24.12.0 is installed), and its integration with Tailwind v4 via `@tailwindcss/vite` is the officially documented pattern since Astro 5.2. The `getStaticPaths()` API is stable and TypeScript-typed through Astro's `GetStaticPaths` utility type. Vercel deployment of a static Astro site requires zero configuration — no adapter, no `vercel.json`, no manual build settings.

One key architectural decision surfaced in research: the approved UI-SPEC calls for the `@fontsource` package import approach (import CSS from npm packages in the layout frontmatter), while Astro 6 ships a new stable built-in Fonts API (`fontProviders.fontsource()`) that handles downloads, caching, fallback generation, and preload links automatically. Both approaches work. The Fonts API is the newer, more integrated path; the `@fontsource` direct import is simpler and aligns exactly with what the UI-SPEC specifies. The UI-SPEC approach is the locked decision — the planner should follow it.

**Primary recommendation:** Initialize Astro with `npm create astro@latest`, choose Empty template with TypeScript strict mode, then run `npx astro add tailwind` to wire `@tailwindcss/vite`, then build the schema, then wire Vercel — in that order.

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Role URL routing (`/software-engineer` etc.) | Frontend Server (SSR/SSG) | — | Astro static pre-rendering; `getStaticPaths()` generates routes at build time, not runtime |
| TypeScript data schema | Build-time | — | `src/types/` and `src/data/` are consumed at build time only; no runtime server |
| Design tokens (`@theme` variables) | Browser / Client | — | Tailwind v4 compiles tokens to CSS custom properties in `global.css`; applied in the browser |
| Root URL redirect (`/` → `/software-engineer`) | Browser / Client | — | `<meta http-equiv="refresh">` is a client-side redirect executed by the browser; static page |
| Deployment / CI-CD | CDN / Static | — | Vercel serves pre-built HTML from CDN; no server-side logic |
| Font loading | Browser / Client | Build-time | `@fontsource` packages imported as CSS; browser downloads font files from CDN at render time |
| View Transitions | Browser / Client | — | `ClientRouter` is the only JS in Phase 1; runs in browser for navigation transitions |

---

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| astro | 6.3.5 | Static site generator, routing, component authoring | Official recommendation; zero JS by default, file-based routing, built-in TypeScript; `[VERIFIED: npm registry]` |
| typescript | bundled with Astro | Type safety for schema and route params | First-class Astro support; no separate install |
| tailwindcss | 4.3.0 | Utility-first CSS with CSS-first configuration | Official recommendation; `@astrojs/tailwind` deprecated; `[VERIFIED: npm registry]` |
| @tailwindcss/vite | 4.3.0 | Vite plugin for Tailwind v4 Astro integration | Required by Tailwind v4 in Vite/Astro environments; same package as tailwindcss `[VERIFIED: npm registry]` |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @fontsource/inter | 5.2.8 | Self-hosted Inter font (weight 400) | Locked by UI-SPEC; import in `BaseLayout.astro` frontmatter `[VERIFIED: npm registry]` |
| @fontsource/syne | 5.2.7 | Self-hosted Syne font (weight 700) | Locked by UI-SPEC; import in `BaseLayout.astro` frontmatter `[VERIFIED: npm registry]` |
| nanostores | 1.3.0 | Cross-island state management | NOT needed in Phase 1; install deferred to Phase 3 `[VERIFIED: npm registry]` |
| @nanostores/persistent | 1.3.4 | Persist identity selection to localStorage | NOT needed in Phase 1; install deferred to Phase 3 `[VERIFIED: npm registry]` |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `@fontsource` direct CSS import | Astro 6 built-in Fonts API (`fontProviders.fontsource()`) | Fonts API is newer, auto-generates fallback metrics and preload links; but UI-SPEC locks the @fontsource approach which is simpler and still correct. Do not diverge from UI-SPEC. |
| `<meta http-equiv="refresh">` redirect | `vercel.json` redirect rule | vercel.json redirect is host-specific; D-10 explicitly chose the meta-refresh approach for host-agnostic behavior |
| Dynamic route `[role].astro` | 4 individual static pages | Dynamic route + `getStaticPaths()` means adding a 5th identity = 1 data line change; static files would require new file per identity |

**Installation:**
```bash
# Step 1: Create Astro project (run in parent of WebSite directory or empty dir)
npm create astro@latest

# Step 2: Add Tailwind v4 (run inside the Astro project)
npx astro add tailwind

# Step 3: Install fonts
npm install @fontsource/inter @fontsource/syne
```

**Version verification:**
```bash
npm view astro version           # 6.3.5 confirmed 2026-05-18
npm view tailwindcss version     # 4.3.0 confirmed 2026-05-19
npm view @tailwindcss/vite version  # 4.3.0 confirmed 2026-05-19
npm view @fontsource/inter version  # 5.2.8 confirmed 2026-05-19
npm view @fontsource/syne version   # 5.2.7 confirmed 2026-05-19
```

---

## Package Legitimacy Audit

> slopcheck was not available at research time. All packages below are cross-referenced against official GitHub repositories and npm registry metadata. All are long-established packages.

| Package | Registry | Age | Source Repo | slopcheck | Disposition |
|---------|----------|-----|-------------|-----------|-------------|
| astro | npm | ~5 yrs (2021-03) | github.com/withastro/astro | N/A | Approved — official framework |
| tailwindcss | npm | ~9 yrs (2017-10) | github.com/tailwindlabs/tailwindcss | N/A | Approved — official framework |
| @tailwindcss/vite | npm | ~1.3 yrs (2024-02) | github.com/tailwindlabs/tailwindcss | N/A | Approved — official Tailwind package, same repo |
| @fontsource/inter | npm | ~5.5 yrs (2020-12) | github.com/fontsource/font-files | N/A | Approved — established font org |
| @fontsource/syne | npm | ~5.5 yrs (2020-12) | github.com/fontsource/font-files | N/A | Approved — established font org |
| nanostores | npm | ~4.9 yrs (2021-06) | github.com/nanostores/nanostores | N/A | Approved (Phase 3 only) |
| @nanostores/persistent | npm | ~4.8 yrs (2021-07) | github.com/nanostores/persistent | N/A | Approved (Phase 3 only) |

**Packages removed due to slopcheck [SLOP] verdict:** none
**Packages flagged as suspicious [SUS]:** none

**Postinstall scripts:** All packages verified — none have postinstall scripts. [VERIFIED: npm registry]

---

## Architecture Patterns

### System Architecture Diagram

```
npm create astro@latest
         │
         ▼
   Astro Project
   (src/ directory)
         │
         ├─── src/types/          (TypeScript interfaces)
         │         └── index.ts   (RoleSlug, Identity, Project, RoleOverlay)
         │
         ├─── src/data/           (Typed data objects)
         │         ├── identities.ts  (4 Identity objects with TODO placeholders)
         │         └── projects.ts    (Project records with per-role overlays)
         │
         ├─── src/styles/
         │         └── global.css    (@import "tailwindcss" + @theme tokens)
         │
         ├─── src/layouts/
         │         └── BaseLayout.astro  (HTML shell, <ClientRouter />, font imports)
         │
         ├─── src/components/
         │         └── StubPage.astro    (Role name + "under development" copy)
         │
         └─── src/pages/
                   ├── index.astro       (<meta http-equiv="refresh"> → /software-engineer)
                   └── [role].astro      (getStaticPaths() → 4 pre-rendered HTML pages)
                             │
                             ├── /software-engineer  (HTML)
                             ├── /help-desk          (HTML)
                             ├── /implementation-specialist (HTML)
                             └── /software-analyst   (HTML)
                                        │
                                        ▼
                                  astro build
                                  dist/ directory
                                        │
                                        ▼
                                 Vercel CDN
                          (auto-deploy on push to main)
```

### Recommended Project Structure
```
src/
├── types/
│   └── index.ts         # RoleSlug union, Identity, Project, RoleOverlay interfaces
├── data/
│   ├── identities.ts    # 4 Identity objects (typed, TODO placeholders)
│   └── projects.ts      # Project records with per-role overlay data
├── layouts/
│   └── BaseLayout.astro # HTML shell, global CSS import, ClientRouter, font preloads
├── components/
│   └── StubPage.astro   # Stub page content (role name + "under development")
├── styles/
│   └── global.css       # @import "tailwindcss" + all @theme tokens from UI-SPEC
└── pages/
    ├── index.astro      # meta-refresh redirect to /software-engineer
    └── [role].astro     # Dynamic route: getStaticPaths() returns 4 role slugs
```

### Pattern 1: RoleSlug Union Type + getStaticPaths()

**What:** A TypeScript union type defines the 4 stable role slugs. `getStaticPaths()` derives its paths from the typed identities array, not from a hardcoded list. A typo causes a build error.

**When to use:** Anytime a page is generated from a fixed enum of string keys that must remain stable (e.g., the 4 role URLs are on resumes — they cannot silently change).

```typescript
// Source: docs.astro.build/en/guides/typescript + docs.astro.build/en/reference/routing-reference
// src/types/index.ts

export type RoleSlug =
  | 'software-engineer'
  | 'help-desk'
  | 'implementation-specialist'
  | 'software-analyst';

export interface RoleOverlay {
  headline: string;
  bio: string;
  skills: string[];
  tools: string[];
  projectHeadlines: Record<string, string>; // projectId -> role-framed headline
}

export interface Identity {
  slug: RoleSlug;
  displayName: string;         // e.g., "Software Engineer"
  overlay: RoleOverlay;
}

export interface Project {
  id: string;
  name: string;
  dateRange: string;
  url?: string;
  description: string;         // base description, role-neutral
  overlays: Partial<Record<RoleSlug, RoleOverlay>>; // per-role framing
}
```

```typescript
// src/data/identities.ts
import type { Identity } from '../types/index.ts';

export const identities: Identity[] = [
  {
    slug: 'software-engineer',
    displayName: 'Software Engineer',
    overlay: {
      headline: 'TODO: Software Engineer headline',
      bio: 'TODO: bio',
      skills: ['TODO'],
      tools: ['TODO'],
      projectHeadlines: {},
    },
  },
  // ... 3 more with 'help-desk', 'implementation-specialist', 'software-analyst'
];
```

```astro
---
// Source: docs.astro.build/en/reference/routing-reference/#getstaticpaths
// src/pages/[role].astro
import type { GetStaticPaths } from 'astro';
import { identities } from '../data/identities.ts';
import BaseLayout from '../layouts/BaseLayout.astro';
import StubPage from '../components/StubPage.astro';

export const getStaticPaths = (async () => {
  return identities.map((identity) => ({
    params: { role: identity.slug },
    props: { identity },
  }));
}) satisfies GetStaticPaths;

const { identity } = Astro.props;
---
<BaseLayout title={`Terry Lippincott — ${identity.displayName}`}>
  <StubPage identity={identity} />
</BaseLayout>
```

### Pattern 2: Tailwind v4 @theme Token Declaration

**What:** All design tokens from the UI-SPEC are declared in `src/styles/global.css` using `@theme` blocks. They generate Tailwind utility classes automatically and become CSS custom properties in the compiled output.

**When to use:** Any design token that needs a corresponding Tailwind utility class. Token names follow the Tailwind v4 namespace conventions.

```css
/* Source: tailwindcss.com/docs/theme + 01-UI-SPEC.md */
/* src/styles/global.css */

@import "tailwindcss";

@theme {
  /* Colors */
  --color-surface: #0D0D0D;
  --color-surface-raised: #1C1C1E;
  --color-border: #2A2A2A;
  --color-text-primary: #F5F5F5;
  --color-text-secondary: #A3A3A3;
  --color-accent: #F59E0B;
  --color-accent-hover: #92400E;
  --color-destructive: #EF4444;

  /* Typography */
  --font-body: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Syne", ui-sans-serif, sans-serif;
  --text-body: 1rem;
  --text-label: 0.875rem;
  --text-heading: 1.5rem;
  --text-display: 3rem;
  --leading-body: 1.6;
  --leading-label: 1.4;
  --leading-heading: 1.25;
  --leading-display: 1.1;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  --spacing-3xl: 64px;
}
```

### Pattern 3: BaseLayout with Font Imports and ClientRouter

**What:** The root layout imports font CSS from `@fontsource` packages (weight-specific files only), adds `<link rel="preload">` for woff2 files, and includes `<ClientRouter />` for View Transitions.

**When to use:** All pages inherit this layout — it is the single source of font loading, global styles, and navigation behavior.

```astro
---
// Source: docs.astro.build/en/guides/view-transitions + 01-UI-SPEC.md
// src/layouts/BaseLayout.astro
import { ClientRouter } from 'astro:transitions';
import '@fontsource/inter/400.css';
import '@fontsource/syne/700.css';
import '../styles/global.css';

interface Props {
  title: string;
  description?: string;
}
const { title, description = `Portfolio for Terry Lippincott.` } = Astro.props;
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <!-- Open Graph -->
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <!-- Font preloads (woff2 paths resolved from @fontsource packages) -->
    <link rel="preload" as="font" type="font/woff2" crossorigin
      href="/fonts/inter-latin-400-normal.woff2" />
    <link rel="preload" as="font" type="font/woff2" crossorigin
      href="/fonts/syne-latin-700-normal.woff2" />
    <ClientRouter />
  </head>
  <body>
    <!-- Skip link for accessibility (WCAG 2.4.1) -->
    <a href="#main-content" class="sr-only focus:not-sr-only">Skip to content</a>
    <header></header>
    <main id="main-content">
      <slot />
    </main>
    <footer></footer>
  </body>
</html>
```

> **Caution on preload paths:** The woff2 file path from `@fontsource` packages is inside `node_modules`. The correct approach for preload links is to determine the actual path after npm install — typically something like `/node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2`. Alternatively, copy font files to `public/fonts/`. The UI-SPEC specifies adding preload links — the exact path resolution should be verified during implementation by checking the installed package file structure.

### Pattern 4: meta-refresh Redirect for Root URL

**What:** `src/pages/index.astro` renders a minimal HTML page with `<meta http-equiv="refresh" content="0;url=/software-engineer">`. No JavaScript required. Works on all static hosts.

**When to use:** Temporary redirect on a static site where host-agnostic behavior is required (D-10, D-11).

```astro
---
// src/pages/index.astro
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0;url=/software-engineer" />
    <title>Terry Lippincott — Portfolio</title>
  </head>
  <body>
    <p>Redirecting to <a href="/software-engineer">portfolio</a>…</p>
  </body>
</html>
```

### Anti-Patterns to Avoid

- **Using `@astrojs/tailwind`:** This package is deprecated since Astro 5.2. Use `@tailwindcss/vite` via `npx astro add tailwind`. [VERIFIED: docs.astro.build/en/guides/integrations-guide/tailwind]
- **Hardcoding role slugs in `getStaticPaths()`:** Defining the 4 slugs as a literal array inside `[role].astro` instead of deriving from the typed identities array breaks the "one-line change to add a 5th role" design goal.
- **Using Astro Content Collections:** Explicitly excluded by D-02. Do not scaffold `src/content/` or enable Content Collections.
- **Importing Zod from `zod` directly:** Astro 6 uses Zod 4; if Zod is needed, import from `astro/zod`. (Not needed in Phase 1 since Content Collections are excluded.)
- **Setting `base` to anything other than default (no base) or `'/'`:** If deploying to root domain on Vercel, do not set `base` at all, or set `site` to the `*.vercel.app` URL. Setting a non-root `base` breaks all asset paths.
- **Putting `@theme` tokens inside a selector:** Tailwind v4 `@theme` blocks must be at the top level, not nested under `:root`, media queries, or other selectors. [VERIFIED: tailwindcss.com/docs/theme]
- **Mixing `@theme` with `:root` for the same token:** Use `@theme` for tokens that need utility classes; use `:root` only for non-utility CSS variables. Using both for the same name creates duplication.
- **Installing `@fontsource/inter` and importing the full package:** Always import the weight-specific file (`@fontsource/inter/400.css`) to avoid loading unused weights. [CITED: 01-UI-SPEC.md Implementation Notes]

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| CSS utility classes | Custom spacing/color/typography CSS classes | Tailwind v4 `@theme` + utility classes | Token system with generated utilities handles all permutations; custom CSS classes create naming overhead and drift |
| Page-to-page transitions | Custom CSS animation + JavaScript event handling | Astro `ClientRouter` (View Transitions API) | ClientRouter handles state persistence, fallback for non-supporting browsers, and prefetching automatically |
| Font optimization | Manual `font-display`, fallback metrics, preload links | `@fontsource` weight-specific imports + `<link rel="preload">` | @fontsource handles subsetting and format generation; preload hints are specified explicitly in UI-SPEC |
| TypeScript route typing | Manual `as RoleSlug` casts | `GetStaticPaths` + `satisfies` keyword | Astro's type utilities infer params and props from the actual `getStaticPaths` return, eliminating manual casts |
| CI/CD pipeline | GitHub Actions workflow for deploy | Vercel Git integration | Zero config for static Astro — Vercel auto-detects framework, build command, and output directory |

**Key insight:** This phase's entire value is establishing the skeleton that subsequent phases build on without rebuilding. The most expensive mistake is hand-rolling infrastructure (type casting, manual transitions, custom CI) that the framework already provides — it creates tech debt visible in Phase 2 and 3.

---

## Common Pitfalls

### Pitfall 1: Astro 6 Requires Node 22+

**What goes wrong:** Running `npm create astro@latest` on Node 18 or Node 20 fails or produces cryptic errors.
**Why it happens:** Astro 6 dropped support for Node 18 and 20 as a breaking change.
**How to avoid:** Verify `node --version` before starting. Node 24.12.0 is installed on this machine — requirement is satisfied.
**Warning signs:** Error messages mentioning engine incompatibility during `npm install`.

### Pitfall 2: @astrojs/tailwind vs @tailwindcss/vite Confusion

**What goes wrong:** Developer installs `@astrojs/tailwind` (the old integration), which installs Tailwind v3 by default and uses `tailwind.config.js` — none of the `@theme` tokens from the UI-SPEC work.
**Why it happens:** The old integration name (`@astrojs/tailwind`) is still on npm and still works; search results show both approaches.
**How to avoid:** Always use `npx astro add tailwind` (not `npm install @astrojs/tailwind`). As of Astro 5.2+, this command installs `@tailwindcss/vite` with Tailwind v4. [VERIFIED: docs.astro.build/en/guides/integrations-guide/tailwind]
**Warning signs:** Existence of `tailwind.config.js` in the project root; `@import 'tailwindcss/base'` pattern in CSS (v3 syntax).

### Pitfall 3: Tailwind @theme Namespace Mismatch

**What goes wrong:** Custom token named `--color-surface` generates `bg-surface`, `text-surface`, etc., which is the intended behavior — but a token named `--surface-bg` (wrong namespace) generates nothing.
**Why it happens:** Tailwind v4 generates utilities based on the namespace prefix of the CSS variable. Wrong namespace = no utility class generated.
**How to avoid:** Always use the correct Tailwind v4 namespace for each token type: `--color-*`, `--font-*`, `--text-*`, `--spacing-*`, etc. The UI-SPEC tokens already follow these conventions. [VERIFIED: tailwindcss.com/docs/theme]
**Warning signs:** Token defined in `@theme`, class used in markup, but no styling applied.

### Pitfall 4: getStaticPaths Isolated Scope

**What goes wrong:** Trying to reference a variable defined in the frontmatter script scope inside `getStaticPaths()` causes a "cannot access before initialization" or undefined error.
**Why it happens:** `getStaticPaths()` executes in an isolated scope before the rest of the page loads. It can only access file-level imports.
**How to avoid:** Import all data (`identities`, etc.) at the top of the file. Use only those imports inside `getStaticPaths()`. Never reference `Astro.*` inside `getStaticPaths()`. [VERIFIED: docs.astro.build/en/reference/routing-reference]
**Warning signs:** Runtime build error: "variable is not defined" inside `getStaticPaths`.

### Pitfall 5: astro.config.mjs `site` vs `base` Misconfiguration

**What goes wrong:** Omitting `site` means canonical URLs and Open Graph `og:url` tags are empty. Setting `base` to a subdirectory when deploying to root breaks all static asset references.
**Why it happens:** These settings affect asset path generation for the entire build — wrong values require a full rebuild.
**How to avoid:** For Vercel root-domain deployment, set `site` to the `*.vercel.app` URL (can be updated when custom domain is added in Phase 3). Do not set `base` (defaults to no path prefix, which is correct for root deployment). [VERIFIED: docs.astro.build/en/reference/configuration-reference]
**Warning signs:** After first deploy, static assets (CSS, fonts) return 404s.

### Pitfall 6: ClientRouter Requires Both Pages

**What goes wrong:** View Transitions only animate when BOTH the origin and destination pages use `<ClientRouter />`. If the redirect `index.astro` doesn't include it, the transition from the redirect to `/software-engineer` will be a hard reload.
**Why it happens:** Astro's View Transitions require the router to be present on both sides of a navigation.
**How to avoid:** Add `<ClientRouter />` to `BaseLayout.astro` so all real pages get it automatically. Since `index.astro` immediately redirects via `<meta http-equiv="refresh">` (not via a link click), this is not actually an issue for Phase 1 — the redirect fires before the browser can intercept it. But Phase 3's chooser page must also include `BaseLayout` or directly include `<ClientRouter />`.
**Warning signs:** Navigation between role pages triggers a full-page reload instead of a smooth transition.

### Pitfall 7: @fontsource Preload Path Resolution

**What goes wrong:** Adding `<link rel="preload" href="/fonts/inter-latin-400-normal.woff2">` where the file doesn't exist at that path causes a preload warning (or miss) in the browser.
**Why it happens:** `@fontsource` packages install font files in `node_modules`, not in the `public/` directory. During Astro build, imported CSS files are processed but woff2 binary files are not automatically copied to `dist/` with predictable paths.
**How to avoid:** Two options: (1) Check the exact woff2 path generated in the built CSS and use that in the preload href, or (2) copy the specific woff2 files to `public/fonts/` and reference them from there. The UI-SPEC specifies preload links — either approach satisfies the requirement.
**Warning signs:** Chrome DevTools warning: "A preload for ... was found, but is not used because the request credentials mode does not match."

---

## Code Examples

### getStaticPaths with GetStaticPaths type utility

```typescript
// Source: docs.astro.build/en/guides/typescript/#infer-getstaticpaths-types
import type { GetStaticPaths } from 'astro';
import { identities } from '../data/identities.ts';

export const getStaticPaths = (async () => {
  return identities.map((identity) => ({
    params: { role: identity.slug },
    props: { identity },
  }));
}) satisfies GetStaticPaths;
```

### Tailwind v4 @theme token that generates utility classes

```css
/* Source: tailwindcss.com/docs/theme */
@theme {
  --color-accent: #F59E0B;
  /* Generates: bg-accent, text-accent, border-accent, ring-accent, fill-accent, etc. */
}
```

### @fontsource weight-specific import

```astro
---
// Source: 01-UI-SPEC.md Implementation Notes
import '@fontsource/inter/400.css';   // Inter Regular only — not the full package
import '@fontsource/syne/700.css';    // Syne Bold only — not the full package
---
```

### astro.config.mjs for static Vercel deployment

```javascript
// Source: docs.astro.build/en/reference/configuration-reference
// docs.astro.build/en/guides/deploy/vercel
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://your-project.vercel.app', // update with actual Vercel URL after first deploy
  // No base needed for root-domain deployment
  // No adapter needed for fully static output
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### TypeScript strict tsconfig.json

```json
// Source: docs.astro.build/en/guides/typescript
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "verbatimModuleSyntax": true
  },
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `@astrojs/tailwind` integration | `@tailwindcss/vite` Vite plugin via `npx astro add tailwind` | Astro 5.2 (early 2025) | No `tailwind.config.js`; CSS-first `@theme` configuration; faster builds |
| Manual `@fontsource` npm install + CSS import | Astro 6 built-in Fonts API (`fontProviders.fontsource()`) | Astro 6.0 (March 2026) | Fonts API automates preloads, fallbacks, caching — but UI-SPEC locks the @fontsource approach; both work |
| `import type { GetStaticPaths } from 'astro'` + manual typing | `satisfies GetStaticPaths` on the function | Astro 4+ | Infers Params and Props types automatically; eliminates manual type casts |
| Node 18/20 | Node 22+ required | Astro 6.0 | Breaking requirement — must be on Node 22+ (Node 24.12.0 is installed, requirement satisfied) |
| `import { Zod } from 'zod'` | `import { z } from 'astro/zod'` (if Zod is used) | Astro 6.0 (Zod 4 bundled) | Not relevant to Phase 1 (no Content Collections), noted for awareness |

**Deprecated/outdated:**
- `@astrojs/tailwind`: Deprecated since Astro 5.2; do not use.
- Tailwind `tailwind.config.js`: Not used in Tailwind v4 (CSS-first via `@theme`).
- `output: 'server'` adapter: Not applicable — project is static-first.

---

## UI-SPEC Implementation Notes for Phase 1

The approved `01-UI-SPEC.md` specifies Phase 1 deliverables that go beyond a minimal scaffold. The planner must include these in Phase 1 tasks:

1. **All `@theme` tokens committed to `src/styles/global.css`** — colors, typography, spacing — exact values from UI-SPEC sections. These are Phase 1 deliverables, not Phase 2.

2. **Font setup:** Install `@fontsource/inter` and `@fontsource/syne`. Import `@fontsource/inter/400.css` and `@fontsource/syne/700.css` in `BaseLayout.astro` frontmatter (not in `global.css`).

3. **Font preloads:** Add `<link rel="preload" as="font" type="font/woff2" crossorigin>` for Inter 400 and Syne 700 in `BaseLayout.astro`. Verify woff2 path after npm install.

4. **Stub page visual contract:** Background `#0D0D0D` (`--color-surface`), centered content, role slug in Syne Bold (`--text-heading`), subtitle in Inter Regular (`--text-body`). Each stub uses `StubPage.astro`.

5. **Accessibility baselines in `BaseLayout.astro`:** `<html lang="en">`, skip link `<a href="#main-content">Skip to content</a>`, one `<h1>` per page via `StubPage.astro`.

6. **Open Graph meta structure:** `BaseLayout.astro` must include OG `<meta>` tags even in Phase 1 stub state. Phase 2 fills in real OG image and per-role values.

7. **`astro.config.mjs` `site` property:** Set before first deploy. Use the Vercel subdomain URL once known.

---

## Open Questions (RESOLVED)

1. **Font preload woff2 path** `(RESOLVED)`
   - What we know: `@fontsource` installs woff2 files in `node_modules`; Astro does not automatically copy binary assets to `public/`
   - What's unclear: Exact path of woff2 files after `npm install @fontsource/inter` — differs by package version
   - Recommendation: After npm install, run `find node_modules/@fontsource/inter -name "*.woff2" | grep 400` to find the path. Then either reference the node_modules path (works in dev but may not survive production build) or copy files to `public/fonts/`. Copying to `public/fonts/` is the safer approach.
   - **Resolution (Plan 01-02 Task 1):** Copy woff2 files to `public/fonts/` after install — stable build path, avoids node_modules path resolution issues.

2. **Vercel project name and `site` value** `(RESOLVED)`
   - What we know: D-06 uses `*.vercel.app` subdomain; exact subdomain is assigned by Vercel at project creation
   - What's unclear: The `site` value in `astro.config.mjs` cannot be set until Vercel creates the project
   - Recommendation: Initialize Astro project without `site`, connect to Vercel, note the assigned subdomain, then add `site: 'https://[assigned-name].vercel.app'` in a follow-up commit.
   - **Resolution (Plan 01-03 Task 3):** Defer `site` property to a follow-up commit after Vercel assigns the subdomain at first deploy.

3. **`[ASSUMED]`: Astro 6 Fonts API vs @fontsource `site` field conflict** `(RESOLVED)`
   - The Astro 6 Fonts API is stable and preferred for new projects. The UI-SPEC locked the `@fontsource` npm package approach before Astro 6's Fonts API was considered.
   - Both work — this is not a blocker. The planner should follow the UI-SPEC's `@fontsource` approach to stay consistent with the locked design contract.
   - **Resolution:** Follow UI-SPEC — `@fontsource/inter` and `@fontsource/syne` as locked in the design contract.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|-------------|-----------|---------|----------|
| Node.js | Astro 6 (requires 22+) | Yes | 24.12.0 | — |
| npm | Package management | Yes | 11.6.2 | — |
| git | Version control / Vercel integration | Yes | 2.48.1 | — |
| GitHub account | Vercel Git integration | [ASSUMED] | — | Connect Vercel via CLI instead |
| Vercel account | D-05 deployment target | [ASSUMED] | — | No fallback — D-05 locks Vercel |
| Existing Astro project | Phase 1 starts from scratch | Not present | — | Will be created in Phase 1 |

**Missing dependencies with no fallback:**
- Vercel account — must exist before CI/CD wiring task can complete. If account doesn't exist, it takes 2 minutes to create at vercel.com.

**Missing dependencies with fallback:**
- GitHub account — if not available, Vercel CLI can deploy without Git integration (loses preview URLs per branch, which are expected by D-07). Assumption: GitHub account exists.

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | GitHub repository exists or will be created before Vercel wiring | Environment Availability | Vercel Git integration requires a GitHub/GitLab/Bitbucket repo; CI/CD wiring is blocked without it |
| A2 | Vercel account exists or will be created during Phase 1 | Environment Availability | D-08 requires Vercel wiring in Phase 1; low risk (free account, 2-minute setup) |
| A3 | `@fontsource` npm import approach (manual CSS import) will continue to work in Astro 6.3.x | Standard Stack | Astro 6 Fonts API is preferred but `@fontsource` still works; risk of deprecation is LOW in near term |
| A4 | The woff2 preload paths from `@fontsource` are stable across minor version bumps | Common Pitfalls | If `@fontsource` renames woff2 files between releases, preload hrefs break; mitigated by copying to `public/fonts/` |

---

## Security Domain

> `security_enforcement` is not explicitly set in config.json — treating as enabled.

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | No | Static public site — no auth in Phase 1 |
| V3 Session Management | No | No sessions in Phase 1 |
| V4 Access Control | No | All pages are public |
| V5 Input Validation | No | No user input in Phase 1 (static pages only) |
| V6 Cryptography | No | No secrets or encryption in Phase 1 |

### Known Threat Patterns for Static Astro + Vercel

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Dependency confusion / slopcheck risk | Tampering | All packages verified from official GitHub repos; no postinstall scripts; slopcheck not available but manual verification complete |
| Open Graph scraper abuse | Information Disclosure | OG tags are intentionally public; no risk from public meta tags on a public portfolio |
| Font loading privacy (Google Fonts) | Privacy | Mitigated by self-hosting via `@fontsource` — no third-party font requests |

**Security assessment:** Phase 1 is a static scaffold with no user input, no authentication, no secrets, and no server-side logic. The primary security concern is supply chain (package legitimacy) — addressed in the Package Legitimacy Audit. All packages verified against official repositories.

---

## Sources

### Primary (HIGH confidence)
- [docs.astro.build/en/install-and-setup/](https://docs.astro.build/en/install-and-setup/) — Astro 6 project initialization, Node requirements
- [docs.astro.build/en/reference/routing-reference/](https://docs.astro.build/en/reference/routing-reference/) — `getStaticPaths()` API, params/props shape
- [docs.astro.build/en/guides/typescript/](https://docs.astro.build/en/guides/typescript/) — `GetStaticPaths`, `InferGetStaticParamsType`, tsconfig options
- [docs.astro.build/en/guides/styling/](https://docs.astro.build/en/guides/styling/) — Tailwind v4 setup via `astro add tailwind`
- [docs.astro.build/en/guides/deploy/vercel/](https://docs.astro.build/en/guides/deploy/vercel/) — static Astro on Vercel, no adapter needed, no vercel.json needed
- [docs.astro.build/en/guides/view-transitions/](https://docs.astro.build/en/guides/view-transitions/) — `ClientRouter` import, prefetch behavior
- [docs.astro.build/en/guides/fonts/](https://docs.astro.build/en/guides/fonts/) — Astro 6 Fonts API (stable), @fontsource compatibility
- [tailwindcss.com/docs/theme](https://tailwindcss.com/docs/theme) — `@theme` directive, namespace → utility class mapping
- [astro.build/blog/astro-6/](https://astro.build/blog/astro-6/) — Astro 6 breaking changes (Node 22+, Vite 7, Zod 4)
- [astro.build/blog/astro-520/](https://astro.build/blog/astro-520/) — `@tailwindcss/vite` integration, `@astrojs/tailwind` deprecation
- npm registry — version verification for all packages (2026-05-19)

### Secondary (MEDIUM confidence)
- [docs.astro.build/en/reference/configuration-reference/](https://docs.astro.build/en/reference/configuration-reference/) — `site` and `base` configuration options

### Tertiary (LOW confidence — training knowledge)
- Walking skeleton sequencing (TypeScript schema before routing, routing before CI/CD) — industry standard practice, not Astro-specific documentation

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — all versions verified against npm registry 2026-05-19; all packages cross-referenced to official GitHub repos
- Architecture patterns: HIGH — all code patterns derived from official Astro 6 documentation and verified Tailwind v4 docs
- Pitfalls: HIGH — majority sourced from official docs (deprecated integrations, Node requirements, isolated scope); Pitfall 7 (font preload paths) is MEDIUM based on common knowledge of how Astro handles binary assets

**Research date:** 2026-05-19
**Valid until:** 2026-06-19 (30 days — stable libraries; Astro releases frequently but breaking changes are rare within major versions)
