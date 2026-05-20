import type { Project } from '../types/index.ts';

/**
 * Portfolio projects with shared base fields and per-role overlay structure.
 *
 * D-01: One project record, multiple role frames — no data duplication.
 * D-03: Overlays are empty in Phase 1. Phase 2 fills in software-engineer
 * framing for each project without modifying these base records.
 */
export const projects: Project[] = [
  {
    id: 'portfolio-site',
    name: 'Adaptive Portfolio',
    dateRange: '2024 – present',
    url: undefined,
    description: 'TODO: base project description',
    overlays: {},
  },
  {
    id: 'help-desk-kb',
    name: 'Help Desk Knowledge Base',
    dateRange: '2023 – 2024',
    url: undefined,
    description: 'TODO: base project description',
    overlays: {},
  },
  {
    id: 'reporting-dashboard',
    name: 'Reporting Dashboard',
    dateRange: '2022 – 2023',
    url: undefined,
    description: 'TODO: base project description',
    overlays: {},
  },
];
