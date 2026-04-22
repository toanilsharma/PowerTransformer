import { EfficiencyInput, ShortCircuitInput, ThermalInput, TransformerRatingInput, CalculationMessage } from '../../types';
import { validateRange, validateRequiredNumber } from './rules';

export const validateRatingInput = (input: TransformerRatingInput): CalculationMessage[] => {
  const issues: CalculationMessage[] = [];
  validateRequiredNumber(input.kva, 'kva', 'Rated power', issues);
  validateRequiredNumber(input.voltageHV, 'voltageHV', 'HV voltage', issues);
  validateRequiredNumber(input.voltageLV, 'voltageLV', 'LV voltage', issues);
  validateRange(input.kva, 'kva', 'Rated power (kVA)', 1, 3000000, issues);
  validateRange(input.voltageHV, 'voltageHV', 'HV voltage (V)', 100, 1500000, issues);
  validateRange(input.voltageLV, 'voltageLV', 'LV voltage (V)', 50, 100000, issues);

  if (input.voltageHV <= input.voltageLV) {
    issues.push({
      severity: 'warning',
      code: 'UNUSUAL_VECTOR',
      message: 'HV voltage is not higher than LV voltage. Verify side designation.',
      field: 'voltageHV',
    });
  }

  return issues;
};

export const validateEfficiencyInput = (input: EfficiencyInput): CalculationMessage[] => {
  const issues: CalculationMessage[] = [];
  validateRange(input.kva, 'kva', 'Rated power (kVA)', 1, 3000000, issues);
  validateRange(input.loadFactor, 'loadFactor', 'Load factor', 0, 1.5, issues);
  validateRange(input.pf, 'pf', 'Power factor', 0, 1, issues);
  validateRange(input.noLoadLoss, 'noLoadLoss', 'No-load losses (kW)', 0, 50000, issues);
  validateRange(input.loadLoss, 'loadLoss', 'Load losses (kW)', 0, 50000, issues);

  if (input.loadFactor > 1) {
    issues.push({
      severity: 'warning',
      code: 'OVERLOAD_MODE',
      message: 'Load factor above 1.0 indicates overload operation. Validate thermal constraints.',
      field: 'loadFactor',
    });
  }

  return issues;
};

export const validateThermalInput = (input: ThermalInput): CalculationMessage[] => {
  const issues: CalculationMessage[] = [];
  validateRange(input.ambientTemp, 'ambientTemp', 'Ambient temperature (°C)', -50, 70, issues);
  validateRange(input.topOilTemp, 'topOilTemp', 'Top-oil rise (K)', 0, 120, issues);
  validateRange(input.hotSpotRise, 'hotSpotRise', 'Hot-spot gradient (K)', 0, 80, issues);
  return issues;
};

export const validateShortCircuitInput = (input: ShortCircuitInput): CalculationMessage[] => {
  const issues: CalculationMessage[] = [];
  validateRange(input.kva, 'kva', 'Rated power (kVA)', 1, 3000000, issues);
  validateRange(input.voltageHV, 'voltageHV', 'HV voltage (V)', 100, 1500000, issues);
  validateRange(input.impedance, 'impedance', 'Percent impedance (%Z)', 1, 30, issues);
  return issues;
};
