# Feature Landscape: Adaptive Portfolio Website

**Domain:** Recruiter-facing portfolio site with multi-identity (role-based) audience routing
**Researched:** 2026-05-18
**Audience:** Hiring managers and recruiters arriving from job postings or LinkedIn

---

## Table Stakes

Features that hiring managers and recruiters expect. Missing any of these causes immediate drop-off or damages credibility. Research basis: 80% of recruiters spend under 3 minutes reviewing a portfolio; first impressions form in under 10 seconds.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Clear role/value headline in hero | Recruiters immediately need to know what you do. Generic openers ("I'm passionate about...") get dismissed instantly. | Low | Pass the 5-second test: what you do, for whom, at what level |
| About / professional bio | After evaluating work quality, hiring managers click About to assess fit as a person. A photo humanizes the candidate. | Low | Keep it professional-first; photo required |
| Projects / work samples (3–6 items) | Primary evidence of capability. Too few looks thin; too many overwhelms. Sweet spot is 3–7 curated items. | Medium | Quality over quantity; every project needs context |
| Project context: problem, role, outcome | Screenshots alone leave recruiters guessing. Each project needs: what the problem was, what you did, what resulted. | Medium | Even brief framing (3–4 sentences) is far better than none |
| Quantified results where possible | "85% of hiring managers value this above all else." Numbers make impact concrete: time saved, tickets resolved, uptime improved. | Low | Use what you have; don't fabricate; "reduced average resolution time by 40%" beats "improved support process" |
| Downloadable PDF resume | Many HR teams still process candidates through ATS by uploading PDFs. Making it hard to download costs you. | Low | PDF format, current, print-friendly, matches portfolio framing |
| Contact information visible and easy | Recruiters won't hunt for an email. Buried contact info = lost opportunity. | Low | Email (not phone — privacy risk), LinkedIn link, and possibly a mailto CTA |
| Mobile-responsive layout | 60%+ of web traffic is mobile. Recruiters review candidates on phones. | Medium | Test on real devices; min 375px width |
| Fast page load (under 3 seconds) | Bounce rates climb sharply after 3 seconds. Static-first architecture helps, but must be verified. | Low | Static output + CDN delivery makes this achievable by default |
| Working links (no 404s, no broken demos) | Broken links are a major red flag — signals carelessness. | Low | Must be actively maintained; biggest risk for any project demo |
| Professional writing (no grammar/spelling errors) | Mistakes undermine technical credibility immediately. | Low | Copy-edit everything; use a spell checker |
| Accessible images (alt text) | WCAG 2.1 AA is the accessibility standard for public websites; alt text is foundational. | Low | Required for compliance; also helps SEO |
| Readable color contrast | WCAG AA requires 4.5:1 ratio for body text. Poor contrast reads as low-quality design. | Low | Verify with contrast checker tool |
| LinkedIn profile link | Recruiters cross-reference portfolios with LinkedIn. Missing link creates friction. | Low | Should point to current, complete profile |

---

## Differentiators

Features that are not expected but create a competitive advantage. These separate a memorable portfolio from the pile.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Identity chooser landing page (4 roles)** | Single portfolio speaks directly to each recruiter's specific hiring context. Unusual enough to be memorable; demonstrates self-awareness about audience. | High | The core differentiator of this project. Requires per-role content strategy, not just visual variation |
| Role-specific project framing | Same underlying project work reframed with language and emphasis relevant to the viewer's role. A help desk recruiter cares about resolution, an engineer recruiter cares about architecture. | Medium | High impact, low technical cost — it's a writing and content strategy exercise |
| Role-specific skills/stack section | Avoids the credibility problem of listing every skill when applying for a focused role. Helps recruiter mentally checkmark requirements. | Low | Skills should mirror language from real job postings for each role |
| 4 downloadable tailored resumes | Resume matches the framing of the view the recruiter is already in — no cognitive mismatch between portfolio and resume. | Low | Highest ROI supporting feature of the multi-identity system |
| Bold, distinctive visual design | 94% of first impressions are design-based. Most developer portfolios are visually generic (dark theme, green text, same layout). Standing out is achievable without gimmicks. | Medium | Design must feel intentional, not chaotic — hierarchy and rhythm matter more than novelty |
| Social proof / testimonials | Quoted recommendations (particularly from LinkedIn where they're publicly verifiable) increase trust. Hiring managers note these add credibility beyond claims. | Low | Even 2–3 short quotes with name and title are effective. LinkedIn recommendations are especially credible. |
| Quantified project outcomes with specifics | Most portfolios describe work in vague terms. Specific metrics ("reduced ticket backlog by 30%", "implemented Jira for a 12-person team") are memorable and trustworthy. | Low | This is a writing discipline, not a technical feature |
| Open Graph / social preview metadata | When recruiter shares your link in Slack or LinkedIn, it renders a professional preview card instead of a blank box. Signals professionalism and attention to detail. | Low | og:title, og:description, og:image per route/role; 1200x600 image recommended |
| Dark mode support (system preference) | Respects user environment; signals technical competence. Automatic (prefers-color-scheme) is sufficient — no manual toggle required. | Low | Implement via CSS custom properties; do not require manual toggle |
| GitHub profile link (for Software Engineer identity) | Recruiters for engineering roles expect this. Direct link to active repos validates technical claims. | Low | Only surface prominently in the Software Engineer view |
| Certifications / credentials section | For Help Desk and Implementation Specialist roles, certifications (CompTIA, Jira, etc.) carry weight similar to a degree in software roles. | Low | Display as badges or a clean list; do not use skill bar graphs |
| Keyboard-navigable interface | Signals care about accessibility; also required for WCAG 2.1 AA. | Low | Tab order, focus rings, skip links |

---

## Anti-Features

Things to deliberately NOT build. Each one costs development time and either looks unprofessional or actively hurts conversion.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Skill bars / radar charts (e.g., "Python: 80%") | Inadvertently highlights weaknesses. Recruiters fixate on the gaps. There is no credible methodology behind the percentages. | List skills as a flat set of categories; let projects demonstrate depth |
| Hamburger menu on desktop | Hidden navigation frustrates recruiters reviewing 40+ portfolios in a session. They will not hunt for nav items. | Persistent, visible top navigation on desktop; hamburger acceptable on mobile only |
| Splash screen / loading animation before content | Adds friction before value is delivered. Recruiter attention is measured in seconds. | Serve content immediately; use skeleton screens only if genuinely needed |
| Autoplay audio or video with sound | Jarring, unprofessional, and often reviewed in open offices or during calls. | Use video with controls only; never autoplay sound |
| Generic "I'm passionate about design/code" hero text | Recruiters see hundreds of these. It communicates nothing. | Specific positioning: role, strength, context |
| Listing school/academic projects as primary work | For a professional with real work history, school projects signal lack of confidence or real-world experience. | Feature real projects; if an academic project is genuinely impressive, label it clearly and subordinate it |
| Age or location prominently displayed | Age creates bias risk; location that doesn't match job location creates immediate objections. | Omit age entirely; location is only relevant if you want to be geo-targeted |
| Fictional job titles ("Code Ninja", "UX Guru") | Reduces searchability; confuses recruiters; looks unprofessional. | Use plain, recognizable titles that match the role being applied for |
| Personal hobbies section | Consumes valuable screen space with information recruiters don't act on. | Use that space for project context or social proof |
| Blog or long-form writing section (unfilled) | An empty or abandoned blog signals that you started something and gave up. Worse than no blog at all. | Out of scope per PROJECT.md; if added later, only after there is real content to publish |
| Contact form requiring backend | Introduces a point of failure for a static site; server-side form processing is not in scope. | Simple mailto: link is sufficient and reliable |
| Role identity switcher in persistent nav | If a role toggle is always visible, it implies the visitor picked the wrong view or that the distinctions are superficial. The landing page chooser model correctly commits the visitor to a context. | Landing page chooser only; no global identity toggle on inner pages |
| Infinite scroll for projects | Breaks recruiters' ability to scan all work at a glance and get a complete picture. | Show all 3–6 projects on one scrollable view; no pagination required |
| Blurry, low-resolution screenshots | Signals lack of pride in your own work; looks careless. | Use 2x/retina-ready images; compress with modern formats (WebP) |
| Complex entrance animations on every element | Adds visual noise, delays content visibility, and reads as overdesigned. | One or two subtle transitions on first load; after that, no motion unless it communicates something |
| Cookie consent banners (if not needed) | Static site with no tracking doesn't require GDPR consent. Adding one unnecessarily adds friction. | Only add if analytics or third-party scripts are added that require it |

---

## Multi-Identity System Considerations

The landing page identity chooser is the defining feature of this portfolio. These are feature-level considerations specific to making that system work effectively.

### Identity Routing Requirements

| Requirement | Why It Matters | Complexity | Notes |
|-------------|---------------|------------|-------|
| Landing page clearly communicates the choice | Recruiter must understand within 3 seconds that they are selecting a role lens, not the candidate's identity | Low | Copy is the hardest part; design should support the copy, not lead it |
| Each role view has a distinct but coherent URL | Recruiter can bookmark or share `yourname.com/software-engineer` and the link lands correctly | Low | `/help-desk`, `/implementation-specialist`, `/software-engineer`, `/software-analyst` |
| Role view is self-contained | After choosing a role, recruiter should never need to return to the landing page. Everything they need (hero, skills, projects, resume, contact) is in that view. | Medium | Navigation within a role view should be flat and complete |
| Return path to landing page exists | Some recruiters will want to see another role view. A subtle "view as a different role" link prevents a dead end without creating a persistent switcher. | Low | Unobtrusive; secondary; not in primary nav |
| Resume download matches role view | A recruiter in the Software Engineer view should download the Software Engineer resume, not a generic one. The filename should also reflect the role (e.g., `Terry_Lippincott_Software_Engineer_Resume.pdf`). | Low | Prevents the mismatch between what they just read and what they download |
| Project titles/descriptions use role-appropriate language | Help Desk recruiter responds to "reduced ticket resolution time"; Software Engineer recruiter responds to "refactored legacy API". Same project; different framing. | Low | Content authoring discipline, not a technical problem |
| Skills section reflects role-expected stack | A help desk role view should not prominently list software architecture skills. A software engineer view should not lead with ITSM tools. | Low | Per-role skill lists; curated, not exhaustive |
| No orphaned identity states | If a recruiter somehow lands on a role-specific URL without going through the chooser, they should still see a coherent page with a path back to the chooser | Low | Handle directly via page structure; not a routing edge case requiring JavaScript |

### Content Architecture for Multi-Identity

| Layer | Strategy | Applies To |
|-------|----------|------------|
| Shared project data | Projects are defined once with all metadata; each role view applies its own framing | All 4 identities |
| Role-specific copy | Hero headline, bio, skills list, project descriptions — authored per role | Per identity |
| Role-specific resume | 4 distinct PDF files built from the same experience, emphasized differently | Per identity |
| Consistent visual identity | Same color palette, typography, and design system across all role views — different content, same brand | All 4 identities |

---

## MVP Feature Priority

For v1 (one identity fully built with real content):

**Must ship:**
1. Landing page identity chooser with 4 role options
2. One fully built role view (Software Engineer recommended as proof-of-concept — most content-rich)
3. Role-specific hero, bio, and skills section
4. 3–6 projects with problem/role/outcome framing
5. Downloadable PDF resume for the built identity
6. Contact email + LinkedIn link
7. Mobile responsive layout
8. Working Open Graph meta tags per role

**Scaffolded but unfilled (3 remaining identities):**
- Pages with correct URLs (`/help-desk`, `/implementation-specialist`, `/software-analyst`)
- Placeholder copy that communicates "coming soon" without looking abandoned
- Resume downloads pending real content

**Defer explicitly:**
- Testimonials/social proof (high value but requires sourcing content — phase 2)
- Dark mode (low effort but not blocking — add in polish phase)
- GitHub link section (only relevant to Software Engineer view — add with that content)
- Analytics (optional; only adds complexity without changing visitor experience)

---

## Feature Dependencies

```
Landing page chooser → Role-specific URLs
Role-specific URLs → Per-role content (hero, skills, projects)
Per-role content → Resume download (resume must match the role framing)
Projects section → Case study copy (problem, role, outcomes per identity)
Open Graph tags → Per-role og:image assets (one per identity)
Social proof → External sourcing (LinkedIn recommendations, colleague quotes)
```

---

## Sources

- [How Recruiters and Hiring Managers Actually Look at Your Portfolio](https://blog.opendoorscareers.com/p/how-recruiters-and-hiring-managers-actually-look-at-your-portfolio)
- [12 Things to Remove From Your Portfolio Website](https://mattolpinski.com/articles/fix-your-portfolio/)
- [Portfolio Content for Tech Jobs: What Recruiters Want](https://scale.jobs/blog/portfolio-content-for-tech-jobs-what-recruiters-want)
- [What US Recruiters Look for in a Digital Portfolio](https://fueler.io/blog/what-us-recruiters-look-for-in-a-digital-portfolio)
- [How to Build a Frontend Developer Portfolio (DEV Community)](https://dev.to/siddheshcodes/frontend-developer-portfolio-tips-for-2025-build-a-stunning-site-that-gets-you-hired-3hga)
- [7 Portfolio Mistakes That Could Hurt Your UX Job Search (NN/G)](https://www.nngroup.com/videos/7-portfolio-mistakes/)
- [Mistakes Killing Your Portfolio Conversion Rate](https://techiets.com/blog/mistakes-killing-your-portfolio-conversion-rate-and-fixes)
- [Portfolio vs Resume: Key Differences](https://www.tealhq.com/post/portfolio-vs-resume)
- [Open Graph SEO: Maximize Social Media Engagement](https://nogood.io/blog/open-graph-seo/)
- [How to Use Testimonials and Social Proof in Your Portfolio](https://www.journoportfolio.com/blog/how-to-use-testimonials-and-social-proof-to-supercharge-your-writing-portfolio/)
- [Website Hero Section Best Practices](https://prismic.io/blog/website-hero-section)
- [How to Make an IT Portfolio](https://elevenrecruiting.com/how-to-make-an-it-portfolio/)
- [Web Accessibility Best Practices 2025](https://www.broworks.net/blog/web-accessibility-best-practices-2025-guide)
