import { CalculationMessage, DGAInput } from '../../types';
import { validateRange } from './rules';

export const validateDgaInput = (input: DGAInput): CalculationMessage[] => {
  const issues: CalculationMessage[] = [];

  (Object.keys(input) as (keyof DGAInput)[]).forEach((gas) => {
    validateRange(input[gas], gas, `${gas.toUpperCase()} concentration (ppm)`, 0, 200000, issues);
  });

  if (input.co2 > 0 && input.co > 0 && input.co2 / input.co < 3) {
    issues.push({
      severity: 'warning',
      code: 'CO2_CO_RATIO_LOW',
      message: 'CO2/CO ratio is below 3.0 and may indicate cellulose thermal stress.',
      field: 'co2',
    });
  }

  return issues;
};
