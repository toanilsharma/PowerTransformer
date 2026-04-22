import {
  EfficiencyInput,
  EfficiencyResult,
  EngineResult,
  ShortCircuitInput,
  ShortCircuitResult,
  ThermalAgingResult,
  ThermalInput,
  TransformerRatingInput,
  TransformerRatingResult,
} from '../../types';
import { getStandardReferences } from '../standards/catalog';
import { toKiloVolts, round } from '../units/conversions';
import {
  validateEfficiencyInput,
  validateRatingInput,
  validateShortCircuitInput,
  validateThermalInput,
} from '../validation/designValidation';
import { hasErrors } from '../validation/rules';

export const calculateTransformerRating = (
  input: TransformerRatingInput
): EngineResult<TransformerRatingResult> => {
  const issues = validateRatingInput(input);
  const references = getStandardReferences(['IEC-60076-1-2021-5.2']);

  if (hasErrors(issues)) {
    return {
      ok: false,
      issues,
      metadata: {
        assumptions: [],
        validityRanges: ['kVA: 1 to 3,000,000', 'HV voltage: 100 V to 1,500,000 V'],
        warnings: issues.filter((issue) => issue.severity !== 'error'),
        references,
        unitSystem: 'SI',
      },
    };
  }

  const currentHV = input.kva / (Math.sqrt(3) * toKiloVolts(input.voltageHV));
  const currentLV = input.kva / (Math.sqrt(3) * toKiloVolts(input.voltageLV));
  const impedanceOhmsHV = Math.pow(input.voltageHV, 2) / (input.kva * 1000);

  return {
    ok: true,
    data: {
      currentHV: round(currentHV, 2),
      currentLV: round(currentLV, 2),
      impedanceOhmsHV: round(impedanceOhmsHV, 4),
    },
    issues,
    metadata: {
      assumptions: ['Three-phase balanced steady-state operation', 'Rated frequency and sinusoidal waveform'],
      validityRanges: ['Applicable for nominal transformer nameplate calculations only'],
      warnings: issues.filter((issue) => issue.severity !== 'error'),
      references,
      equation: 'I = S / (√3 × V), Zbase = V² / S',
      unitSystem: 'SI',
    },
  };
};

export const calculateEfficiencyDetailed = (input: EfficiencyInput): EngineResult<EfficiencyResult> => {
  const issues = validateEfficiencyInput(input);
  const references = getStandardReferences(['IEC-60076-1-2021-11']);

  if (hasErrors(issues)) {
    return {
      ok: false,
      issues,
      metadata: {
        assumptions: [],
        validityRanges: ['Power factor between 0 and 1', 'Load factor between 0 and 1.5'],
        warnings: issues.filter((issue) => issue.severity !== 'error'),
        references,
        unitSystem: 'SI',
      },
    };
  }

  const pOut = input.kva * input.loadFactor * input.pf;
  const totalLosses = input.noLoadLoss + input.loadLoss * Math.pow(input.loadFactor, 2);
  const efficiency = pOut <= 0 ? 0 : (pOut / (pOut + totalLosses)) * 100;

  return {
    ok: true,
    data: {
      pOut: round(pOut, 3),
      totalLosses: round(totalLosses, 3),
      efficiency: round(efficiency, 3),
    },
    issues,
    metadata: {
      assumptions: ['Load losses are proportional to load factor squared', 'No-load losses are constant'],
      validityRanges: ['Steady-state loading', 'No harmonic loss correction applied'],
      warnings: issues.filter((issue) => issue.severity !== 'error'),
      references,
      equation: 'η = Pout / (Pout + P0 + Pk × LF²)',
      unitSystem: 'SI',
    },
  };
};

export const calculateThermalAgingDetailed = (input: ThermalInput): EngineResult<ThermalAgingResult> => {
  const issues = validateThermalInput(input);
  const references = getStandardReferences(['IEEE-C57.91-2011-7.2']);

  if (hasErrors(issues)) {
    return {
      ok: false,
      issues,
      metadata: {
        assumptions: [],
        validityRanges: ['Ambient -50°C to 70°C', 'Top-oil rise 0K to 120K'],
        warnings: issues.filter((issue) => issue.severity !== 'error'),
        references,
        unitSystem: 'SI',
      },
    };
  }

  const hotSpotTemp = input.ambientTemp + input.topOilTemp + input.hotSpotRise;
  const agingFactor = Math.exp(15000 / 383 - 15000 / (hotSpotTemp + 273));

  let lifeLossCategory: ThermalAgingResult['lifeLossCategory'] = 'Normal';
  if (agingFactor > 10) lifeLossCategory = 'Critical';
  else if (agingFactor > 4) lifeLossCategory = 'Accelerated';
  else if (agingFactor > 1) lifeLossCategory = 'Moderate';

  return {
    ok: true,
    data: {
      hotSpotTemp: round(hotSpotTemp, 2),
      agingFactor: round(agingFactor, 3),
      lifeLossCategory,
    },
    issues,
    metadata: {
      assumptions: ['Hot-spot temperature approximated as ambient + top-oil rise + hot-spot gradient'],
      validityRanges: ['For mineral-oil immersed insulation systems under IEEE reference life model'],
      warnings: issues.filter((issue) => issue.severity !== 'error'),
      references,
      equation: 'FAA = exp(15000/383 - 15000/(θH + 273))',
      unitSystem: 'SI',
    },
  };
};

export const calculateShortCircuitDetailed = (
  input: ShortCircuitInput
): EngineResult<ShortCircuitResult> => {
  const issues = validateShortCircuitInput(input);
  const references = getStandardReferences(['IEC-60076-5-2006-4', 'IEC-60076-1-2021-5.2']);

  if (hasErrors(issues)) {
    return {
      ok: false,
      issues,
      metadata: {
        assumptions: [],
        validityRanges: ['Impedance between 1% and 30%'],
        warnings: issues.filter((issue) => issue.severity !== 'error'),
        references,
        unitSystem: 'SI',
      },
    };
  }

  const iRated = input.kva / (Math.sqrt(3) * toKiloVolts(input.voltageHV));
  const zPu = input.impedance / 100;
  const iSc = iRated / zPu;
  const peakFactor = 2.55;
  const iPeak = iSc * peakFactor;
  const forceMultiplier = Math.pow(iSc / iRated, 2);

  return {
    ok: true,
    data: {
      iRated: round(iRated, 2),
      iSc: round(iSc, 2),
      iPeak: round(iPeak, 2),
      forceMultiplier: round(forceMultiplier, 2),
    },
    issues,
    metadata: {
      assumptions: ['Symmetrical RMS fault current', 'Peak factor set to 2.55 for conservative electrodynamic estimate'],
      validityRanges: ['Short-duration three-phase fault conditions'],
      warnings: issues.filter((issue) => issue.severity !== 'error'),
      references,
      equation: 'Isc = Irated/Zpu, Ipeak = 2.55 × Isc',
      unitSystem: 'SI',
    },
  };
};
