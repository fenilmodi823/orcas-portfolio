export type PhaseStatus = 'done' | 'now' | 'planned';

export interface PhaseEntry {
  id: string;
  title: string;
  description: string;
  status: PhaseStatus;
}

/**
 * Real ORCAS build progress from the vault (Phases.md, the simulation README), as of 2026-12-31.
 * P0–P5 and P7 are shipped in the post-1.0 live build.
 */
export const ORCAS_PHASES: PhaseEntry[] = [
  {
    id: 'P0',
    title: 'Foundation',
    description: 'Fresh monorepo, four-service Docker stack, CI — verified running.',
    status: 'done',
  },
  {
    id: 'P1',
    title: 'Simulation backend',
    description:
      'FastAPI, SGP4 propagation, covariance/conjunction pipeline, OMM ingestion, and a golden-file test reconstructing the real 2009 Iridium 33 / Cosmos 2251 collision from historical elements.',
    status: 'done',
  },
  {
    id: 'P2',
    title: 'Data layer',
    description:
      'Ingestion from CelesTrak and Space-Track with SATCAT object types, retention, snapshot generation, historical 2009 replay, and automated daily 03:00 UTC GitHub Actions screening and static deployment.',
    status: 'done',
  },
  {
    id: 'P3',
    title: 'Design system',
    description:
      'The shared token system, motion language, and UI component set.',
    status: 'done',
  },
  {
    id: 'P4',
    title: 'The 3D frontend',
    description:
      'The full 33,100+ public catalogue as GPU points, picking and selection, camera rig, search and operational constellation filters, reversible time, 44 NASA 3D models with 3-axis LVLH attitude plus 4 procedural deep-space classes, NASA Eyes Distance & 1:1 Compare Size toolbox, 3D reference grids, and Earth (ocean sun-glint, cloud shadows, solar eclipses), Sun and Moon checked against JPL DE421.',
    status: 'done',
  },
  {
    id: 'P5',
    title: 'Integration and polish',
    description:
      'Catalogue-wide conjunction screening with labelled maximum P_c, 3D miss-vector and 2D B-plane encounter view, What-If Δv avoidance sandbox, polar sky-dome pass finder, volumetric density heatmaps, 12-stop guided tours, CSV ephemeris export, and the public static site (100/100 Lighthouse Accessibility).',
    status: 'done',
  },
  {
    id: 'P7',
    title: 'Solar System',
    description:
      'The planets with mission WebP maps and IAU rotation, Saturn’s rings, Lagrange points, 19 major moons with planetary eclipses, and 25 spacecraft beyond Earth orbit with curvature-adaptive NASA Eyes trajectories.',
    status: 'done',
  },
];
