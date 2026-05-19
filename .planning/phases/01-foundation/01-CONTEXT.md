# Phase 1: Foundation - Context

**Gathered:** 2026-05-19
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 1 delivers a deployed, buildable Astro scaffold with a locked TypeScript data schema, 4 pre-rendered role stub pages, a temporary root redirect, and CI/CD wired to Vercel. All future phases build on this foundation without modifying the schema contract or deployment configuration.

**Out of scope:** Design system, real content, Open Graph tags, identity chooser landing page, nanostores integration, any Phase 2+ features.

</domain>

<decisions>
## Implementation Decisions

### Schema Architecture

- **D-01:** Data model uses shared base + role overlays — each project has a base record (name, dates, links, what was built) with per-role framing (headline, impact statement, skills highlighted) as an overlay on the same object. No data duplication.
- **D-02:** TypeScript data files — interfaces and types in `src/types/`, typed data objects in `src/data/` (e.g., `src/data/projects.ts`, `src/data/identities.ts`). JSON files and Astro Content Collections are explicitly NOT used.
- **D-03:** Full schema locked in Phase 1 with placeholder data — all fields Phase 2 will need (role headline, bio, `skills[]`, `tools[]`, project overlay fields) are defined now with TODO placeholder strings. Phase 2 fills content without touching type definitions.
- **D-04:** Typed role slugs — union type enforced at compile time:
  ```typescript
  type RoleSlug = 'software-engineer' | 'help-desk' | 'implementation-specialist' | 'software-analyst';
  ```
  Identity objects use `RoleSlug` as their key. A typo in data causes a build error.

### Deployment Target

- **D-05:** Platform is Vercel. Netlify and Hostinger are explicitly NOT used for this project.
- **D-06:** Use Vercel's auto-generated subdomain (`*.vercel.app`) through Phase 1 and Phase 2. Custom domain deferred to Phase 3 or later when site is publicly shareable.
- **D-07:** `main` branch triggers production deployments. Feature branches get preview URLs automatically. No separate production branch.
- **D-08:** Vercel must be fully wired in Phase 1 execution — GitHub repo connected to Vercel, first deploy confirmed live. This is a required Phase 1 success criterion (#3), not optional.

### Root URL Behavior

- **D-09:** Visiting `/` in Phase 1 redirects to `/software-engineer`. Phase 3 replaces this with the real identity chooser landing page.
- **D-10:** Redirect is implemented via `src/pages/index.astro` with a `<meta http-equiv="refresh">` tag. No `vercel.json` redirect rule needed — this keeps the behavior host-agnostic.
- **D-11:** Redirect is temporary (not permanent) — signals to search engines that `/` is not the permanent home of the content, preventing SEO issues when Phase 3 launches the chooser.
- **D-12:** No custom 404 page in Phase 1. Vercel's default 404 is sufficient. A branded 404 is deferred to Phase 2 or Phase 3.

### Stub Page Depth

- **D-13:** Each role page renders inside a shared layout component. Layout has header/main/footer slots (empty/unstyled in Phase 1) with a role-specific `<h1>`. Phase 2 fills the layout content without restructuring.
- **D-14:** Dynamic route pattern — one file `src/pages/[role].astro` with `getStaticPaths()` returning the 4 role slugs. Generates 4 pre-rendered pages at build time. Adding identities in Phase 3 = one line of data.
- **D-15:** Tailwind CSS v4 installed via `@tailwindcss/vite` (the Astro-recommended integration). No custom `@theme` tokens in Phase 1 — just Tailwind defaults. Design system tokens deferred to Phase 2.
- **D-16:** `src/styles/global.css` created with `@import 'tailwindcss'` only. No custom resets, no `@layer base`, no font imports. Phase 2 extends this file when the design system is defined.

### Claude's Discretion

- Exact TypeScript interface/type names (`Identity`, `Project`, `RoleOverlay`, etc.) — Claude picks idiomatic names.
- File naming conventions within `src/types/` and `src/data/` — Claude follows Astro community conventions.
- Layout component structure details — Claude determines slot names and component hierarchy.
- Vercel project name — Claude uses a sensible default.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase Requirements
- `.planning/ROADMAP.md` — Phase 1 goal, success criteria (3 criteria), and dependency chain
- `.planning/REQUIREMENTS.md` — IDEN-02 (stable role URLs) and PROJ-02 (shared data model with extensible per-role framing fields) are the Phase 1 requirements

### Design Contract
- `.planning/phases/01-foundation/01-UI-SPEC.md` — Approved Phase 1 design contract. Review before scaffolding layout component structure and Tailwind setup.

### Technology Stack
- `CLAUDE.md` §"Technology Stack" — Exact versions and rationale for Astro 6.3.x, Tailwind CSS 4.3.x, nanostores 1.3.x, TypeScript. Includes installation approach and alternatives considered.
- `CLAUDE.md` §"Deployment Options" — Option A (Vercel) is the chosen path. Includes build command, output directory, and adapter notes.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — greenfield project. No existing components, hooks, or utilities.

### Established Patterns
- None yet — Phase 1 establishes the first patterns. Key patterns this phase sets:
  - `RoleSlug` union type as the identity key (all future code derives from this)
  - `src/types/` + `src/data/` split (all future data follows this convention)
  - `[role].astro` + `getStaticPaths()` pattern (Phase 3 extends this for the chooser)

### Integration Points
- Phase 2 extends `src/data/identities.ts` (Software Engineer identity gets real content)
- Phase 2 adds `@theme` tokens to `src/styles/global.css`
- Phase 3 adds `src/pages/index.astro` identity chooser (replacing the Phase 1 meta-refresh stub)
- Phase 3 extends `getStaticPaths()` data if needed (or just adds content to existing placeholders)

</code_context>

<specifics>
## Specific Ideas

- Route slugs are fixed: `software-engineer`, `help-desk`, `implementation-specialist`, `software-analyst` — these are stable URLs linked from resumes (IDEN-02). Do not change them.
- The `RoleSlug` union type approach means a misspelled slug in data causes a TypeScript build error — this is the intentional enforcement mechanism.
- `getStaticPaths()` in `[role].astro` must derive paths from the `RoleSlug` type (or the identities data array), not be hardcoded — so adding a 5th role is one data change.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 1-Foundation*
*Context gathered: 2026-05-19*
