export interface SkillGroup {
  g: string;
  hint: string;
  items: string[];
}

/** The locked 2026-12-01 résumé's skills, without self-rated scores. */
export const SKILLS: SkillGroup[] = [
  {
    g: 'Backend & data',
    hint: 'Tested services and the databases under them.',
    items: [
      'FastAPI & Python',
      'Node.js & Express',
      'PostgreSQL, SQLAlchemy & Alembic',
      'Prisma, Supabase & MongoDB',
      'REST APIs, background workers & JWT auth',
    ],
  },
  {
    g: 'Frontend & 3D',
    hint: 'Where the data becomes something you can look at.',
    items: [
      'React & React Three Fiber',
      'three.js (WebGL2) & GLSL',
      'TypeScript',
      'Zustand',
      'Tailwind CSS',
    ],
  },
  {
    g: 'Orbital & scientific computing',
    hint: 'Propagation, coordinate frames, and the numerics underneath them.',
    items: [
      'SGP4 / SDP4 propagation',
      'Conjunction screening & collision probability',
      'JPL DE421 & Horizons ephemerides',
      'Coordinate frames',
      'NumPy, SciPy & Pandas',
    ],
  },
  {
    g: 'Testing & DevOps',
    hint: 'The unglamorous half that keeps it right.',
    items: [
      'pytest & golden-file tests',
      'GitHub Actions CI',
      'Docker Compose',
      'Git & Linux',
      'Vercel & Render',
    ],
  },
  {
    g: 'Machine learning',
    hint: 'Measured honestly: grouped splits and leakage checks, not just a fit.',
    items: ['scikit-learn', 'PyTorch', 'Grouped cross-validation', 'Leakage detection', 'Model evaluation'],
  },
];
