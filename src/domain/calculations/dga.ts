import { DGAAnalysisDetailed, DGAInput, EngineResult } from '../../types';
import { getStandardReferences } from '../standards/catalog';
import { validateDgaInput } from '../validation/dgaValidation';
import { hasErrors } from '../validation/rules';
import { round } from '../units/conversions';

const safeRatio = (numerator: number, denominator: number) => (denominator > 0 ? numerator / denominator : 0);

export const analyzeDgaDetailed = (input: DGAInput): EngineResult<DGAAnalysisDetailed> => {
  const issues = validateDgaInput(input);
  const references = getStandardReferences(['IEC-60599-2022-5', 'IEEE-C57.104-2019-6']);

  if (hasErrors(issues)) {
    return {
      ok: false,
      issues,
      metadata: {
        assumptions: [],
        validityRanges: ['Input concentration bounds: 0 to 200,000 ppm'],
        warnings: issues.filter((issue) => issue.severity !== 'error'),
        references,
        unitSystem: 'SI',
      },
    };
  }

  const totalCombustibleGas = input.h2 + input.ch4 + input.c2h6 + input.c2h4 + input.c2h2 + input.co;
  const ch4H2 = safeRatio(input.ch4, input.h2);
  const c2h2C2h4 = safeRatio(input.c2h2, input.c2h4);
  const c2h4C2h6 = safeRatio(input.c2h4, input.c2h6);

  let rogersDiagnosis = 'Normal / Inconclusive';
  let status: DGAAnalysisDetailed['status'] = 'Normal';
  let recommendation = 'Continue routine sampling interval.';

  if (input.c2h2 > 10 || c2h2C2h4 > 0.5) {
    rogersDiagnosis = 'High Energy Discharge (Arcing)';
    status = 'Alarm';
    recommendation = 'Escalate immediately: repeat sample, perform electrical tests, and evaluate outage strategy.';
  } else if (input.c2h4 > 100 && c2h4C2h6 > 1) {
    rogersDiagnosis = 'Thermal Fault T3 (>700°C)';
    status = 'Warning';
    recommendation = 'Inspect thermal loading and cooling performance. Increase sampling frequency.';
  } else if (input.h2 > 100 && input.ch4 < 50) {
    rogersDiagnosis = 'Partial Discharge (Corona)';
    status = 'Caution';
    recommendation = 'Plan PD-focused tests and verify moisture status.';
  }

  if (totalCombustibleGas >= 720 && status === 'Normal') {
    status = 'Warning';
    recommendation = 'TCG is elevated; tighten trending interval and correlate with operating events.';
  }

  const sumDuval = input.ch4 + input.c2h4 + input.c2h2;
  let duvalDiagnosis = 'Normal';

  if (sumDuval > 0) {
    const pCH4 = (input.ch4 / sumDuval) * 100;
    const pC2h4 = (input.c2h4 / sumDuval) * 100;
    const pC2h2 = (input.c2h2 / sumDuval) * 100;

    if (pC2h2 > 29 && pC2h4 > 23) duvalDiagnosis = 'D2 - High Energy Arcing';
    else if (pC2h2 > 13 && pC2h4 > 40) duvalDiagnosis = 'D1 - Low Energy Arcing';
    else if (pC2h4 > 50) duvalDiagnosis = 'T3 - Thermal Fault > 700°C';
    else if (pCH4 > 98) duvalDiagnosis = 'PD - Partial Discharge';
    else duvalDiagnosis = 'T1/T2 - Thermal Fault';
  }

  return {
    ok: true,
    data: {
      rogersDiagnosis,
      duvalDiagnosis,
      totalCombustibleGas: round(totalCombustibleGas, 2),
      status,
      recommendation,
      ratios: {
        ch4H2: round(ch4H2, 4),
        c2h2C2h4: round(c2h2C2h4, 4),
        c2h4C2h6: round(c2h4C2h6, 4),
      },
    },
    issues,
    metadata: {
      assumptions: [
        'Ratios are used only as screening guidance; trend context remains mandatory.',
        'Single sample interpretation can be inconclusive without historical context.',
      ],
      validityRanges: ['IEC 60599 and IEEE C57.104 should be applied with lab quality controls (ISO 17025).'],
      warnings: issues.filter((issue) => issue.severity !== 'error'),
      references,
      equation: 'R1 = CH4/H2, R2 = C2H2/C2H4, R5 = C2H4/C2H6',
      unitSystem: 'SI',
    },
  };
};
