# Walking Skeleton — Phase 1: Foundation

> Documents what the Walking Skeleton proves end-to-end and the architectural decisions
> locked by this phase. All subsequent phases build on these decisions without renegotiating.

---

## What the Walking Skeleton Proves

The Phase 1 skeleton demonstrates the complete pipeline from typed source data to live URL:

```
TypeScript schema (src/types/, src/data/)
         │  tsc --noEmit passes, no type errors
         ▼
Astro build (astro build)
         │  getStaticPaths() generates 4 pre-rendered HTML pages
         ▼
dist/ directory
         │  /software-engineer, /help-desk, /implementation-specialist, /software-analyst
         ▼
Git push to main
         │  Vercel auto-detects Astro, runs astro build
         ▼
Live URLs on *.vercel.app
         │  HTTP 200 on all 4 role routes
         ▼
VERIFIED: end-to-end pipeline works
```

**The skeleton is complete when:** A push to `main` triggers a Vercel deployment, and
`curl https://<project>.vercel.app/software-engineer` returns HTTP 200.

---

## Architectural Decisions (Locked by Phase 1)

These decisions are set by Phase 1 and must not be renegotiated in subsequent phases.
Phase 2 and Phase 3 build against them directly.

### Framework & Build

| Decision | Value | Locked By |
|----------|-------|-----------|
| Static site generator | Astro 6.3.x | D-02, RESEARCH.md |
| TypeScript mode | `strict: true` (extends `astro/tsconfigs/strict`) | D-02, CONTEXT.md |
| CSS framework | Tailwind CSS v4 via `@tailwindcss/vite` | D-15, UI-SPEC |
| Root layout | `src/layouts/BaseLayout.astro` | D-13 |
| Dynamic routing | `src/pages/[role].astro` + `getStaticPaths()` | D-14 |
| Root redirect | `src/pages/index.astro` meta-refresh to `/software-engineer` | D-09, D-10, D-11 |
| Node version | 22+ (24.12.0 installed) | RESEARCH.md |

### Data Contract (src/types/index.ts)

| Type | Purpose | Phase 2+ Stability |
|------|---------|-------------------|
| `RoleSlug` | Union of 4 stable URL slugs | FROZEN — slugs are on resumes |
| `RoleOverlay` | Per-role framing fields (headline, bio, skills, tools, projectHeadlines) | Additive only in Phase 2 |
| `Identity` | Slug + displayName + overlay | Additive only in Phase 2 |
| `Project` | id, name, dateRange, url?, description, overlays: Partial<Record<RoleSlug, RoleOverlay>> | Additive only in Phase 2 |

### Data Files

| File | Phase 1 State | Phase 2 Action |
|------|--------------|---------------|
| `src/data/identities.ts` | 4 Identity objects with TODO placeholders | Fill Software Engineer overlay with real content |
| `src/data/projects.ts` | 3+ Project stubs with base fields + empty overlays | Fill Software Engineer overlays with real project framing |

### Design Tokens (src/styles/global.css)

All `@theme` tokens locked by UI-SPEC. Phase 2 does NOT redesign these — it applies them.

| Token Namespace | Tokens Committed | Phase 2 Action |
|----------------|-----------------|---------------|
| `--color-*` | 8 tokens (surface, raised, border, text-primary, text-secondary, accent, accent-hover, destructive) | Consume — no changes |
| `--font-*` | 2 tokens (body: Inter, display: Syne) | Consume — no changes |
| `--text-*` | 4 tokens (body, label, heading, display) | Consume — no changes |
| `--leading-*` | 4 tokens (body, label, heading, display) | Consume — no changes |
| `--spacing-*` | 7 tokens (xs through 3xl) | Consume — no changes |

### Fonts

| Font | Weight | Loaded Via | Preload |
|------|--------|------------|---------|
| Inter | 400 Regular | `@fontsource/inter/400.css` imported in `BaseLayout.astro` | `<link rel="preload">` for woff2 in `<head>` |
| Syne | 700 Bold | `@fontsource/syne/700.css` imported in `BaseLayout.astro` | `<link rel="preload">` for woff2 in `<head>` |

Note: woff2 files copied to `public/fonts/` for stable preload paths.

### Deployment

| Decision | Value | Locked By |
|----------|-------|-----------|
| Platform | Vercel | D-05 |
| Domain | `*.vercel.app` (custom domain deferred to Phase 3) | D-06 |
| Production branch | `main` | D-07 |
| Build command | `astro build` (Vercel auto-detects) | D-05, RESEARCH.md |
| Output directory | `dist` (Vercel auto-detects) | D-05, RESEARCH.md |
| Adapter | None — fully static output | RESEARCH.md |
| vercel.json | Not needed — zero config | RESEARCH.md |

### Directory Structure (Established by Phase 1)

```
src/
├── types/
│   └── index.ts         # RoleSlug, Identity, Project, RoleOverlay — FROZEN type contracts
├── data/
│   ├── identities.ts    # 4 Identity objects (Phase 2 fills SE content)
│   └── projects.ts      # Project stubs (Phase 2 fills SE overlays)
├── layouts/
│   └── BaseLayout.astro # HTML shell — all pages use this
├── components/
│   └── StubPage.astro   # Stub content (Phase 2 replaces for SE, Phase 3 for others)
├── styles/
│   └── global.css       # @import "tailwindcss" + all @theme tokens — LOCKED
└── pages/
    ├── index.astro      # meta-refresh → /software-engineer (Phase 3 replaces with chooser)
    └── [role].astro     # 4 pre-rendered pages (Phase 2/3 extend content, not structure)
```

### What Phase 2 Builds Against

Phase 2 adds real content to the Software Engineer identity **without modifying**:
- `src/types/index.ts` — type contracts stay the same
- `src/styles/global.css` — @theme tokens are consumed, not changed
- `src/pages/[role].astro` — routing pattern stays the same
- `src/layouts/BaseLayout.astro` — Phase 2 may add content in slots but keeps structure

Phase 2 primary work: fill `identities.ts` (SE overlay), fill `projects.ts` (SE framing),
build the full SE page layout in `src/pages/[role].astro` or a new layout component.

### What Phase 3 Builds Against

Phase 3 replaces `src/pages/index.astro` with the real identity chooser and fills in the
remaining 3 identity overlays. The `RoleSlug` union type and `getStaticPaths()` pattern
require zero changes — adding content is sufficient.

---

*Walking Skeleton established: Phase 1*
*All decisions above are locked — modify only through explicit phase planning*
