export interface RepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
  url: string;
}

export interface GithubFetchResult {
  repos: RepoSummary[];
  source: 'live' | 'offline-snapshot';
}

// Snapshot synced 2026-12-24 against https://api.github.com/users/fenilmodi823/repos
export const OFFLINE_SNAPSHOT: RepoSummary[] = [
  { name: 'orcas', description: 'Probabilistic conjunction assessment and real-time 3D orbital simulation.', language: 'TypeScript', stars: 0, forks: 1, pushedAt: '2026-12-24T06:45:00Z', url: 'https://github.com/fenilmodi823/orcas' },
  { name: 'diablex', description: 'Real-time continuous glucose monitoring (CGM) clinical dashboard prototype with Socket.io and SQLite.', language: 'JavaScript', stars: 0, forks: 0, pushedAt: '2026-02-17T16:39:16Z', url: 'https://github.com/fenilmodi823/diablex' },
  { name: 'Quantum-Enhanced-AES-Encryption', description: 'AES-CBC encryption keyed by Qiskit Aer quantum random-walk bitstrings with avalanche and chi-square evaluation.', language: 'Python', stars: 0, forks: 0, pushedAt: '2025-12-06T16:19:43Z', url: 'https://github.com/fenilmodi823/Quantum-Enhanced-AES-Encryption' },
  { name: 'Space-Science', description: 'Orbital mechanics notebooks with NASA SPICE kernels and early ISS tracker prototypes.', language: 'Jupyter Notebook', stars: 0, forks: 0, pushedAt: '2025-09-05T17:29:06Z', url: 'https://github.com/fenilmodi823/Space-Science' },
  { name: 'orcas-portfolio', description: 'Personal portfolio and ORCAS case study built with Astro 7.', language: 'Astro', stars: 0, forks: 0, pushedAt: '2026-12-24T06:44:00Z', url: 'https://github.com/fenilmodi823/orcas-portfolio' },
];

interface GithubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  html_url: string;
}

export async function fetchPinnedRepos(
  user: string,
  pinnedOrder: string[],
  fetchImpl: typeof fetch = fetch,
): Promise<GithubFetchResult> {
  try {
    const res = await fetchImpl(
      `https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`,
    );
    if (!res.ok) return { repos: OFFLINE_SNAPSHOT, source: 'offline-snapshot' };
    const data = (await res.json()) as GithubApiRepo[];
    const owned = data.filter((r) => !r.fork);
    const toSummary = (r: GithubApiRepo): RepoSummary => ({
      name: r.name,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
      url: r.html_url,
    });
    const pinned = pinnedOrder
      .map((name) => owned.find((r) => r.name === name))
      .filter((r): r is GithubApiRepo => r !== undefined);
    const rest = owned.filter((r) => !pinnedOrder.includes(r.name));
    const ordered = [...pinned, ...rest].slice(0, 6).map(toSummary);
    return { repos: ordered, source: 'live' };
  } catch {
    return { repos: OFFLINE_SNAPSHOT, source: 'offline-snapshot' };
  }
}
