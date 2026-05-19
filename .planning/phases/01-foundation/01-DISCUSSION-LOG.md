# Phase 1: Foundation - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-19
**Phase:** 01-foundation
**Areas discussed:** Schema architecture, Deployment target, Root URL behavior, Stub page depth

---

## Schema Architecture

### Project structure

| Option | Description | Selected |
|--------|-------------|----------|
| Shared base + role overlays | Each project has a base record plus per-role framing overlay on the same object | ✓ |
| Per-role identity objects | Each role gets a complete self-contained object including full project entries — easier to author but data duplicates and diverges | |
| Astro Content Collections | Zod schemas + MDX files for content — most Astro-idiomatic but adds authoring complexity in Phase 1 | |

**User's choice:** Shared base + role overlays
**Notes:** None

---

### Data location

| Option | Description | Selected |
|--------|-------------|----------|
| TypeScript data files | Interfaces/types in src/types/, typed data objects in src/data/. IDE autocomplete works immediately, validated at build time. | ✓ |
| JSON files with TypeScript types | Data in .json files, TypeScript interfaces imported separately. Loses IDE autocomplete on authoring. | |
| Astro Content Collections (MDX) | Content in .mdx frontmatter with Zod schemas. Most powerful for long-form content, overkill for structured identity data. | |

**User's choice:** TypeScript data files
**Notes:** None

---

### Schema completeness

| Option | Description | Selected |
|--------|-------------|----------|
| Full schema, placeholder data | All Phase 2 fields defined now — role headline, bio, skills[], tools[], project overlay fields — with TODO placeholder strings. Phase 2 fills content without touching types. | ✓ |
| Minimal schema, expand in Phase 2 | Lock only what Phase 1 success criteria requires (role slug, route, name). Phase 2 extends types when real content is ready. | |
| You decide | Let the planner determine field completeness based on Phase 2 requirements. | |

**User's choice:** Full schema, placeholder data
**Notes:** None

---

### Role typing approach

| Option | Description | Selected |
|--------|-------------|----------|
| Typed role slugs (union type) | `type RoleSlug = 'software-engineer' \| 'help-desk' \| ...` — a typo in data causes a build error | ✓ |
| Plain array of identity objects | `const identities: Identity[] = [{slug: 'software-engineer', ...}]` — simpler but slug values aren't compile-checked | |

**User's choice:** Typed role slugs (union type)
**Notes:** None

---

## Deployment Target

### Platform

| Option | Description | Selected |
|--------|-------------|----------|
| Vercel | Auto-detects Astro, preview URLs per branch, generous free tier. `astro build` → dist/. | ✓ |
| Netlify | Equivalent experience. Use if you have an existing Netlify account. | |
| Hostinger (fallback) | Existing host. Requires manual dist/ upload via FTP. No preview URLs. | |

**User's choice:** Vercel
**Notes:** None

---

### Domain

| Option | Description | Selected |
|--------|-------------|----------|
| Vercel subdomain for now | Use auto-generated `*.vercel.app` URL through Phase 1 and Phase 2. Wire custom domain later. | ✓ |
| Custom domain from the start | Point own domain at Vercel now. Requires DNS access. | |

**User's choice:** Vercel subdomain for now
**Notes:** Custom domain deferred to Phase 3 or later when site is ready to share publicly.

---

### Production branch

| Option | Description | Selected |
|--------|-------------|----------|
| main | Push to main = live deploy. Feature branches get preview URLs. | ✓ |
| Separate production branch | e.g., `production`. Manual gate but more overhead for a solo project. | |

**User's choice:** main
**Notes:** None

---

### Phase 1 Vercel wiring scope

| Option | Description | Selected |
|--------|-------------|----------|
| Wire Vercel fully in Phase 1 | Connect GitHub repo to Vercel as required by success criterion #3. | ✓ |
| Local build validation only | Confirm `astro build` runs. Defer Vercel connection. Phase 1 success criterion #3 won't be met. | |

**User's choice:** Wire Vercel fully in Phase 1
**Notes:** Required by Phase 1 success criterion #3 — live URL resolving on push to main.

---

## Root URL Behavior

### Phase 1 root behavior

| Option | Description | Selected |
|--------|-------------|----------|
| Redirect to /software-engineer | Simple redirect sends `/` to `/software-engineer`. In Phase 3, replaced by the real chooser. Clean, no dead ends. | ✓ |
| Placeholder chooser page | Minimal page at `/` with 4 text links. Closer to Phase 3 state but discarded later. | |
| 404 / no root page | Leave `/` undefined. Not user-friendly but technically valid since Phase 1 success criteria only require 4 role routes. | |

**User's choice:** Redirect to /software-engineer
**Notes:** None

---

### Redirect mechanism

| Option | Description | Selected |
|--------|-------------|----------|
| Astro index page with meta-refresh | `src/pages/index.astro` with `<meta http-equiv="refresh">`. Host-agnostic, no extra config file. | ✓ |
| vercel.json redirect rule | HTTP 307 redirect via vercel.json. Cleaner HTTP but ties config to Vercel. | |

**User's choice:** Astro index page with meta-refresh
**Notes:** Keeps redirect host-agnostic — works on Hostinger or any other host without platform config.

---

### Redirect type

| Option | Description | Selected |
|--------|-------------|----------|
| Temporary | Signals `/` is not the permanent content home. Prevents SEO issues when Phase 3 chooser launches. | ✓ |
| Permanent | Would need to be cleared in Phase 3 — could cause cache issues. | |

**User's choice:** Temporary
**Notes:** None

---

### Custom 404

| Option | Description | Selected |
|--------|-------------|----------|
| Vercel default 404 for Phase 1 | No custom 404 needed now. Defer to Phase 2/3 when design system is established. | ✓ |
| Minimal custom 404 in Phase 1 | Bare-bones `src/pages/404.astro` linking back to /software-engineer. Low effort, professional fallback. | |

**User's choice:** Vercel default 404 for Phase 1
**Notes:** None

---

## Stub Page Depth

### Role page contents

| Option | Description | Selected |
|--------|-------------|----------|
| Layout shell + role name | Each page renders in a shared layout component with empty slots and a role-specific h1. Phase 2 fills content without restructuring. | ✓ |
| Bare minimum (h1 only) | Standalone page with h1 only. Phase 2 has to retrofit a layout component into each page. | |
| Full page scaffold | Stub layout + placeholder sections (hero, skills, projects, resume) with TODO comments. More work now, less restructuring later. | |

**User's choice:** Layout shell + role name
**Notes:** None

---

### Tailwind setup

| Option | Description | Selected |
|--------|-------------|----------|
| Minimal Tailwind setup only | Install via @tailwindcss/vite. No custom @theme tokens — just Tailwind defaults. Design tokens deferred to Phase 2. | ✓ |
| Placeholder @theme tokens | Define stub @theme {} block with placeholder values. Ensures token structure exists before Phase 2. | |

**User's choice:** Minimal Tailwind setup only
**Notes:** None

---

### Global CSS

| Option | Description | Selected |
|--------|-------------|----------|
| Global CSS with Tailwind import only | `src/styles/global.css` with `@import 'tailwindcss'` only. Phase 2 extends with @theme, resets, fonts. | ✓ |
| Global CSS with minimal base reset | Add box-sizing and margin resets alongside the Tailwind import. | |

**User's choice:** Global CSS with Tailwind import only
**Notes:** None

---

### Route pattern

| Option | Description | Selected |
|--------|-------------|----------|
| Dynamic route with getStaticPaths | One file: `src/pages/[role].astro` with `getStaticPaths()`. Generates 4 pre-rendered pages at build time. Adding a 5th identity = one line of data. | ✓ |
| Individual page files per role | Four separate files per role. Simpler mental model but adding an identity requires a new file and copy-paste. | |

**User's choice:** Dynamic route with getStaticPaths
**Notes:** None

---

## Claude's Discretion

- Exact TypeScript interface/type names (e.g., `Identity`, `Project`, `RoleOverlay`) — Claude picks idiomatic names
- File naming conventions within `src/types/` and `src/data/`
- Layout component structure details (slot names, component hierarchy)
- Vercel project name

## Deferred Ideas

None — discussion stayed within phase scope.
