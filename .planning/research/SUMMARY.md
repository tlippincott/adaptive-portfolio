# Project Research Summary

**Project:** Adaptive Portfolio — Multi-Identity Static Site
**Domain:** Recruiter-facing portfolio with role-based audience routing
**Researched:** 2026-05-18
**Confidence:** HIGH

---

## Executive Summary

This is a static portfolio site with an unusual differentiating mechanic: a landing page identity chooser that routes recruiters into one of four tailored views (Help Desk, Implementation Specialist, Software Engineer, Software Analyst). Each view presents the same underlying work reframed for the recruiting context, with role-specific hero copy, skills, project framing, and a downloadable resume. The site has no runtime server, no CMS, and no backend — pure static HTML generated at build time and deployed to a CDN.

The research unanimously points to Astro 6 as the right framework: it ships zero JavaScript by default, generates fully pre-rendered HTML per role at build time, and supports built-in View Transitions for smooth navigation between role pages. Tailwind CSS v4 handles styling, and nanostores handles lightweight cross-session persistence of the selected identity. Deployment recommendation is Vercel or Netlify for active development (auto-deploy, preview URLs per branch), with Hostinger as a viable fallback via static file upload. The architecture centers on two source-of-truth data files — one for identities, one for projects — with per-role framings defined as a typed map. All four role pages are statically pre-rendered; no client-side routing or JavaScript is required for role navigation.

The central risk is not technical — it is content and UX. The identity chooser must be minimal enough not to become a friction wall, the per-role framings must be genuinely differentiated (not copy-paste-with-synonyms), and the incomplete identities at v1 launch must be handled in a way that does not damage the credibility of the one polished identity. Every technical decision in the architecture is already made and well-documented. The remaining uncertainty is almost entirely about content strategy and visual design execution.

---

## Key Findings

### Recommended Stack

Astro 6 is the correct framework for this project with no viable alternative at comparable cost. Its zero-JS-by-default output means role pages are plain HTML served from a CDN — no runtime, no React hydration penalty, no framework cost. File-based routing maps directly to the `/help-desk/`, `/implementation-specialist/`, `/software-engineer/`, `/software-analyst/` URL structure. The built-in `ClientRouter` enables View Transitions between role pages without additional setup.

Tailwind CSS v4 pairs naturally with Astro. The `@astrojs/tailwind` integration is deprecated as of Astro 5.2+; the `@tailwindcss/vite` plugin is the correct path and is configured automatically by `npx astro add tailwind`. nanostores (sub-1 KB, zero dependencies) handles the only client-side state requirement: persisting the selected role to localStorage so returning visitors land in context.

**Core technologies:**
- **Astro 6.3.x**: Static site framework — zero JS by default, file-based routing, View Transitions, pre-renders all 4 role pages at build time
- **TypeScript** (bundled): Type safety on role data contracts — 4 identities x projects x framings is a structured data model that benefits from compile-time checking
- **Tailwind CSS 4.3.x**: Utility-first styling — CSS-first config via `@theme`; use `@tailwindcss/vite` plugin, not deprecated `@astrojs/tailwind`
- **nanostores + @nanostores/persistent**: Cross-session role persistence — stores selected identity in localStorage; official Astro recommendation for cross-island state
- **Astro ClientRouter** (built-in): View Transitions — smooth animated navigation between role pages; add to root layout
- **Deployment**: Vercel or Netlify preferred (zero-config for static Astro); Hostinger via FTP/Git pull (viable fallback)

See `.planning/research/STACK.md` for full rationale and alternatives considered.

---

### Expected Features

The multi-identity system is the defining differentiator. Every table-stakes feature must work per-identity, not just globally. The features below reflect recruiter expectations (80% spend under 3 minutes; first impressions form in under 10 seconds).

**Must have (table stakes):**
- Clear role/value headline in hero — pass the 5-second test per identity
- Role-specific bio and skills section — curated to the identity, not exhaustive
- 3–6 projects with problem/role/outcome framing — quality over quantity
- Quantified results in project descriptions — numbers beat vague claims
- Downloadable PDF resume per identity — filename must match role (e.g., `Terry_Lippincott_Software_Engineer_Resume.pdf`)
- Contact email and LinkedIn link — visible, not buried in footer
- Mobile-responsive layout — minimum 375px width, tested on real devices
- Sub-3-second page load — static output + CDN makes this achievable by default
- Working links, no 404s — broken links are a critical credibility failure
- WCAG AA color contrast (4.5:1 minimum for body text)
- Open Graph metadata per role page — professional preview cards when links are shared

**Should have (differentiators):**
- Identity chooser landing page — the core differentiator; must be minimal and fast, not a design showcase
- Role-specific project framing — same projects, different emphasis and language per identity
- 4 tailored downloadable resumes — highest ROI supporting feature of the multi-identity system
- Bold, distinctive visual design — most portfolios are visually generic; standing out is achievable without gimmicks
- Social proof / LinkedIn testimonials — even 2–3 quotes with name and title add credibility
- Dark mode (prefers-color-scheme) — signals technical competence; implement via CSS custom properties
- GitHub profile link on Software Engineer identity only
- Certifications section on Help Desk and Implementation Specialist identities
- CTA block after projects section with resume download and contact links

**Explicitly defer (anti-features or out-of-scope for v1):**
- Skill bars/radar charts — highlights gaps, no credible methodology; use flat skill lists instead
- Splash screens or loading animations before content
- Contact form with backend — static mailto is sufficient
- Placeholder pages publicly linked from the chooser
- Personal hobbies section

See `.planning/research/FEATURES.md` for full feature landscape and anti-features catalog.

---

### Architecture Approach

The architecture follows one principle: one source of truth per entity, multiple views over it. Two TypeScript data files are the foundation: `src/data/identities.ts` defines the four role objects (slug, headline, bio, skills, resume path); `src/data/projects.ts` defines projects canonically with a `framings: Partial<Record<RoleId, ProjectFraming>>` map that holds per-role titles, summaries, impact statements, and display order. A `src/lib/projects.ts` helper (`getProjectsForRole()`) filters and sorts projects for a given role at build time. All four role pages are pre-rendered static HTML — the "identity state" is the URL, not JavaScript.

Routing uses dedicated path-based routes (`/software-engineer/`, `/help-desk/`, etc.) rather than query params or hash routing. For v1, four explicit static page files (one per role) are recommended over a dynamic `[role]` route — the explicitness makes content filling easier. Migrating to a dynamic route if a fifth identity is ever added is low-cost.

**Major components:**
1. `src/data/identities.ts` — source of truth for all role definitions; slugs, headlines, resume paths, skill lists
2. `src/data/projects.ts` — source of truth for all projects; canonical fields plus per-role framings map
3. `src/lib/projects.ts` — pure helper functions; `getProjectsForRole()` keeps filtering logic out of components
4. `BaseLayout.astro` — HTML shell, global CSS, canonical tag, Open Graph meta
5. `RoleView.astro` — full role page layout; receives Identity prop and composes all sections
6. `RoleHero.astro` — hero section: headline, bio, resume download CTA
7. `RoleSkills.astro` — role-specific skills list
8. `ProjectsGrid.astro` + `ProjectCard.astro` — renders ordered, filtered projects for a role
9. `IdentityChooser.astro` — landing page role selector; reads all identities, renders 4 cards with links
10. `public/resumes/*.pdf` — static PDFs copied verbatim to build output; linked directly via `download` attribute

See `.planning/research/ARCHITECTURE.md` for full data model with TypeScript interfaces, component communication map, and build order.

---

### Critical Pitfalls

1. **Identity chooser as friction wall** — Over-investing in the landing page visually buries content behind a gate recruiters will not cross. The chooser is routing infrastructure, not content. Keep it minimal: 4 cards, one-line labels, instant navigation. Test: can an outsider pick the right card in under 3 seconds?

2. **Placeholder content damaging the live identity** — Launching with "coming soon" pages linked from the chooser signals an abandoned project. For v1: hide unbuilt identities from the chooser entirely, or mark them clearly as "in progress" with a contact CTA. Never link to empty or template-structured pages.

3. **Per-identity framings that are lazy copy-paste** — Changing one noun per project description is not reframing. Each identity needs a one-sentence narrative anchor written before any content. Inconsistencies across identities read as dishonesty or confusion about your own career narrative to pattern-matching recruiters.

4. **Resume PDFs going stale or 404ing** — Four separate PDFs committed to the repo will drift from live content. Establish naming convention (`resume-[slug].pdf`) immediately. Add a build-time check that fails the build if a resume file is missing. Set `base` in `astro.config.mjs` before first deployment to prevent path breakage on non-root deployments.

5. **Bold design obscuring content** — "Distinctive" design must not compromise scannability. WCAG AA contrast (4.5:1) is a hard floor. No loading animations that gate content. Role, experience, and top skills must be extractable in the first viewport in under 10 seconds without interaction.

6. **Hardcoded role slugs in component links** — Writing `href="/software-engineer"` as string literals in multiple files guarantees breakage if slugs change. Derive all hrefs from `identity.slug` imported from `identities.ts`. The slug lives in one place.

See `.planning/research/PITFALLS.md` for the full 15-pitfall catalog with phase-specific warnings table.

---

## Implications for Roadmap

The architecture has a strict build-order dependency graph: data model before components, components before pages, pages before content. The content writing phase is the hardest and longest phase — it requires producing genuinely differentiated framings for four professional identities, not just technical work. Plan accordingly.

### Phase 1: Foundation — Data Model and Deployment Pipeline

**Rationale:** The entire site depends on `identities.ts` and `projects.ts` being locked and typed before any component or page can be built correctly. This phase has no predecessors and blocks everything else. Getting the schema right now prevents the content-debt and schema-drift pitfalls that become expensive to fix later. Deployment pipeline must also be wired here so that `astro.config.mjs` `base` setting is correct from the first build.

**Delivers:** Working Astro project, TypeScript data files for all 4 identities and known projects (stub content acceptable), `getProjectsForRole()` helper, placeholder resume PDFs in `public/resumes/`, `astro.config.mjs` with correct `base` and `site` settings, Vercel/Netlify deployment pipeline connected.

**Implements:** `identities.ts`, `projects.ts`, `lib/projects.ts`, initial `astro.config.mjs`, deployment CI

**Avoids:** Schema drift (Pitfall 13), resume path breakage on deploy (Pitfall 15), hardcoded slug anti-pattern

**Research flag:** Standard patterns — Astro scaffold is fully documented. No additional research needed.

---

### Phase 2: Design System and Base Layout

**Rationale:** Visual design decisions must be locked before any identity is built. Retrofitting a design system onto four built pages is expensive. The "bold, distinctive" design requirement needs a resolved color palette, typography scale, and spacing tokens before any content view is coded. This phase also establishes `BaseLayout` and `RoleView` shells that all four identity pages share.

**Delivers:** `global.css` with Tailwind v4 `@theme` tokens (colors, type scale, spacing), `BaseLayout.astro` with canonical tags and Open Graph meta structure, `RoleView.astro` layout shell, verified WCAG AA contrast ratios, dark mode via `prefers-color-scheme`, documented design decisions.

**Implements:** `BaseLayout.astro`, `RoleView.astro`, `global.css`, Tailwind configuration

**Avoids:** Bold design obscuring content (Pitfall 8), CLS from fonts without preload (Pitfall 14)

**Research flag:** Light research may be needed on Tailwind v4 `@theme` syntax and `size-adjust` font fallback technique for CLS prevention if unfamiliar.

---

### Phase 3: Identity Chooser Landing Page

**Rationale:** The landing page is architecturally simple (one page, one component, 4 links) but strategically the most critical page. It must be tested with real outsiders before identity pages are built — if the chooser fails (friction wall, unclear labels, wrong role language), the whole architecture fails. Build and test it early.

**Delivers:** `IdentityChooser.astro`, `src/pages/index.astro`, 4 role cards with correct URL links, role descriptor copy under each card, nanostores persistent atom for role selection, View Transitions enabled via `ClientRouter`.

**Implements:** `IdentityChooser.astro`, nanostores setup, landing page copy

**Avoids:** Chooser as friction wall (Pitfall 1), visitor self-selection failure (Pitfall 3), persistent role switcher anti-feature

**Research flag:** Standard patterns. nanostores setup and `ClientRouter` are covered in official Astro docs.

---

### Phase 4: First Identity — Software Engineer (v1 Proof of Concept)

**Rationale:** Build one identity to completion with real content before replicating the pattern. Software Engineer is recommended as first — likely the most content-rich role and provides the clearest end-to-end signal that the architecture works. Three remaining identity pages are scaffolded but hidden from the chooser.

**Delivers:** Complete, live Software Engineer identity at `/software-engineer/` — real hero copy, skills, 3–6 projects with problem/role/outcome framing and quantified results, downloadable `resume-software-engineer.pdf`, CTA block with mailto and LinkedIn, Open Graph meta and og:image, GitHub profile link. Three stub identity pages rendered without errors (not linked from chooser).

**Implements:** `RoleHero.astro`, `RoleSkills.astro`, `ProjectCard.astro`, `ProjectsGrid.astro`, all 4 identity page files

**Avoids:** Placeholder content damaging live identity (Pitfall 6), weak hero copy (Pitfall 9), no CTA after content (Pitfall 10)

**Research flag:** No framework research needed. Content writing is the time-intensive work — narrative anchor for Software Engineer identity must be written before coding begins.

---

### Phase 5: Remaining Three Identities

**Rationale:** Once the pattern is proven in Phase 4, replicate for Help Desk, Implementation Specialist, and Software Analyst. Each identity needs its own narrative anchor, genuinely differentiated project framings, role-appropriate skills with no cross-contamination, and a tailored resume PDF. Add each identity to the chooser when complete — not all at once.

**Delivers:** All 4 identities live in the chooser, each with complete content: role-specific hero, skills, 3–6 projects with identity-specific framing, downloadable tailored resume, CTA block. Certifications section on Help Desk and Implementation Specialist identities. Social proof / testimonials where sourced.

**Implements:** Content fills for remaining 3 identities in `identities.ts` and `projects.ts`, 3 additional resume PDFs, certifications section component

**Avoids:** Lazy copy-paste framings (Pitfall 2), stale resume files (Pitfall 7), four-identity content debt (Pitfall 5)

**Research flag:** No framework research needed. This phase is entirely content and copy work — the most time-consuming phase in the project.

---

### Phase 6: Polish, Accessibility, and Performance Audit

**Rationale:** A final sweep across all identity pages before treating the site as production-ready. Lighthouse on every page, CLS audit, `client:*` directive audit, all links verified, grammar and spelling check across all copy.

**Delivers:** All pages passing Lighthouse with no critical failures, all resume download links verified on production, all `client:*` directives audited and downgraded where appropriate, full copy review complete, dark mode verified across all identities, OG previews tested in Slack and LinkedIn.

**Avoids:** Over-eager hydration (Pitfall 12), CLS from fonts/images (Pitfall 14), SSR/browser API conflicts (Pitfall 11), broken links, grammar errors

**Research flag:** Standard patterns. Lighthouse and web.dev accessibility docs are sufficient reference.

---

### Phase Ordering Rationale

- **Data model first** because every other artifact depends on the typed schema; schema changes after components are built are expensive and cascade across all 4 identities
- **Design system before identities** because retrofitting visual design onto four built pages is significantly more expensive than designing once before building; contrast ratios and CLS prevention must be locked before content
- **Landing page before identities** because the chooser design needs validation with outsiders before identity pages are built — if the chooser UX is wrong, fixing it is cheap before the identities are built against it
- **One identity to completion before four** to validate the full pattern with real content before replicating; avoids the failure mode of four half-built identities where none is shippable
- **Polish phase last** because it depends on all pages existing with real content

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 2 (Design System):** Tailwind v4 `@theme` syntax and `size-adjust` font fallback technique for CLS prevention may warrant a targeted research step before designing the token set, particularly if the specific color palette or font choices are not yet resolved.

Phases with standard patterns (skip research-phase):
- **Phase 1:** Astro project scaffold, TypeScript data files, Vercel/Netlify deploy — fully documented in official guides
- **Phase 3:** nanostores setup and `ClientRouter` covered in official Astro docs
- **Phase 4:** Astro component authoring is standard; no novel integration
- **Phase 5:** Pure content work; no technical unknowns
- **Phase 6:** Lighthouse, WCAG, and performance auditing are standard workflows

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All choices verified against official Astro docs and Tailwind v4 release notes; version numbers confirmed current as of 2026-05-18 |
| Features | HIGH | Multiple independent recruiter research sources converge on the same table-stakes list; anti-features backed by specific recruiter behavior data |
| Architecture | HIGH | Data model, routing strategy, and component boundaries derived directly from Astro official docs; patterns verified against Context7 documentation |
| Pitfalls | HIGH | Sourced from Astro build failure guides, web.dev CLS documentation, recruiter UX research, and NN/G portfolio studies |

**Overall confidence:** HIGH

### Gaps to Address

- **Content for all four identities:** The biggest unknown. The data model is designed, but narrative anchors, project framings, and resume copy must be written before Phases 4 and 5 can be planned in detail. Treat content production as a planning prerequisite for those phases, not an implementation task.

- **Visual design direction:** "Bold and distinctive" is a constraint, not a specification. The specific color palette, typography choice, and layout geometry must be decided in Phase 2. This decision has cascading effects on every subsequent phase. If there is a reference design or aesthetic direction already in mind, surface it before Phase 2 begins.

- **Resume source files:** Four tailored resumes need to exist as PDFs before Phases 4 and 5 can ship. Resume writing should be a parallel track to development, not a Phase 4 task.

- **Hosting decision (Vercel vs Hostinger):** The `base` setting in `astro.config.mjs` depends on whether the site deploys to a root domain or a subdirectory. Decide before first deployment (Phase 1). Recommendation: Vercel for development; Hostinger migration decision can be deferred until after v1 is live.

- **Chooser copy and role labels:** The exact text on each chooser card determines whether visitors self-select correctly. This copy should be drafted and tested with outsiders before Phase 3 is declared complete — before identity pages are built against it.

---

## Sources

### Primary (HIGH confidence)
- Astro official docs via Context7 `/withastro/docs` — framework patterns, routing, content collections, deployment, View Transitions, nanostores recipe
- Tailwind CSS v4.0 release post (tailwindcss.com) — CSS-first config, `@theme`, Vite plugin
- Astro 5.2 blog (astro.build) — `@astrojs/tailwind` deprecation confirmation
- web.dev/articles/cls — Cumulative Layout Shift prevention
- Astro Islands architecture docs — `client:*` directive strategy
- Semrush canonical URL guide — path-based routing SEO rationale
- staticapps.org — hash routing and SEO implications

### Secondary (MEDIUM confidence)
- Open Doors Careers — recruiter portfolio review behavior (3-minute attention window, 5-second first impression)
- Scale.jobs — recruiter portfolio content expectations
- NN/Group — 7 portfolio mistakes (video research)
- Fueler.io — what US recruiters look for in a digital portfolio

### Tertiary (LOW confidence — directional, not prescriptive)
- UX Planet — design recruiter portfolio judgment in 5 seconds
- Toptal — UX portfolio tips
- Smashing Magazine — CLS fix strategies (corroborates web.dev primary source)

---

*Research completed: 2026-05-18*
*Ready for roadmap: yes*
