# Requirements: Adaptive Portfolio

**Defined:** 2026-05-18
**Core Value:** A single portfolio that speaks directly to each recruiter's specific hiring context — the same professional history positioned for four distinct roles.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Identity System

- [ ] **IDEN-01**: Visitor can select a professional role from a landing page identity chooser (Help Desk, Implementation Specialist, Software Engineer, Software Analyst)
- [x] **IDEN-02**: Each role has a dedicated stable URL (`/software-engineer`, `/help-desk`, `/implementation-specialist`, `/software-analyst`) — linkable directly from a resume
- [ ] **IDEN-03**: Each role view shows a tailored hero section with role-specific headline and positioning narrative

### Skills

- [ ] **SKIL-01**: Each role view shows a role-specific skills and competencies section (no skill bars — list or tag format only)
- [ ] **SKIL-02**: Each role view highlights relevant tools and technology stack for that role

### Projects

- [ ] **PROJ-01**: Each role view shows project cards framed with role-appropriate language, context, and impact
- [x] **PROJ-02**: Project data is structured as a shared data model with extensible per-role framing fields (easily modifiable if card structure changes)

### Resume

- [ ] **RESU-01**: Each role view provides a downloadable PDF resume specific to that identity
- [ ] **RESU-02**: Resume PDF filename matches the active identity (e.g., `Terry_Lippincott_Software_Engineer_Resume.pdf`)

### Design & Infrastructure

- [ ] **DSGN-01**: Bold, distinctive visual design — strong color and confident typography that stands out in a stack of portfolios
- [ ] **DSGN-02**: Mobile-responsive layout — all views work on phone and tablet
- [ ] **DSGN-03**: Open Graph meta tags per role — professional preview card when the role URL is shared in Slack, email, or a hiring doc

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Identity System

- **IDEN-04**: Last-visited role persisted in localStorage so return visitors land on their previous context
- **IDEN-05**: Per-identity color accent — each role has a distinct visual accent color for stronger differentiation

### Projects

- **PROJ-03**: Structured problem/role/outcome format per project card — explicit field layout for problem statement, contributor role, and measurable result

### Engagement

- **ENGM-01**: Contact/inquiry section — simple mailto link or contact form per identity
- **ENGM-02**: Simple analytics to track which identity views receive the most recruiter traffic

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Backend / server-side logic | Static-first constraint — no runtime server |
| CMS or admin panel | Content managed in code; no authoring UI needed |
| Blog / long-form writing | Not a content destination; focus is recruiter conversion |
| Authentication / user accounts | Public-only site |
| Skill bars or radar charts | Research-identified anti-feature — damages credibility |
| Global role-toggle in navigation | Undermines the identity-commitment model of the landing page chooser |
| Splash screens or heavy entrance animations | Delays content delivery; recruiter attention measured in seconds |
| Listing school/academic projects | Signals lack of real-world confidence for a professional with work history |
| Real-time personalization | Beyond the manual identity switch; over-engineering for this use case |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| IDEN-01 | Phase 3 | Pending |
| IDEN-02 | Phase 1 | Complete |
| IDEN-03 | Phase 2 | Pending |
| SKIL-01 | Phase 2 | Pending |
| SKIL-02 | Phase 2 | Pending |
| PROJ-01 | Phase 2 | Pending |
| PROJ-02 | Phase 1 | Complete |
| RESU-01 | Phase 2 | Pending |
| RESU-02 | Phase 2 | Pending |
| DSGN-01 | Phase 2 | Pending |
| DSGN-02 | Phase 2 | Pending |
| DSGN-03 | Phase 2 | Pending |

**Coverage:**
- v1 requirements: 12 total
- Mapped to phases: 12
- Unmapped: 0 ✓

---
*Requirements defined: 2026-05-18*
*Last updated: 2026-05-18 — traceability populated during roadmap creation*
