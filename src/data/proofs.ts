import screening from './screening.json';

export interface Figure {
  value: string;
  label: string;
  source: string;
}

export interface Proof {
  text: string;
  source: string;
  href?: string;
  linkLabel?: string;
}

/** The 2009 figures. Sources: CLAUDE.md and the golden test (backend/tests), quoted exactly. */
export const FIGURES_2009: Figure[] = [
  {
    value: '584 m',
    label: "SOCRATES's last predicted miss before the event",
    source: 'CelesTrak SOCRATES, as recorded in the ORCAS research notes',
  },
  {
    value: '698.0 m',
    label: "ORCAS's predicted miss, from the element sets published before the collision",
    source: 'ORCAS golden test',
  },
  {
    value: '11.7 km/s',
    label: 'The relative velocity at impact (ORCAS: 11.647 km/s)',
    source: 'the paper; ORCAS',
  },
  {
    value: '16:55:59.796 UTC',
    label: "ORCAS's predicted closest approach",
    source: 'ORCAS golden test',
  },
];

/** The screening run frozen into screening.json. Dated on the page so it never reads as live. */
export const SCREENING = {
  objects: screening.objects_screened,
  completed: new Date(screening.completed_at),
};

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function formatUtcDate(date: Date): string {
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export const PROOFS: Proof[] = [
  {
    text: '12 / 12 NASA CARA reference cases matched, worst relative difference 1.115 × 10⁻⁴',
    source: 'RA-10',
  },
  {
    text: `${SCREENING.objects.toLocaleString('en-GB')} objects screened in the run completed ${formatUtcDate(SCREENING.completed)}`,
    source: screening.source,
  },
  {
    text: 'Published — IEEE Xplore, ICSSIT 2026, pp. 1957–1962',
    href: 'https://doi.org/10.1109/ICSSIT69151.2026.11656410',
    linkLabel: '10.1109/ICSSIT69151.2026.11656410',
    source: 'IEEE Xplore',
  },
];
