import type { Identity } from '../types/index.ts';

/**
 * The 4 portfolio identities.
 *
 * D-04: Each slug is a RoleSlug union member — a typo causes a TypeScript
 * build error, which enforces that resume URLs remain stable.
 *
 * D-03: All overlay fields are defined now with TODO placeholders.
 * Phase 2 fills in software-engineer content without touching this schema.
 * Phase 3 fills in the remaining 3 identities.
 */
export const identities: Identity[] = [
  {
    slug: 'software-engineer',
    displayName: 'Software Engineer',
    overlay: {
      headline: 'TODO: Software Engineer headline',
      bio: 'TODO: Software Engineer bio',
      skills: ['TODO'],
      tools: ['TODO'],
      projectHeadlines: {},
    },
  },
  {
    slug: 'help-desk',
    displayName: 'Help Desk',
    overlay: {
      headline: 'TODO: Help Desk headline',
      bio: 'TODO: Help Desk bio',
      skills: ['TODO'],
      tools: ['TODO'],
      projectHeadlines: {},
    },
  },
  {
    slug: 'implementation-specialist',
    displayName: 'Implementation Specialist',
    overlay: {
      headline: 'TODO: Implementation Specialist headline',
      bio: 'TODO: Implementation Specialist bio',
      skills: ['TODO'],
      tools: ['TODO'],
      projectHeadlines: {},
    },
  },
  {
    slug: 'software-analyst',
    displayName: 'Software Analyst',
    overlay: {
      headline: 'TODO: Software Analyst headline',
      bio: 'TODO: Software Analyst bio',
      skills: ['TODO'],
      tools: ['TODO'],
      projectHeadlines: {},
    },
  },
];
