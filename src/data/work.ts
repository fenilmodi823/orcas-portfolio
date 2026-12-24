export interface WorkRow {
  name: string;
  line: string;
  when: string;
  status: string;
  href: string;
  /** GitHub repository slug under fenilmodi823 for in-app README viewing. */
  repo?: string;
  /** Canonical GitHub URL (also used as Ctrl/middle-click fallback and modal link). */
  repoUrl?: string;
  /** True when primary card click opens the in-app README modal instead of navigating. */
  openReadmeOnClick?: boolean;
  tags?: readonly string[];
}

export const ORCAS_ROW: WorkRow = {
  name: 'ORCAS',
  line: 'Probabilistic orbital conjunction assessment and real-time 3D space simulation — 12/12 NASA CARA validated, 33,420+ objects screened daily, 44 NASA 3D models, and Solar System Explorer.',
  when: 'Jan 2024 to now',
  status: 'v1.0+ Live',
  href: '/projects/orcas',
  repo: 'orcas',
  repoUrl: 'https://github.com/fenilmodi823/orcas',
  tags: ['Python', 'FastAPI', 'TypeScript', 'Three.js', 'GLSL', 'SGP4'],
};

export const WORK: WorkRow[] = [
  {
    name: 'Diablex',
    line: 'Real-time continuous glucose monitoring (CGM) clinical dashboard prototype with live Socket.io telemetry, SQLite time-series storage, and a virtual sensor simulator (with Shubham Modi, Leader & Author).',
    when: '2025 to 2026',
    status: 'Prototype',
    href: 'https://github.com/fenilmodi823/diablex',
    repo: 'diablex',
    repoUrl: 'https://github.com/fenilmodi823/diablex',
    openReadmeOnClick: true,
    tags: ['React 19', 'Vite', 'Express 5', 'SQLite', 'Socket.io'],
  },
  {
    name: 'Quantum-Enhanced AES Encryption',
    line: 'Solo 6th-semester Cyber Security project generating AES-CBC keys from a Qiskit Aer 2-qubit quantum random-walk circuit and evaluating avalanche, throughput, and chi-square bit balance.',
    when: '2025',
    status: 'Academic',
    href: 'https://github.com/fenilmodi823/Quantum-Enhanced-AES-Encryption',
    repo: 'Quantum-Enhanced-AES-Encryption',
    repoUrl: 'https://github.com/fenilmodi823/Quantum-Enhanced-AES-Encryption',
    openReadmeOnClick: true,
    tags: ['Python', 'Qiskit Aer', 'PyCryptodome', 'NumPy', 'Matplotlib'],
  },
  {
    name: 'Space-Science',
    line: "Orbital mechanics and NASA SPICE notebooks (following Dr. Thomas Albin's Space Science with Python series) plus standalone desktop and web ISS tracker prototypes.",
    when: '2025',
    status: 'Archive',
    href: 'https://github.com/fenilmodi823/Space-Science',
    repo: 'Space-Science',
    repoUrl: 'https://github.com/fenilmodi823/Space-Science',
    openReadmeOnClick: true,
    tags: ['Python', 'Jupyter', 'NASA SPICE', 'Flask', 'React'],
  },
];
