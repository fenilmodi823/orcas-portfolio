export interface Skill {
  name: string;
  where?: string;
}

export interface SkillGroup {
  group: string;
  items: Skill[];
}

/** Stage B §6.6 and Fenil's answers (§9.1 #6). No scores. `where` names where a skill can be seen in ORCAS; absent means confirmed by Fenil from other work. */
export const SKILLS: SkillGroup[] = [
  {
    group: 'Orbital and scientific computing',
    items: [
      { name: 'SGP4 / SDP4 propagation', where: 'ORCAS backend and @orcas/physics' },
      { name: 'JPL ephemerides (DE421 SPK, Horizons)', where: 'the Solar System bake; Skyfield in the 2025 prototype' },
      { name: 'Coordinate transforms (ECI/ECEF/geodetic)', where: 'ORCAS backend' },
      { name: 'NumPy & SciPy', where: 'ORCAS backend' },
      { name: 'Pandas' },
      { name: 'Collision probability under uncertainty (P_c, maximum P_c)', where: 'ORCAS backend, matched NASA CARA 12 / 12' },
    ],
  },
  {
    group: 'Machine learning',
    items: [
      { name: 'scikit-learn (Random Forest, feature engineering, grouped validation)', where: 'ORCAS object classifier, retired' },
      { name: 'TensorFlow & PyTorch' },
      { name: 'LSTM / time-series forecasting' },
    ],
  },
  {
    group: 'Languages',
    items: [
      { name: 'Python', where: 'ORCAS backend' },
      { name: 'JavaScript / TypeScript', where: 'the ORCAS renderer' },
      { name: 'C / C++' },
      { name: 'Java' },
      { name: 'SQL', where: 'ORCAS backend' },
    ],
  },
  {
    group: 'Web and 3D',
    items: [
      { name: 'React & React-Three-Fiber', where: 'the ORCAS simulation' },
      { name: 'three.js / WebGL', where: 'the ORCAS renderer' },
      { name: 'GLSL shaders', where: 'the ORCAS renderer' },
      { name: 'FastAPI & Node.js', where: 'ORCAS backend and build scripts' },
      { name: 'Astro', where: 'this site' },
      { name: 'Tailwind CSS' },
      { name: 'D3 & Chart.js' },
    ],
  },
  {
    group: 'Data, testing and delivery',
    items: [
      { name: 'PostgreSQL', where: 'ORCAS backend' },
      { name: 'Testing (pytest, Vitest, golden-file tests)', where: 'ORCAS' },
      { name: 'Git & Docker', where: 'ORCAS' },
      { name: 'Vercel static deployment', where: 'this site and the ORCAS simulation' },
      { name: 'Matplotlib & Seaborn' },
      { name: 'PyVista & Cartopy', where: '2025 prototype' },
      { name: 'Jupyter & LaTeX' },
      { name: 'AWS & GCP & Linux' },
    ],
  },
];
