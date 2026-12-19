import { describe, it, expect } from 'vitest';
import { INTRO, PING_MS, SETTLE_MS, dotDelay, PING } from './intro-timeline';

describe('the intro storyboard (spec §4.5, same as the simulation)', () => {
  it('has the simulation beats', () => {
    expect(INTRO).toEqual({ ring: 0, surface: 300, waves: 600, ping: 1000, wordmark: 1600, settle: 2200, done: 2800 });
    expect(PING_MS).toBe(800);
    expect(SETTLE_MS).toBe(900);
  });
  it('lights a dot when the ping reaches it', () => {
    expect(dotDelay(PING.x, PING.y)).toBe(1000);
    expect(dotDelay(PING.x + PING.r, PING.y)).toBe(1800);
  });
});
