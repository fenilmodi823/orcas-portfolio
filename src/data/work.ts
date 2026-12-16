export interface WorkRow {
  name: string;
  line: string;
  when: string;
  status: string;
  href: string;
}

export const ORCAS_ROW: WorkRow = {
  name: 'ORCAS',
  line: "Measures how likely two satellites are to collide, not just how close they'll pass — and reconstructs real historical near-misses to prove it.",
  when: 'Jan 2024 to now',
  status: 'Active',
  href: '/projects/orcas',
};

export const WORK: WorkRow[] = [
  {
    name: 'Quantum-Enhanced AES',
    line: 'Quantum-random key generation via Qiskit, evaluated against classical PRNGs with the NIST SP 800-22 suite.',
    when: '2023',
    status: 'Completed',
    href: 'https://github.com/fenilmodi823/Quantum-Enhanced-AES-Encryption',
  },
  {
    name: 'Diablex Core',
    line: 'Medical data analytics for 1,000+ daily continuous glucose measurements, with FHIR API interoperability.',
    when: 'Ongoing',
    status: 'In progress',
    href: 'https://github.com/fenilmodi823/diablex-core',
  },
  {
    name: 'Coursework and labs',
    line: 'Computational coursework, numerical-methods simulations and machine-learning labs from the B.Tech at Silver Oak University.',
    when: '2022 to 2026',
    status: 'Archive',
    href: 'https://github.com/fenilmodi823/University',
  },
];
