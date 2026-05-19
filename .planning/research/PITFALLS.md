# Domain Pitfalls: Static-First Adaptive Portfolio

**Domain:** Multi-identity static portfolio site targeting recruiters
**Researched:** 2026-05-18
**Scope:** Multi-identity approach, content maintenance, recruiter UX, performance, static site (Astro) technical

---

## Multi-Identity Pitfalls

### Pitfall 1: The Identity Chooser as Friction Wall

**What goes wrong:** A landing page that requires visitors to make a decision before seeing any content creates an immediate drop-off point. Recruiters arriving from a job posting link have 15–30 seconds of patience. If the chooser is visually heavy, slow to load, unclear in what the choices mean, or requires scrolling to understand, a significant portion will close the tab rather than commit.

**Why it happens:** Designers treat the chooser as the product's "interesting" centerpiece and over-invest in animation and visual weight. The chooser is actually a routing mechanism — its job is to disappear quickly.

**Consequences:** Recruiter for the Software Engineer role never reaches the Software Engineer identity. The most compelling content is hidden behind a gate nobody crosses.

**Warning signs:**
- The landing page has more visual complexity than the identity pages themselves
- The chooser requires more than two seconds to understand what the four options are
- Role labels are abstract ("Generalist" vs concrete "Help Desk Support")
- Hover states or animations delay the click interaction

**Prevention:**
- The chooser must communicate each role in one line or less with zero jargon
- Clicking a role card should navigate instantly — no interstitial animation
- Treat the landing page as infrastructure, not content; it should be the simplest page on the site
- Consider including role subtitles: "Help Desk — IT Support & End-User Services" for immediate recognition
- Test: Can a recruiter who doesn't know you figure out which card to click in under 3 seconds?

**Phase:** Landing page / identity chooser phase (Phase 1 or earliest identity work)

---

### Pitfall 2: Identities That Feel Fake or Inconsistent

**What goes wrong:** Presenting four professional identities from the same experience creates a risk that any one identity feels thin, padded, or inconsistent with the others if a recruiter happens to click around. The "same projects reframed" approach works only if the reframing is disciplined — if the Help Desk identity mentions a software architecture decision that doesn't fit that frame, or if the Software Engineer identity undersells technical depth to avoid contradicting the Analyst framing, the identity collapses.

**Why it happens:** Content is written once and lazily adapted. The Help Desk framing for a project uses the same bullet points as the Engineer framing with one word swapped.

**Consequences:** Recruiters are pattern-matchers. A framing inconsistency signals either dishonesty or confusion about your own career narrative — either damages credibility.

**Warning signs:**
- Project descriptions are identical across identities with only job-title nouns changed
- Skills sections contain technologies that don't fit the stated identity (e.g., Docker listed on Help Desk identity)
- The bio for each identity is a different flavor of "passionate professional" without concrete differentiators

**Prevention:**
- For each identity, write a one-sentence narrative anchor before writing any content: "This identity's claim is: [specific value proposition]." All content must serve that anchor.
- Skills sections should be genuinely identity-specific — remove anything that doesn't reinforce the frame
- Projects should emphasize different aspects, not repeat the same aspects with synonyms
- Have someone who hasn't worked with you read one identity and say back what they think you do — if they're wrong or vague, the framing failed

**Phase:** Content definition phase, before any identity is fully built

---

### Pitfall 3: Assuming Visitors Self-Select Correctly

**What goes wrong:** The entire site architecture assumes recruiters know which role they're hiring for and will select the correct identity. In practice, a recruiter for a hybrid "IT Project Coordinator" role may not know whether to choose Implementation Specialist or Software Analyst. They may choose randomly, get a mismatched identity, and leave — concluding the candidate isn't a fit, when they actually were.

**Why it happens:** The designer (you) fully understands the four identities and their boundaries. The visitor has no such map.

**Consequences:** Relevant candidates never connect with the right content. The multi-identity approach produces worse results than a single generalist portfolio.

**Warning signs:**
- The four role labels are meaningful to you but not obviously distinct to an outsider
- There is no fallback for "I'm not sure which applies" visitors
- The chooser provides no context about what differentiates the four paths

**Prevention:**
- Add brief descriptor copy under each role card (one sentence maximum): what kinds of jobs this view is optimized for
- Consider a "not sure?" micro-path that routes to the most-common identity or a contact prompt
- The role labels must use the exact language recruiters use in job postings, not internal career framings
- Test with someone outside your industry: watch which card they choose and whether they hesitate

**Phase:** Landing page design and content phase

---

### Pitfall 4: The Chooser Breaks Direct Links

**What goes wrong:** When a recruiter shares your portfolio ("check out this candidate"), the link they share is the landing page root. The receiving recruiter must make the identity choice without knowing which identity the sender intended. Or worse: you include your portfolio URL on your resume, which means a recruiter arriving from a Software Engineer job posting must navigate a chooser before reaching the engineer content.

**Why it happens:** The identity routing works well for cold visitors but creates friction for directed referrals and resume links.

**Consequences:** Resume links become less effective. You have four tailored resumes but only one portfolio URL to put on each, and that URL still requires a choice.

**Prevention:**
- Each identity must have a stable, direct URL (e.g., `/engineer`, `/analyst`) that can be linked from the corresponding resume
- The resume for the Software Engineer role should link to `/engineer` directly, not to the root
- Share the identity-specific URL in job applications, not the root chooser
- Canonical URLs per identity are a requirement, not an enhancement

**Phase:** URL routing and architecture phase (establish this before content)

---

## Content Pitfalls

### Pitfall 5: The Four-Identity Content Debt Trap

**What goes wrong:** Building all four identities as separate content silos means that when your experience changes (new job, new project, new skill), you have four places to update. In practice, this doesn't happen. Three identities go stale while one gets maintained. A recruiter clicking the Analyst identity six months after launch sees outdated projects and a stale resume.

**Why it happens:** Initial enthusiasm drives complete build-out of all four identities. Maintenance is an afterthought with no system.

**Consequences:** Stale content actively damages credibility — it signals inactivity or dishonesty. A recruiter who notices dates or project descriptions don't match LinkedIn will distrust everything.

**Warning signs:**
- Content is duplicated across identity files with no shared source
- Resumes are four separate files with no generation system
- Project content is copy-pasted and edited manually per identity
- There is no "update checklist" for when you change a project

**Prevention:**
- Architect content as shared data with identity-specific display layers — a single project record with per-identity `title`, `description`, `emphasis` fields
- Experience section (employer, dates, role) should have one source of truth; only framing text differs
- Establish a rule: any update to one identity triggers a review of all four. Create a checklist.
- Resume generation should be driven from the same data source as the site; resumes are not maintained separately
- Version-control your content with commit messages that note which identities were affected

**Phase:** Content architecture phase (before first identity is built — the data model decision)

---

### Pitfall 6: Placeholder Content at Launch Damages the Live Identities

**What goes wrong:** Launching with one real identity and three with placeholder text ("Coming soon" or lorem ipsum filler) is the plan. The risk: a recruiter who is on the fence clicks around, lands on a placeholder identity, and concludes the site is abandoned or unprofessional. The one polished identity fails to recover.

**Why it happens:** "Coming soon" feels neutral but reads as "not ready" to a skeptical evaluator.

**Consequences:** The credibility of the live identity is undermined by visible incompleteness elsewhere on the same domain.

**Warning signs:**
- Placeholder identities are accessible from the main chooser without warning
- Identity pages show empty sections with visible template structure
- The chooser has no indication that some identities are in progress

**Prevention:**
- Three options for handling incomplete identities:
  1. Hide them from the chooser entirely until content is ready (simplest, recommended for v1)
  2. Mark them as "in progress" on the chooser with a contact CTA instead of a full page
  3. Scaffold with real content even if thin — no placeholders, just shorter honest content
- Do not link to incomplete identity pages from anywhere public until they're real
- v1 recommendation: launch with one identity in the chooser, three marked "coming soon" with a brief explanation — this reads as intentional, not abandoned

**Phase:** v1 launch scope decision (before the chooser is built)

---

### Pitfall 7: Resume Files Become Stale or Mislinked

**What goes wrong:** Four downloadable resume PDFs are committed to the repository. Six months later, two of them are updated locally but never re-committed. Or the file paths change during a site restructure and the download links 404. Or the recruiter downloads a file named `resume_final_v3_UPDATED.pdf`.

**Why it happens:** PDF file management is manual and outside the normal development workflow.

**Consequences:** A recruiter downloads an outdated resume. Broken download links are an immediate credibility failure — if you can't maintain a working link, the recruiter wonders what else is broken.

**Warning signs:**
- Resume PDFs are committed as binary files with no version control policy
- Download links use hardcoded filenames that don't reflect identity (e.g., `resume.pdf` instead of `resume-engineer.pdf`)
- No build step validates that resume files exist at their expected paths

**Prevention:**
- Establish a naming convention: `resume-[identity-slug].pdf` and never deviate
- Add a build-time check that verifies all four resume files exist at their expected paths — fail the build if missing
- Store resume source (Word or Google Doc) alongside the repository with a clear update protocol
- Consider using Astro's `public/` folder with a consistent path and redirects if paths ever change

**Phase:** Asset management decisions before first resume download feature is built

---

## UX Pitfalls (Recruiter Audience)

### Pitfall 8: Bold Design That Obscures Content

**What goes wrong:** The goal of "bold, distinctive visual design" conflicts directly with the recruiter's need to extract information in seconds. High-contrast color schemes with low text contrast, oversized decorative typography that's hard to scan, animations that delay content render, and unconventional navigation that requires learning — all of these make the recruiter work harder. Recruiters are not the audience for portfolio design flexing.

**Why it happens:** The designer wants to stand out and treats the portfolio as a design showcase. The audience is not other designers — it's HR generalists and technical hiring managers who are skimming 50 candidates.

**Consequences:** The recruiter judges the site as "hard to read" and moves on. The candidate is filtered before content is evaluated.

**Warning signs:**
- Text contrast ratio below 4.5:1 for body copy (WCAG AA minimum)
- Page load involves visible animation before content is readable
- Navigation doesn't use expected conventions (top nav or sidebar with clear labels)
- Role/title/skills are not scannable in the first viewport without scrolling

**Prevention:**
- "Bold" should apply to visual personality (color palette, layout geometry, typography weight) not to readability-damaging choices
- Every design decision should pass this test: can a recruiter extract the key information (role, experience, top skills) in 10 seconds without any interaction?
- Use motion sparingly and only after content is readable — no loading animations that gate content
- Typography hierarchy must be functional first: name, role, key skills, project titles must scan visually at a glance

**Phase:** Design system / visual direction phase

---

### Pitfall 9: Hero Section That Doesn't Answer the Recruiter's Question

**What goes wrong:** The identity page hero spends words on values, passion, or personality instead of immediately answering the recruiter's question: "Is this person the kind of candidate I'm looking for?" Phrases like "passionate problem-solver who loves collaboration" are invisible to recruiters — they read the same thing in every application.

**Why it happens:** Job seekers are told to "show personality" and confuse personality expression with professional clarity.

**Consequences:** The recruiter's 5-second decision window closes without a clear signal of fit. They move on.

**Warning signs:**
- The hero bio contains the word "passionate," "driven," or "collaborative" as a primary descriptor
- The hero does not include years of experience, specific domain, or a concrete skill anchor
- The headline is your name and role title only, with no value proposition

**Prevention:**
- Each identity hero must answer in one or two sentences: what you do, for how long, for what kinds of organizations, and what result you deliver
- Example strong anchor: "8 years supporting enterprise Windows environments — specializing in rapid diagnosis and same-day resolution for high-priority incidents"
- Draft the hero last, after all project and skills content is written — the hero should summarize what the page proves, not assert what the page might prove

**Phase:** Content writing phase, per identity

---

### Pitfall 10: No Clear Next Action After Content

**What goes wrong:** A recruiter reaches the end of an identity page impressed, and there is no obvious next step. The contact mechanism is a mailto link buried in a footer. There is no CTA after the projects section. The recruiter closes the tab intending to find the email and then forgets.

**Why it happens:** Portfolio sites focus on showcasing content and treat contact as an afterthought.

**Consequences:** Interested recruiters convert at a lower rate than they should. The portfolio does its job but fails to close.

**Warning signs:**
- The only contact option is a footer mailto link
- There is no CTA button or prompt at the bottom of the identity page content
- Social/LinkedIn link is not prominently placed

**Prevention:**
- Place a CTA block after the projects section: "Interested in [Role Identity]? Let's talk." with email and LinkedIn links as large, tappable targets
- The mailto link should pre-populate subject line with the identity: `?subject=Re: Help Desk Role Inquiry`
- Include resume download in the CTA block — the recruiter should be able to get everything they need from one place

**Phase:** Per-identity page layout phase

---

## Technical Pitfalls (Astro / Static Site)

### Pitfall 11: Mixing Static and SSR Rendering Accidentally

**What goes wrong:** Astro's default is static output, but importing a package that uses browser APIs (`window`, `document`) during server-side component rendering causes a build failure with an opaque error. This is common when adding analytics, scroll libraries, or any third-party widget that assumes a browser environment.

**Why it happens:** Developers import packages without checking whether they are SSR-safe. The error messages can be confusing and don't always point to the offending import.

**Consequences:** Build fails before deploy. On platforms with auto-deploy from git, a broken build silently prevents updates from going live.

**Warning signs:**
- Build error mentions `window is not defined` or `document is not defined`
- A new package was added immediately before the failure

**Prevention:**
- Use `client:only="[framework]"` directive for any component that requires browser APIs
- Move any filesystem or node-specific work into `.astro` frontmatter and pass as props
- Keep a list of all third-party packages and verify SSR compatibility before adding

**Phase:** Any phase that adds third-party integrations (analytics, animations, contact forms)

---

### Pitfall 12: Using `client:load` as the Default Hydration Strategy

**What goes wrong:** Developers default to `client:load` on every interactive component because "it just works." On a portfolio site this is unnecessary — most interactive elements (nav, scroll effects, theme toggle) don't need to hydrate before the page is fully visible.

**Why it happens:** The simplest directive is `client:load` and it's the first one listed in documentation examples.

**Consequences:** JavaScript bundle ships and executes on page load for components that don't need it, increasing Time to Interactive and potentially failing Core Web Vitals. This is particularly visible on mobile on slower connections — the exact situation a recruiter may be in.

**Prevention:**
- Default strategy: `client:visible` for components below the fold, `client:idle` for non-critical components
- Reserve `client:load` only for components required for first-user interaction (e.g., a mobile nav trigger above the fold)
- At the end of any phase, audit all `client:*` directives and downgrade any that don't need eager loading

**Phase:** Any phase building interactive components

---

### Pitfall 13: Content Collections Schema Drift

**What goes wrong:** Identity content is structured as Markdown or JSON files with frontmatter. Early in the project, the schema is loose. As identities are added, fields are named inconsistently (`skills` vs `skillsList` vs `skill_areas`), types drift (a date as a string in one file, a proper date in another), and the build starts throwing schema validation errors that block deployment.

**Why it happens:** Content is added incrementally without a locked schema. The first identity establishes informal conventions that the second and third don't follow.

**Consequences:** Build failures when adding new content. Worse: inconsistent data that renders incorrectly without failing (one identity shows skills, another renders an empty list silently).

**Prevention:**
- Define the complete content schema before writing any content for any identity
- Use Zod schemas in `src/content/config.ts` from day one — let the build enforce the contract
- Treat schema changes as breaking changes: update all existing content files when the schema evolves
- Use TypeScript types derived from the Zod schema in components to catch mismatches at development time

**Phase:** Content architecture phase (before first identity content is written)

---

### Pitfall 14: Cumulative Layout Shift from Fonts and Images

**What goes wrong:** Custom fonts (especially display fonts for a bold design) load after initial render, causing the layout to reflow and shift. Images without explicit dimensions do the same. Both cause CLS (Cumulative Layout Shift) scores that hurt Core Web Vitals, but more practically, they create a janky first impression on the recruiter's screen — the page appears to "jump" as they're reading.

**Why it happens:** Fonts are added via CSS `@import` or `<link>` without `preload`. Images are sized with CSS only, without explicit `width`/`height` HTML attributes.

**Consequences:** Poor Core Web Vitals scores (not critical for a portfolio, but non-zero impact). More importantly, visible layout jank damages the "polished and professional" impression the site is designed to create.

**Warning signs:**
- Custom display fonts and no `<link rel="preload">` for them
- Images added without explicit width and height attributes in the markup
- Layout shifts visible during page load in Chrome DevTools Performance tab

**Prevention:**
- Preload critical fonts with `<link rel="preload" as="font">` in the document `<head>`
- Use `size-adjust` CSS property to size fallback fonts to match the web font metrics, preventing reflow
- All `<img>` elements and Astro `<Image>` components must have explicit `width` and `height`
- Run Lighthouse on every identity page before declaring any phase complete

**Phase:** Design system phase; verify in every identity build phase

---

### Pitfall 15: Resume PDF Paths Breaking on Deploy

**What goes wrong:** Resume PDFs stored in `public/` deploy correctly locally but break on production if the `base` path is misconfigured (common on GitHub Pages or Hostinger subdirectory deployments). The link renders as `/resume-engineer.pdf` but the actual path is `/portfolio/resume-engineer.pdf`.

**Why it happens:** `base` configuration in `astro.config.mjs` is not set when deploying to a subdirectory. Local development always serves from root so the bug is invisible locally.

**Consequences:** Every resume download link 404s on production. Recruiters get broken downloads — a critical failure for the site's primary conversion goal.

**Warning signs:**
- Deploying to a subdirectory path (not the root of a domain)
- Download links use absolute `/` paths without Astro's `base` prefix helpers

**Prevention:**
- Set `base` in `astro.config.mjs` to match the deployment path from day one
- Use Astro's `import.meta.env.BASE_URL` prefix for all internal links and asset paths
- Test a production build locally with `astro preview` before the first deploy
- Add a smoke test: after each deploy, verify all four resume download links work

**Phase:** Initial deployment setup; re-verify after any hosting change

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|---|---|---|
| Landing page / identity chooser | Chooser as friction wall (Pitfall 1); Role label clarity (Pitfall 3) | Keep chooser minimal; test with outsiders before building identity pages |
| URL routing architecture | Direct link breakage (Pitfall 4) | Define identity URL slugs before any content work |
| Content data model | Four-identity content debt (Pitfall 5); Schema drift (Pitfall 13) | Shared data model with per-identity fields; Zod schema locked before first content |
| v1 launch scope | Placeholder content damage (Pitfall 6) | Hide or clearly mark incomplete identities — do not link to them |
| Visual design system | Bold design obscuring content (Pitfall 8) | Contrast ratios enforced; test scannability before implementation |
| Per-identity content writing | Fake/inconsistent identities (Pitfall 2); Weak hero (Pitfall 9) | Narrative anchor per identity; hero written last |
| Resume download feature | Stale/mislinked resumes (Pitfall 7); Path breakage on deploy (Pitfall 15) | Naming convention + build-time existence check |
| Any third-party integration | SSR/browser API conflict (Pitfall 11) | Check SSR compatibility before adding any package |
| Interactive components | Over-eager hydration (Pitfall 12) | Default to `client:visible`; audit before each phase ships |
| Initial deployment | Base path misconfiguration (Pitfall 15) | Set `base` in astro.config.mjs immediately; smoke test every deploy |

---

## Sources

- UX Planet — How Design Recruiters Judge Portfolios: https://uxplanet.org/how-design-recruiters-judge-your-ux-portfolio-in-5-seconds-59f77143ce1e
- Open Doors Careers — How Recruiters Actually Look at Portfolios: https://blog.opendoorscareers.com/p/how-recruiters-and-hiring-managers-actually-look-at-your-portfolio
- BetterLink Blog — Astro Build Failures Guide: https://eastondev.com/blog/en/posts/dev/20251203-astro-build-failures-guide/
- Jan Miksovsky — Static Site Generators Like Astro Are Actually Pretty Complex: https://jan.miksovsky.com/posts/2025/04-14-astro.html
- web.dev — Cumulative Layout Shift: https://web.dev/articles/cls
- Sprig — Drop-off Analysis: https://sprig.com/blog/drop-off-analysis
- Toptal — Craft an Outstanding UX Portfolio: https://www.toptal.com/designers/ux/ux-portfolio-tips-recruiter
- Smashing Magazine — How To Fix Cumulative Layout Shift Issues: https://www.smashingmagazine.com/2021/06/how-to-fix-cumulative-layout-shift-issues/
- Astro Docs — Islands Architecture: https://docs.astro.build/en/concepts/islands/
- Astro Docs — Content Collections: https://docs.astro.build/en/guides/content-collections/
