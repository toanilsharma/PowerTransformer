import { describe, expect, it } from 'vitest';
import efficiencyVectors from '../../src/data/reference-vectors/design-efficiency.json';
import dgaVectors from '../../src/data/reference-vectors/dga-classification.json';
import { calculateEfficiencyDetailed } from '../../src/domain/calculations/design';
import { analyzeDgaDetailed } from '../../src/domain/calculations/dga';

describe('reference vector regression checks', () => {
  it('matches efficiency golden vectors within tolerance', () => {
    efficiencyVectors.forEach((vector) => {
      const result = calculateEfficiencyDetailed(vector.input);
      expect(result.ok).toBe(true);
      expect(result.data?.efficiency ?? 0).toBeCloseTo(vector.expected.efficiency, 3);
      expect(result.data?.totalLosses ?? 0).toBeCloseTo(vector.expected.totalLosses, 3);
      expect(result.data?.pOut ?? 0).toBeCloseTo(vector.expected.pOut, 3);
    });
  });

  it('matches DGA classification vectors', () => {
    dgaVectors.forEach((vector) => {
      const result = analyzeDgaDetailed(vector.input);
      expect(result.ok).toBe(true);
      expect(result.data?.status).toBe(vector.expected.status);
      expect(result.data?.rogersDiagnosis).toBe(vector.expected.rogersDiagnosis);
    });
  });
});
