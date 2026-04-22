import { describe, expect, it } from 'vitest';
import {
  calculateEfficiencyDetailed,
  calculateShortCircuitDetailed,
  calculateTransformerRating,
} from '../../src/domain/calculations/design';

describe('design calculations', () => {
  it('calculates transformer rating outputs', () => {
    const result = calculateTransformerRating({
      kva: 2500,
      voltageHV: 33000,
      voltageLV: 400,
    });

    expect(result.ok).toBe(true);
    expect(result.data?.currentHV).toBeCloseTo(43.74, 2);
    expect(result.data?.currentLV).toBeCloseTo(3608.44, 2);
    expect(result.metadata.references.length).toBeGreaterThan(0);
  });

  it('calculates efficiency and matches expected precision', () => {
    const result = calculateEfficiencyDetailed({
      kva: 2500,
      loadFactor: 0.8,
      pf: 0.9,
      noLoadLoss: 2.5,
      loadLoss: 22,
    });

    expect(result.ok).toBe(true);
    expect(result.data?.pOut).toBeCloseTo(1800, 3);
    expect(result.data?.totalLosses).toBeCloseTo(16.58, 3);
    expect(result.data?.efficiency).toBeCloseTo(99.087, 3);
  });

  it('calculates short-circuit currents', () => {
    const result = calculateShortCircuitDetailed({
      kva: 2500,
      voltageHV: 33000,
      impedance: 6.25,
    });

    expect(result.ok).toBe(true);
    expect(result.data?.iSc).toBeGreaterThan(600);
    expect(result.data?.iPeak).toBeGreaterThan(result.data?.iSc ?? 0);
  });
});
