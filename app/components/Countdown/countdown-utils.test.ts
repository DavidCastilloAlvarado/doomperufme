import { describe, it, expect } from 'vitest';
import { calculateTimeRemaining } from './countdown-utils';

describe('calculateTimeRemaining', () => {
  it('returns correct days, hours, minutes, and seconds for a future date', () => {
    const now = new Date('2026-07-27T10:00:00-05:00');
    const target = new Date('2026-07-28T12:00:00-05:00');

    const result = calculateTimeRemaining(target, now);

    expect(result.isComplete).toBe(false);
    expect(result.days).toBe(1);
    expect(result.hours).toBe(2);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });

  it('returns zero values when target date has passed', () => {
    const now = new Date('2026-07-29T00:00:00-05:00');
    const target = new Date('2026-07-28T12:00:00-05:00');

    const result = calculateTimeRemaining(target, now);

    expect(result.isComplete).toBe(true);
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });

  it('returns zero values when target date equals current date', () => {
    const same = new Date('2026-07-28T12:00:00-05:00');

    const result = calculateTimeRemaining(same, same);

    expect(result.isComplete).toBe(true);
  });

  it('correctly calculates a large countdown span', () => {
    const now = new Date('2026-01-01T00:00:00-05:00');
    const target = new Date('2026-07-28T12:00:00-05:00');

    const result = calculateTimeRemaining(target, now);

    expect(result.isComplete).toBe(false);
    expect(result.days).toBe(208);
    expect(result.hours).toBe(12);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });

  it('handles timezone correctly for America/Lima (UTC-5)', () => {
    const now = new Date('2026-07-28T07:00:00-05:00');
    const target = new Date('2026-07-28T12:00:00-05:00');

    const result = calculateTimeRemaining(target, now);

    expect(result.isComplete).toBe(false);
    expect(result.days).toBe(0);
    expect(result.hours).toBe(5);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });

  it('counts down partial hours, minutes, and seconds', () => {
    const now = new Date('2026-07-28T11:30:45-05:00');
    const target = new Date('2026-07-28T12:00:00-05:00');

    const result = calculateTimeRemaining(target, now);

    expect(result.isComplete).toBe(false);
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(29);
    expect(result.seconds).toBe(15);
  });
});
