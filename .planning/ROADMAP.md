# Roadmap: Adaptive Portfolio

## Overview

Three phases deliver a static multi-identity portfolio site from bare scaffold to production-ready. Phase 1 locks the data schema and deployment pipeline before any page is touched. Phase 2 builds one identity — Software Engineer — to completion with real content, proving the full pattern. Phase 3 adds the identity chooser landing page and fills in the remaining three identities, making the site publicly shareable as a complete product.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Astro scaffold, TypeScript data schema, all 4 role routes as stubs, Vercel/Netlify CI/CD wired (completed 2026-05-20)
- [ ] **Phase 2: First Identity Live** - Software Engineer identity fully built with real content, design system established, publicly shareable URL
- [ ] **Phase 3: Complete Portfolio** - Identity chooser landing page + remaining 3 identities filled in, site production-ready

## Phase Details

### Phase 1: Foundation
**Goal**: The project scaffold is deployed and the data contract is locked — all future component and content work builds on a stable, typed foundation
**Mode**: mvp
**Depends on**: Nothing (first phase)
**Requirements**: IDEN-02, PROJ-02
**Success Criteria** (what must be TRUE):
  1. Visiting `/software-engineer`, `/help-desk`, `/implementation-specialist`, and `/software-analyst` each returns a page (stub content acceptable — no 404s)
  2. The project builds without TypeScript errors — all 4 identity objects and all project entries conform to the typed schema
  3. A push to the main branch triggers an automatic deployment to Vercel or Netlify and the live URL resolves correctly
**Plans**: 3 plans

Plans:

**Wave 1**
- [x] 01-01-PLAN.md — Astro scaffold init, Tailwind v4 setup, TypeScript schema, @theme design tokens

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 01-02-PLAN.md — BaseLayout, StubPage component, [role].astro dynamic routing, index.astro redirect

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 01-03-PLAN.md — Vercel CI/CD wiring, first live deployment, astro.config.mjs site URL

Cross-cutting constraints:
- `RoleSlug` union type must be the single source of truth for all 4 role slugs — no hardcoded strings in routing
- `@tailwindcss/vite` integration only — `@astrojs/tailwind` is deprecated and must not be used
- Vercel deployment is a Phase 1 success criterion, not optional

### Phase 2: First Identity Live
**Goal**: The Software Engineer identity is complete, polished, and publicly shareable — a real recruiter can evaluate this role and download the resume
**Mode**: mvp
**Depends on**: Phase 1
**Requirements**: IDEN-03, SKIL-01, SKIL-02, PROJ-01, RESU-01, RESU-02, DSGN-01, DSGN-02, DSGN-03
**Success Criteria** (what must be TRUE):
  1. A recruiter visiting `/software-engineer` sees a bold, distinctive hero section with a clear role headline and positioning narrative specific to Software Engineer
  2. The page shows role-specific skills and technology stack in list or tag format (no skill bars)
  3. The page shows project cards with Software Engineer framing — each project positioned with role-appropriate language and impact
  4. A visitor can click "Download Resume" and receive `Terry_Lippincott_Software_Engineer_Resume.pdf`
  5. Sharing the `/software-engineer` URL in Slack or a hiring doc shows a professional Open Graph preview card with the correct title and description; the layout works on a phone at 375px width
**Plans**: TBD
**UI hint**: yes

### Phase 3: Complete Portfolio
**Goal**: All four identities are live in a functioning identity chooser — any recruiter arriving from any role context lands in a tailored view with complete content and a downloadable resume
**Mode**: mvp
**Depends on**: Phase 2
**Requirements**: IDEN-01
**Success Criteria** (what must be TRUE):
  1. A visitor landing on the root URL sees an identity chooser with four role cards and can navigate to any role in under 3 seconds
  2. Each of the four role views (Help Desk, Implementation Specialist, Software Engineer, Software Analyst) shows a distinct headline, role-specific skills, and project cards framed in role-appropriate language
  3. Each role view provides a downloadable resume PDF whose filename matches the active identity (e.g., `Terry_Lippincott_Help_Desk_Resume.pdf`)
  4. Sharing any of the four role URLs produces a correct Open Graph preview card specific to that identity
**Plans**: TBD
**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 3/3 | Complete   | 2026-05-20 |
| 2. First Identity Live | 0/TBD | Not started | - |
| 3. Complete Portfolio | 0/TBD | Not started | - |
