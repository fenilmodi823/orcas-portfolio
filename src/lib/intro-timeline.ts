/** The intro's storyboard, ms from first paint. Same beats as orcas/frontend/src/landing/landing-timeline.ts (Stage B §4.5). */
export const INTRO = { ring: 0, surface: 300, waves: 600, ping: 1000, wordmark: 1600, settle: 2200, done: 2800 } as const;
/** The ping's travel time to PING.r; each dot lights at its share of it. */
export const PING_MS = 800;
/** The settle glide, the brand's --motion-camera duration. */
export const SETTLE_MS = 900;
/** The ping's centre (the orca's head) and reach, in the loader art's viewBox units. */
export const PING = { x: 134, y: 52, r: 96 } as const;

export function dotDelay(x: number, y: number): number {
  return Math.round(INTRO.ping + (Math.hypot(x - PING.x, y - PING.y) / PING.r) * PING_MS);
}
