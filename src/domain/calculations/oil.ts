import {
  EngineResult,
  FuranInput,
  MoistureEquilibriumInput,
  OilQualityInput,
  OilQualityResult,
} from '../../types';
import { getStandardReferences } from '../standards/catalog';
import { round } from '../units/conversions';
import { validateOilQualityInput } from '../validation/oilValidation';
import { hasErrors } from '../validation/rules';

export const assessOilQualityDetailed = (input: OilQualityInput): EngineResult<OilQualityResult> => {
  const issues = validateOilQualityInput(input);
  const references = getStandardReferences([
    'IEC-60422-2013-8',
    'IEC-60156-2018-5',
    'IEC-60814-1997-7',
    'IEC-62021-1-2019-6',
    'ASTM-D971-20-1',
    'IEC-61619-2022-4',
  ]);

  if (hasErrors(issues)) {
    return {
      ok: false,
      issues,
      metadata: {
        assumptions: [],
        validityRanges: ['Mineral insulating oils under conventional service categories'],
        warnings: issues.filter((issue) => issue.severity !== 'error'),
        references,
        unitSystem: 'SI',
      },
    };
  }

  let score = 0;
  let condition: OilQualityResult['condition'] = 'Good';
  let action = 'Continue routine monitoring per maintenance interval.';

  if (input.bdv < 30) score += 3;
  else if (input.bdv < 50) score += 1;

  if (input.ddf > 0.5) score += 3;
  else if (input.ddf > 0.1) score += 1;

  if (input.resistivity < 0.2) score += 3;
  else if (input.resistivity < 5) score += 1;

  if (input.moisture > 30) score += 2;
  else if (input.moisture > 20) score += 1;

  if (input.acidity > 0.2) score += 2;
  else if (input.acidity > 0.1) score += 1;

  if (input.ift < 20) score += 2;
  else if (input.ift < 25) score += 1;

  if (input.flashPoint < 135) score += 3;
  if (input.color > 4) score += 1;

  if (input.pcb > 2) {
    condition = 'HAZARDOUS / CRITICAL';
    action =
      'PCB concentration exceeds screening limit. Isolate asset and trigger environmental compliance process.';
    score += 5;
  } else if (score >= 8) {
    condition = 'Poor / Critical';
    action = 'Urgent intervention required: dehydration/reclamation and root-cause investigation.';
  } else if (score >= 3) {
    condition = 'Marginal / Fair';
    action = 'Increase sampling cadence and schedule targeted oil treatment.';
  }

  return {
    ok: true,
    data: {
      score,
      condition,
      action,
    },
    issues,
    metadata: {
      assumptions: [
        'Scoring model is a weighted screening index and does not replace utility-specific acceptance limits.',
      ],
      validityRanges: ['Use with laboratory methods aligned to IEC/ASTM procedures and ISO 17025 quality management.'],
      warnings: issues.filter((issue) => issue.severity !== 'error'),
      references,
      equation: 'Composite screening score from electrical, chemical, physical and environmental indicators',
      unitSystem: 'SI',
    },
  };
};

export const calculateDpFromFuran = (input: FuranInput) => {
  const furan = Math.max(input.furan, 0.001);
  let dp = Math.log10(furan) * -290 + 800;
  dp = Math.min(Math.max(dp, 200), 1200);

  let condition = 'Healthy';
  if (dp < 250) condition = 'End of Life (Risk of failure)';
  else if (dp < 450) condition = 'Extensive Aging';
  else if (dp < 700) condition = 'Moderate Aging';

  return { dp: round(dp, 0), condition };
};

export const calculateMoistureEquilibriumDetailed = (input: MoistureEquilibriumInput) => {
  const temperatureK = input.temperature + 273.15;
  const logK = -0.913 + 1370 / temperatureK;
  const kFactor = Math.pow(10, logK);
  const moistureInPaper = (input.moistureInOil * kFactor) / 100;

  let status = 'Dry';
  if (moistureInPaper > 4) status = 'Excessively Wet (Risk of Bubble Formation)';
  else if (moistureInPaper > 2.5) status = 'Wet (Aging accelerated)';
  else if (moistureInPaper > 1.5) status = 'Moderately Wet';

  return {
    moistureInPaper: round(moistureInPaper, 2),
    status,
  };
};
