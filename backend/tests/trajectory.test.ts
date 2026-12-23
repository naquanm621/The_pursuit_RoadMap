import { describe, expect, it } from 'vitest';
import { TrajectoryService } from '../src/services/trajectory.service.js';

const SKILLS = [
  'AI Fundamentals', 'Foundations & Automation', 'Problem ID & Ideation', 'Workflow Automation',
  'Data Management', 'UX/UI Principles', 'Testing & Debugging', 'Synthesis & Showcase',
];

// Every subset of the 8 curriculum skills.
const subsets = Array.from({ length: 2 ** SKILLS.length }, (_, mask) =>
  SKILLS.filter((_, i) => mask & (1 << i)),
);

describe('TrajectoryService prime weighting', () => {
  it('gives every one of the 256 skill combinations a different weight', () => {
    // Unique prime factorization: a product of distinct primes identifies
    // exactly which skills are in the set.
    const weights = subsets.map(s => TrajectoryService.calculateWeight(s));
    expect(new Set(weights).size).toBe(256);
  });

  it('ignores order and duplicates', () => {
    expect(TrajectoryService.calculateWeight(['Data Management', 'AI Fundamentals', 'AI Fundamentals']))
      .toBe(TrajectoryService.calculateWeight(['AI Fundamentals', 'Data Management']));
  });

  it('treats skills outside the curriculum as neutral (weight x1)', () => {
    expect(TrajectoryService.calculateWeight(['Python', 'AI Fundamentals'])).toBe(2);
  });

  it('checks "has skills X and Y" with one modulo', () => {
    // 6 = 2 x 3: weeks 1 and 2 present, regardless of anything else.
    expect(TrajectoryService.getTrajectoryName(2 * 3)).toBe('AI Automation Initiate');
    expect(TrajectoryService.getTrajectoryName(2 * 3 * 13)).toBe('AI Automation Initiate');
    expect(TrajectoryService.getTrajectoryName(11 * 13)).toBe('Data-Driven UX Specialist');
    expect(TrajectoryService.getTrajectoryName(9699690)).toBe('Master AI Architect');
    expect(TrajectoryService.getTrajectoryName(1)).toBe('Aspiring AI Explorer');
  });
});
