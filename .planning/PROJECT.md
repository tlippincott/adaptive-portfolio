# Adaptive Portfolio

## What This Is

A static-first portfolio website with an identity chooser landing page. Recruiters and hiring managers select which professional role they're evaluating — Help Desk, Implementation Specialist, Software Engineer, or Software Analyst — and are routed into a tailored view that presents the same underlying work reframed for that role, with role-specific skills, project positioning, and a downloadable resume.

## Core Value

A single portfolio that speaks directly to each recruiter's specific hiring context — the same professional history positioned for four distinct roles.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Landing page identity chooser (4 roles: Help Desk, Implementation Specialist, Software Engineer, Software Analyst)
- [ ] Role-specific hero / positioning headline and bio per identity
- [ ] Role-specific skills and stack section per identity
- [ ] Projects section with same projects reframed per selected identity
- [ ] Downloadable resume per identity (4 tailored resumes)
- [ ] Bold, distinctive visual design — stands out from a typical portfolio stack
- [ ] v1: One identity fully built with real content (proof of concept)
- [ ] Remaining 3 identities scaffolded and filled in

### Out of Scope

- Backend / server-side logic — static-first means no server at runtime
- CMS or admin panel — content managed in code/files
- Blog or long-form writing section — not a content destination
- Contact form with server processing — simple mailto link sufficient
- Authentication / user accounts — public-only site
- Real-time or dynamic personalization (beyond the manual identity switch)

## Context

- User has an existing WordPress site on Hostinger but is open to a modern static deployment
- Content starting point: rough notes and existing resume; v1 will use one identity with real content, remaining identities as structured placeholders
- All four roles draw on the same underlying experience and project work — the differentiation is framing, emphasis, and narrative, not different careers
- Audience: recruiters and hiring managers arriving from job postings or LinkedIn, not developers or peers

## Constraints

- **Static-first**: No runtime server — output must be deployable as static files
- **Tech stack**: JavaScript framework preferred (Astro recommended for static output and zero-JS-by-default philosophy); open to alternatives
- **Hosting**: Hostinger existing option; Vercel or Netlify preferred for JS framework workflows (auto-deploy, preview URLs)
- **Content**: Real content available for one identity at launch; other identities launch as placeholders until filled

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Landing page chooser (not nav toggle) | Visitor commits to a context upfront; cleaner per-identity experience vs persistent switcher that implies ambiguity | — Pending |
| One identity fully built for v1 | Prove the concept with real content before replicating across 4 identities | — Pending |
| Astro recommended as framework | Static output by default, component-based, zero JS shipped unless needed, deploys to any static host including Hostinger | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-18 after initialization*
