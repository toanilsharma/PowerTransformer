import {
  DGAInput,
  DGAResult,
  DuvalPoint,
  EfficiencyInput,
  FuranInput,
  HealthParameter,
  HealthResult,
  HistoryData,
  MoistureEquilibriumInput,
  OilQualityInput,
  ShortCircuitInput,
  ThermalInput,
} from '../types';
import {
  calculateEfficiencyDetailed,
  calculateShortCircuitDetailed,
  calculateThermalAgingDetailed,
  calculateTransformerRating,
} from '../domain/calculations/design';
import { analyzeDgaDetailed } from '../domain/calculations/dga';
import {
  assessOilQualityDetailed,
  calculateDpFromFuran,
  calculateMoistureEquilibriumDetailed,
} from '../domain/calculations/oil';
import {
  calculateHealthIndexDetailed,
  calculateMtbf,
  calculateSystemReliabilityDetailed,
  generateFailureCurveDeterministic,
} from '../domain/calculations/reliability';
import { generateDeterministicHistory } from '../domain/calculations/trends';
import { calculateDuvalCoordinates as calculateDuvalCoordinatesDetailed, normalizeOilData as normalizeOilDataDetailed } from '../domain/calculations/visualization';

export const calculateTransformerParams = (kVA: number, voltageHV: number, voltageLV: number) => {
  const result = calculateTransformerRating({ kva: kVA, voltageHV, voltageLV });

  if (!result.ok || !result.data) {
    return {
      currentHV: '0.00',
      currentLV: '0.00',
      impedanceOhmsHV: '0.0000',
    };
  }

  return {
    currentHV: result.data.currentHV.toFixed(2),
    currentLV: result.data.currentLV.toFixed(2),
    impedanceOhmsHV: result.data.impedanceOhmsHV.toFixed(4),
  };
};

export const calculateEfficiency = (data: EfficiencyInput) => {
  const result = calculateEfficiencyDetailed(data);

  if (!result.ok || !result.data) {
    return {
      efficiency: '0.000',
      totalLosses: '0.000',
      pOut: '0.000',
    };
  }

  return {
    efficiency: result.data.efficiency.toFixed(3),
    totalLosses: result.data.totalLosses.toFixed(3),
    pOut: result.data.pOut.toFixed(2),
  };
};

export const calculateAgingFactor = (data: ThermalInput) => {
  const result = calculateThermalAgingDetailed(data);

  if (!result.ok || !result.data) {
    return {
      hotSpotTemp: '0.0',
      agingFactor: '0.00',
      lifeLossCategory: 'Normal',
    };
  }

  return {
    hotSpotTemp: result.data.hotSpotTemp.toFixed(1),
    agingFactor: result.data.agingFactor.toFixed(2),
    lifeLossCategory: result.data.lifeLossCategory,
  };
};

export const analyzeDGA = (data: DGAInput): DGAResult => {
  const result = analyzeDgaDetailed(data);

  if (!result.ok || !result.data) {
    return {
      rogersDiagnosis: 'Validation failed',
      duvalDiagnosis: 'Validation failed',
      totalCombustibleGas: 0,
      status: 'Alarm',
      recommendation: 'Correct invalid inputs before analysis.',
    };
  }

  return {
    rogersDiagnosis: result.data.rogersDiagnosis,
    duvalDiagnosis: result.data.duvalDiagnosis,
    totalCombustibleGas: result.data.totalCombustibleGas,
    status: result.data.status,
    recommendation: result.data.recommendation,
  };
};

export const reliabilityMetrics = (operatingHours: number, failures: number) => {
  const metrics = calculateMtbf(operatingHours, failures);
  return {
    mtbf: metrics.mtbf.toFixed(0),
    failureRate: metrics.failureRate.toExponential(2),
  };
};

export const assessOilQuality = (data: OilQualityInput) => {
  const result = assessOilQualityDetailed(data);

  if (!result.ok || !result.data) {
    return {
      condition: 'Poor / Critical',
      action: 'Input validation failed. Review test values.',
      score: 10,
    };
  }

  return {
    condition: result.data.condition,
    action: result.data.action,
    score: result.data.score,
  };
};

export const calculateShortCircuit = (data: ShortCircuitInput) => {
  const result = calculateShortCircuitDetailed(data);

  if (!result.ok || !result.data) {
    return {
      iRated: '0.0',
      iSc: '0.00',
      iPeak: '0.00',
      forceMultiplier: '0',
    };
  }

  return {
    iRated: result.data.iRated.toFixed(1),
    iSc: (result.data.iSc / 1000).toFixed(2),
    iPeak: (result.data.iPeak / 1000).toFixed(2),
    forceMultiplier: result.data.forceMultiplier.toFixed(0),
  };
};

export const calculateDP = (data: FuranInput) => {
  const result = calculateDpFromFuran(data);
  return {
    dp: result.dp.toFixed(0),
    condition: result.condition,
  };
};

export const calculateSystemReliability = (
  reliabilityPercent: number,
  count: number,
  type: 'series' | 'parallel'
) => calculateSystemReliabilityDetailed(reliabilityPercent, count, type).toFixed(4);

export const calculateMoistureEquilibrium = (data: MoistureEquilibriumInput) => {
  const result = calculateMoistureEquilibriumDetailed(data);
  return {
    moistureInPaper: result.moistureInPaper.toFixed(2),
    status: result.status,
  };
};

export const calculateDuvalCoordinates = (ch4: number, c2h4: number, c2h2: number): DuvalPoint =>
  calculateDuvalCoordinatesDetailed(ch4, c2h4, c2h2);

export const normalizeOilData = (data: OilQualityInput) => normalizeOilDataDetailed(data);

export const generateMockHistory = (
  currentValue: number,
  trend: 'stable' | 'degrading' | 'improving'
): HistoryData[] => generateDeterministicHistory(currentValue, trend);

export const calculateHealthIndex = (params: HealthParameter[]): HealthResult =>
  calculateHealthIndexDetailed(params);

export const generateFailureCurve = (_currentHI: number) => generateFailureCurveDeterministic();
