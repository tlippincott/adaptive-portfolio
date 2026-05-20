/**
 * Core data schema for the Adaptive Portfolio.
 *
 * D-04: RoleSlug is a union type enforced at compile time.
 * A typo in any data file causes a TypeScript build error.
 * These are the stable URL slugs linked from resumes — do not change.
 */
export type RoleSlug =
  | 'software-engineer'
  | 'help-desk'
  | 'implementation-specialist'
  | 'software-analyst';

/**
 * Per-role framing layer for both identities and projects.
 * Each field is populated with real content in Phase 2 (Software Engineer)
 * and Phase 3 (remaining identities). Phase 1 uses TODO placeholders.
 */
export interface RoleOverlay {
  /** One-line positioning headline for this role — shown in the hero section. */
  headline: string;
  /** 2–4 sentence bio framed for this role's recruiter audience. */
  bio: string;
  /** Ordered list of skills/technologies relevant to this role. */
  skills: string[];
  /** Tools and platforms used, relevant to this role. */
  tools: string[];
  /**
   * Maps project id to a role-framed headline for that project.
   * Empty object is valid — Phase 2 fills in software-engineer framing.
   */
  projectHeadlines: Record<string, string>;
}

/**
 * One of the 4 portfolio identities (role views).
 * Phase 1: all 4 objects exist with TODO placeholder overlay content.
 * Phase 2: software-engineer overlay filled with real content.
 * Phase 3: remaining 3 overlays filled with real content.
 */
export interface Identity {
  /** Stable URL slug — used as the route param in [role].astro. */
  slug: RoleSlug;
  /** Human-readable role name displayed in UI (e.g., "Software Engineer"). */
  displayName: string;
  /** Role-specific positioning content for this identity view. */
  overlay: RoleOverlay;
}

/**
 * A project or work sample shown in the portfolio.
 * Base fields are role-neutral. Per-role framing lives in overlays.
 *
 * D-01: No data duplication — one project record, multiple role frames.
 */
export interface Project {
  /** Stable identifier used as key in projectHeadlines records. */
  id: string;
  /** Role-neutral project name. */
  name: string;
  /** Date or date range (e.g., "2024 – present"). */
  dateRange: string;
  /** Optional URL to the live project or case study. */
  url?: string;
  /** Role-neutral base description of what was built. */
  description: string;
  /**
   * Per-role framing overlays. Empty object is valid in Phase 1.
   * Phase 2 fills in software-engineer framing. Partial allows any
   * subset of roles to be framed without requiring all 4.
   */
  overlays: Partial<Record<RoleSlug, RoleOverlay>>;
}
