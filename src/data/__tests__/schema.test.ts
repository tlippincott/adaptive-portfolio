/**
 * Schema behavioral tests for Task 2 (TDD RED phase)
 *
 * These tests verify the runtime behavior of the typed data stubs:
 * - identities array exports exactly 4 items with the correct slug values
 * - projects array exports 3+ items each with a required id field
 * - Every identity slug is a member of the valid RoleSlug union values
 *
 * TypeScript compile-time enforcement (invalid slug = build error) is
 * verified separately by running `npm run build` with a deliberate typo.
 */

import { describe, it, expect } from 'vitest';
import { identities } from '../identities.ts';
import { projects } from '../projects.ts';

const VALID_SLUGS = [
  'software-engineer',
  'help-desk',
  'implementation-specialist',
  'software-analyst',
] as const;

describe('identities data contract', () => {
  it('exports exactly 4 identity objects', () => {
    expect(identities).toHaveLength(4);
  });

  it('contains all 4 valid role slugs', () => {
    const slugs = identities.map((i) => i.slug);
    expect(slugs).toEqual(expect.arrayContaining([...VALID_SLUGS]));
  });

  it('maps to exactly the expected slugs in declaration order', () => {
    const slugs = identities.map((i) => i.slug);
    expect(slugs).toEqual([
      'software-engineer',
      'help-desk',
      'implementation-specialist',
      'software-analyst',
    ]);
  });

  it('each identity has a non-empty displayName', () => {
    for (const identity of identities) {
      expect(identity.displayName).toBeTruthy();
    }
  });

  it('each identity has a complete overlay object', () => {
    for (const identity of identities) {
      expect(identity.overlay).toBeDefined();
      expect(typeof identity.overlay.headline).toBe('string');
      expect(typeof identity.overlay.bio).toBe('string');
      expect(Array.isArray(identity.overlay.skills)).toBe(true);
      expect(Array.isArray(identity.overlay.tools)).toBe(true);
      expect(typeof identity.overlay.projectHeadlines).toBe('object');
    }
  });
});

describe('projects data contract', () => {
  it('exports at least 3 project objects', () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
  });

  it('each project has a required id field', () => {
    for (const project of projects) {
      expect(project.id).toBeTruthy();
    }
  });

  it('each project has required base fields', () => {
    for (const project of projects) {
      expect(typeof project.name).toBe('string');
      expect(typeof project.dateRange).toBe('string');
      expect(typeof project.description).toBe('string');
      expect(typeof project.overlays).toBe('object');
    }
  });
});
