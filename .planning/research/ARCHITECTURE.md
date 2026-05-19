# Architecture Patterns

**Domain:** Static multi-identity portfolio site (4 professional roles, single codebase)
**Researched:** 2026-05-18
**Confidence:** HIGH — Astro patterns verified against official docs and Context7; routing strategy verified against SEO literature

---

## Recommended Architecture

A flat static Astro site with:
- One landing page (the identity chooser)
- Four dedicated role paths, each a fully pre-rendered static route
- A canonical data layer where projects live once, with per-role framing as nested objects
- Resume PDFs stored in `public/resumes/` and linked directly — no processing, no bundling

The mental model: **one source of truth per entity, multiple views over it**. Projects are defined once; each role view selects and reframes them. Identities (roles) are defined once; the landing page and each route share that definition.

---

## Data Model

### Identity (Role) Record

Each of the four roles is a typed object in `src/data/identities.ts`. This is the single place that names the roles; routes, the landing page chooser, and navigation all import from here.

```typescript
// src/data/identities.ts
export type RoleId = 'help-desk' | 'implementation-specialist' | 'software-engineer' | 'software-analyst';

export interface Identity {
  id: RoleId;
  label: string;          // "Help Desk Technician"
  slug: string;           // "help-desk" — used in URL
  headline: string;       // Hero H1 for this role
  subheadline: string;    // 1-2 sentence positioning bio
  skillsHighlight: string[];  // Ordered list for skills section
  resumeFile: string;     // "/resumes/resume-help-desk.pdf"
  color?: string;         // Optional accent color for role theming
}

export const identities: Identity[] = [
  {
    id: 'help-desk',
    slug: 'help-desk',
    label: 'Help Desk Technician',
    headline: 'Solving Problems at the Speed of Users',
    subheadline: '...',
    skillsHighlight: ['Ticket Resolution', 'ITIL', 'Active Directory', ...],
    resumeFile: '/resumes/resume-help-desk.pdf',
  },
  // ... 3 more
];
```

**Why a flat array, not separate files:** Four roles is too small to warrant a content collection with schema validation overhead. A typed TypeScript file gives autocomplete, compile-time errors, and zero build configuration.

### Project (Canonical + Per-Role Framings)

Each project exists once with a `framings` map keyed by `RoleId`. Every role view pulls only the keys it needs. Fields outside `framings` are shared by all views.

```typescript
// src/data/projects.ts
export interface ProjectFraming {
  title: string;          // Role-specific project title
  summary: string;        // Role-specific 1-2 sentence description
  impact: string;         // What mattered from this role's perspective
  skills: string[];       // Skills to highlight for this role
  featured: boolean;      // Show in this role's projects section?
  order: number;          // Display order within this role's list
}

export interface Project {
  id: string;             // Slug, e.g. "ticketing-system-overhaul"
  // Canonical (role-neutral) fields:
  dateRange: string;      // "2022–2024"
  employer?: string;
  link?: string;          // Live URL or GitHub
  // Per-role framings:
  framings: Partial<Record<RoleId, ProjectFraming>>;
}

export const projects: Project[] = [
  {
    id: 'ticketing-system-overhaul',
    dateRange: '2023',
    employer: 'Acme Corp',
    framings: {
      'help-desk': {
        title: 'Reduced Ticket Resolution Time by 40%',
        summary: 'Redesigned triage workflow and trained team on Zendesk macros.',
        impact: 'Average resolution dropped from 4h to 2.4h',
        skills: ['Zendesk', 'Process Improvement', 'Team Training'],
        featured: true,
        order: 1,
      },
      'software-engineer': {
        title: 'Built Automated Ticket Routing System',
        summary: 'Wrote Python scripts to parse incoming tickets and route via API.',
        impact: 'Eliminated 80% of manual triage work',
        skills: ['Python', 'REST APIs', 'Automation'],
        featured: true,
        order: 2,
      },
      // 'implementation-specialist' and 'software-analyst' omitted → project
      // simply does not appear in those views (featured: false pattern)
    },
  },
];
```

**Key design decision:** `framings` is `Partial<Record<RoleId, ProjectFraming>>`. A missing key means the project is invisible in that role's view. A present key with `featured: false` allows it to exist but be deprioritized. This avoids null checks everywhere — you filter by `framing !== undefined && framing.featured`.

**Helper to call at build time:**

```typescript
// src/lib/projects.ts
import { projects } from '../data/projects';
import type { RoleId } from '../data/identities';

export function getProjectsForRole(roleId: RoleId) {
  return projects
    .filter(p => p.framings[roleId]?.featured)
    .sort((a, b) => (a.framings[roleId]!.order) - (b.framings[roleId]!.order))
    .map(p => ({ ...p, framing: p.framings[roleId]! }));
}
```

### Resume PDFs

Stored directly in `public/resumes/`. Astro copies the `public/` directory to the build output untouched — no processing, no import graph involvement.

```
public/
  resumes/
    resume-help-desk.pdf
    resume-implementation-specialist.pdf
    resume-software-engineer.pdf
    resume-software-analyst.pdf
```

Each `Identity` record holds the `resumeFile` path (e.g. `"/resumes/resume-help-desk.pdf"`). The role view renders:

```astro
<a href={identity.resumeFile} download>Download Resume</a>
```

`download` attribute triggers browser save-as instead of inline PDF view. No server logic required.

**Versioning:** PDFs are static artifacts committed to the repo. When a resume changes, replace the file. Git history tracks versions. This is sufficient for a personal portfolio — no CMS needed.

---

## Routing Strategy

**Verdict: Dedicated path-based routes per identity. Not query params. Not hash routing.**

### URL Structure

```
/                               → Landing page (identity chooser)
/help-desk/                     → Help Desk role view
/implementation-specialist/     → Implementation Specialist role view
/software-engineer/             → Software Engineer role view
/software-analyst/              → Software Analyst role view
```

### Why Dedicated Paths, Not Alternatives

| Option | SEO | Shareability | Complexity | Verdict |
|--------|-----|--------------|------------|---------|
| `/software-engineer/` | Indexable, distinct | Paste into email, works | Low | RECOMMENDED |
| `/?role=software-engineer` | Query params cause crawl bloat, duplicate content risk | Works but looks accidental | Medium | AVOID |
| `/#software-engineer` | Hash never sent to server; effectively 1 indexed page | Works in browser, not shareable to crawlers | Low | AVOID |
| Client-side toggle (no URL change) | Single URL, all content mixed | Not shareable | High | AVOID |

**Evidence for path-based routing:** Hash fragments are invisible to search engines — a site with 4 views behind hash routing has exactly one indexed page. Query parameters create duplicate content risk and crawl budget waste. Path segments are treated as distinct pages by all crawlers. (Source: [staticapps.org](https://www.staticapps.org/articles/routing-urls-in-static-apps/), [Semrush canonical guide](https://www.semrush.com/blog/canonical-url-guide/))

**Recruiters sharing links:** A recruiter who wants to forward `/software-engineer/` to a colleague gets a clean, readable URL that works perfectly. A hash URL would work, but `/#software-engineer` looks like a page anchor to a non-technical reader.

### Astro Implementation

Astro's file-based routing maps directly to this structure. Two valid approaches:

**Option A — Static files (simplest, recommended for 4 fixed roles):**

```
src/pages/
  index.astro                    → /
  help-desk/
    index.astro                  → /help-desk/
  implementation-specialist/
    index.astro                  → /implementation-specialist/
  software-engineer/
    index.astro                  → /software-engineer/
  software-analyst/
    index.astro                  → /software-analyst/
```

Each page imports the appropriate identity from `identities.ts` and uses the shared `RoleView` layout. Explicit, easy to reason about, zero dynamic path generation needed.

**Option B — Dynamic route (good if roles may change):**

```
src/pages/
  index.astro
  [role]/
    index.astro                  → uses getStaticPaths()
```

```astro
---
// src/pages/[role]/index.astro
import { identities } from '../../data/identities';
import RoleView from '../../layouts/RoleView.astro';

export function getStaticPaths() {
  return identities.map(identity => ({
    params: { role: identity.slug },
    props: { identity },
  }));
}

const { identity } = Astro.props;
---
<RoleView {identity} />
```

**Recommendation: Option A for v1.** Four roles are known and fixed; the explicitness of four separate files is easier to work with when filling in real content. Option B is strictly better if a fifth role is ever added — migrate at that point. The cost of migration is low (one file to four, no logic changes).

### SEO Consideration: Canonical Tags

Each role page should self-canonical to prevent any ambiguity if hosting adds trailing-slash redirects:

```astro
<!-- In BaseHead or RoleView layout -->
<link rel="canonical" href={new URL(Astro.url.pathname, Astro.site).toString()} />
```

No cross-role canonicalization is needed — the pages have genuinely distinct content and distinct intent.

---

## Component Map

### Boundary Definitions

```
src/
  data/
    identities.ts      ← SOURCE OF TRUTH: roles, slugs, headlines, resume paths
    projects.ts        ← SOURCE OF TRUTH: canonical projects + per-role framings
  lib/
    projects.ts        ← Pure functions: getProjectsForRole(), filtering/sorting
  layouts/
    BaseLayout.astro   ← HTML shell, <head>, global CSS, canonical tag
    RoleView.astro     ← Full role page structure (imports sections below)
  components/
    RoleHero.astro     ← Hero section: headline, bio, resume download CTA
    RoleSkills.astro   ← Skills/stack section for a role
    ProjectCard.astro  ← Single project with role-specific framing applied
    ProjectsGrid.astro ← Renders list of ProjectCards for a role
    IdentityChooser.astro ← Landing page: 4 role cards linking to role paths
  pages/
    index.astro        ← Landing page (uses IdentityChooser)
    help-desk/
      index.astro      ← Imports identity['help-desk'], renders RoleView
    implementation-specialist/
      index.astro
    software-engineer/
      index.astro
    software-analyst/
      index.astro
  styles/
    global.css         ← Reset, design tokens, typography
public/
  resumes/
    resume-*.pdf       ← Static PDFs, served as-is
```

### Component Communication

```
data/identities.ts
  └── pages/[role]/index.astro      (imports identity object by slug)
      └── layouts/RoleView.astro    (receives identity as prop)
          ├── components/RoleHero.astro     (identity.headline, identity.resumeFile)
          ├── components/RoleSkills.astro   (identity.skillsHighlight)
          └── components/ProjectsGrid.astro (identity.id → getProjectsForRole(id))
              └── components/ProjectCard.astro (project + framing as props)

data/projects.ts
  └── lib/projects.ts               (getProjectsForRole filters and sorts)
      └── ProjectsGrid.astro        (consumes result array)

pages/index.astro
  └── components/IdentityChooser.astro
      └── data/identities.ts        (iterates all identities to render 4 cards)
          └── href="/[identity.slug]"
```

**Communication rules:**
- Data flows downward: data files → lib functions → layouts → components
- No component imports from another component's sibling — all share upward through layouts
- Components receive only what they need; no component imports from `data/` directly (goes through layouts/pages)
- The `lib/projects.ts` layer exists precisely to keep filtering logic out of components

### What Each Component Owns

| Component | Input Props | Renders | Does NOT own |
|-----------|-------------|---------|--------------|
| `IdentityChooser` | none (reads identities internally) | 4 role cards with links | Role content |
| `RoleHero` | `identity: Identity` | H1, bio, resume download button | Skills, projects |
| `RoleSkills` | `skills: string[]` | Skills list/grid | Skill definitions |
| `ProjectsGrid` | `roleId: RoleId` | Ordered list of ProjectCards | Framing logic |
| `ProjectCard` | `project: Project`, `framing: ProjectFraming` | Single project tile | Role context |
| `RoleView` (layout) | `identity: Identity` | Full page composition | Data fetching |
| `BaseLayout` | `title`, `description`, `canonicalUrl` | HTML shell, head tags | Page content |

---

## Data Flow

```
BUILD TIME

identities.ts ──────────────────────────────────┐
                                                 ▼
                                        pages/[role]/index.astro
                                                 │
                                                 │ passes identity prop
                                                 ▼
                                        RoleView.astro
                                        │         │         │
                                        ▼         ▼         ▼
                                    RoleHero  RoleSkills  ProjectsGrid
                                                              │
                                                              │ calls
                                                              ▼
projects.ts ──→ lib/projects.ts ──→ getProjectsForRole(roleId)
                                                              │
                                                              │ returns sorted/filtered
                                                              ▼
                                                        ProjectCard × N


pages/index.astro
        │
        ▼
IdentityChooser ──→ reads identities.ts ──→ renders 4 links to role paths


public/resumes/*.pdf ──→ served as static files ──→ RoleHero href attribute
```

**No runtime data flow.** Everything resolves at `astro build`. The deployed site is HTML + CSS + a few static files. No fetch calls, no API, no state management.

---

## Build Order (Phase Dependencies)

The architecture has a strict dependency graph. Build in this order:

### Layer 1 — Data Foundation (no dependencies)
1. Define `RoleId` type and `identities.ts` (the four role objects)
2. Define `projects.ts` schema with `Partial<Record<RoleId, ProjectFraming>>`
3. Implement `lib/projects.ts` helper functions
4. Add placeholder PDFs to `public/resumes/` (even blank files validate the pipeline)

**Gate:** TypeScript compiles with no errors on data files before touching components.

### Layer 2 — Layout Shell (depends on Layer 1 types only)
5. `BaseLayout.astro` — HTML shell, global CSS, canonical tag
6. `RoleView.astro` — Full-page layout accepting an Identity prop, placeholder slots

**Gate:** `RoleView` renders without errors when given a mock identity object.

### Layer 3 — Atomic Components (depends on Layer 1 data shapes)
7. `RoleHero.astro` — Hero section
8. `RoleSkills.astro` — Skills section
9. `ProjectCard.astro` — Single card
10. `ProjectsGrid.astro` — Grid wrapper calling `getProjectsForRole`
11. `IdentityChooser.astro` — Landing page role selector

**Build order within Layer 3 is flexible** — components are independent. If delivering v1 with one real identity, prioritize `RoleHero` → `RoleSkills` → `ProjectCard/Grid` for that role, then `IdentityChooser` last (since it links to other stubs).

### Layer 4 — Pages (depends on Layers 1–3)
12. `src/pages/index.astro` — Landing page
13. `src/pages/software-engineer/index.astro` — First full identity (v1)
14. `src/pages/help-desk/index.astro` — Scaffold with placeholder content
15. `src/pages/implementation-specialist/index.astro` — Scaffold
16. `src/pages/software-analyst/index.astro` — Scaffold

**V1 gate:** One identity fully built with real content. Three others render without errors using placeholder strings from `identities.ts`.

### Layer 5 — Content Fill (no code dependencies)
17. Write real content for all four `Identity` objects in `identities.ts`
18. Add real project framings for all four roles in `projects.ts`
19. Replace placeholder PDFs with real resume files

---

## Scalability Considerations

This site has a fixed, small scale. These considerations apply if scope expands:

| Concern | At current scope (4 roles) | If scope grows |
|---------|---------------------------|----------------|
| Routes | 4 static files, trivial | Switch to `[role]/index.astro` with `getStaticPaths()` |
| Project count | TypeScript array, fast | Above ~50 projects, migrate to content collection with glob loader and Zod schema |
| Resume management | PDFs in `public/` | Same pattern scales to any number; filename convention (`resume-{slug}.pdf`) keeps it consistent |
| Internationalization | Not needed | Astro i18n routing exists; would require URL restructure |
| Per-role theming | Color token in Identity record | CSS custom properties keyed off `data-role` attribute on `<body>` |

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Project Data Duplicated Per Role
**What:** Four separate project arrays, one per role, with copy-pasted entries.
**Why bad:** When a project detail changes (date, employer, link), it must be updated in four places. Guaranteed to drift. Impossible to ensure consistency.
**Instead:** One `projects.ts` with `framings` map. Change shared data once.

### Anti-Pattern 2: Framing Logic Inside Components
**What:** `ProjectCard` receives a full `Project` and a `roleId` and does the framing lookup itself.
**Why bad:** Component becomes aware of the role system. Harder to test. Forces the component to handle missing framings.
**Instead:** `ProjectsGrid` calls `getProjectsForRole` and passes pre-resolved `{ project, framing }` pairs to `ProjectCard`. Card is dumb — it renders what it receives.

### Anti-Pattern 3: Identity State in Client-Side JavaScript
**What:** One page, role content hidden/shown via JS based on user selection stored in localStorage or component state.
**Why bad:** Breaks SEO (content not in static HTML), increases JS payload, page load shows wrong role momentarily, not shareable by URL.
**Instead:** Dedicated static routes. The "state" is the URL.

### Anti-Pattern 4: Resume PDFs in `src/` (imported through build)
**What:** Placing PDFs in `src/assets/` and importing them via Astro's asset pipeline.
**Why bad:** Astro may attempt to process or fingerprint the file, altering the path. PDFs are binary; no processing is beneficial.
**Instead:** `public/resumes/` — Astro copies verbatim, path is predictable, `<a href="/resumes/resume-help-desk.pdf" download>` just works.

### Anti-Pattern 5: Hardcoded Role Slugs in Links
**What:** Writing `href="/software-engineer"` as a string literal in multiple components.
**Why bad:** If a slug changes (e.g., "software-engineer" becomes "engineer"), every hardcoded reference breaks.
**Instead:** Import `identities` and derive hrefs: `href={\`/${identity.slug}/\`}`. The slug lives in one place.

---

## Sources

- Astro file-based routing: [https://docs.astro.build/en/guides/routing/](https://docs.astro.build/en/guides/routing/)
- Astro content collections and getStaticPaths: [https://docs.astro.build/en/guides/content-collections/](https://docs.astro.build/en/guides/content-collections/)
- Astro public directory and static assets: [https://docs.astro.build/en/basics/project-structure/](https://docs.astro.build/en/basics/project-structure/)
- Astro layouts and slots: [https://docs.astro.build/en/basics/layouts/](https://docs.astro.build/en/basics/layouts/)
- Static site URL routing strategy: [https://www.staticapps.org/articles/routing-urls-in-static-apps/](https://www.staticapps.org/articles/routing-urls-in-static-apps/)
- Hash routing and SEO: [https://dev.to/thedevdrawer/single-page-application-routing-using-hash-or-url-9jh](https://dev.to/thedevdrawer/single-page-application-routing-using-hash-or-url-9jh)
- Canonical tag strategy: [https://www.semrush.com/blog/canonical-url-guide/](https://www.semrush.com/blog/canonical-url-guide/)
- Dynamic routes with JSON data in Astro: [https://medium.com/@flnzba/dynamic-routes-in-astro-load-parameters-from-json-be766a7a2a17](https://medium.com/@flnzba/dynamic-routes-in-astro-load-parameters-from-json-be766a7a2a17)
- Resume PDF management on static sites: [https://medium.com/@tmountjr/creating-an-efficient-resume-workflow-with-static-site-generation-and-structured-data-ed9fe32cb2fc](https://medium.com/@tmountjr/creating-an-efficient-resume-workflow-with-static-site-generation-and-structured-data-ed9fe32cb2fc)
- Context7 Astro documentation (verified via CLI): `/withastro/docs`
