import { CalculationMessage, OilQualityInput } from '../../types';
import { validateRange } from './rules';

export const validateOilQualityInput = (input: OilQualityInput): CalculationMessage[] => {
  const issues: CalculationMessage[] = [];

  validateRange(input.bdv, 'bdv', 'Breakdown voltage (kV)', 0, 120, issues);
  validateRange(input.moisture, 'moisture', 'Moisture (ppm)', 0, 200, issues);
  validateRange(input.acidity, 'acidity', 'Acidity (mgKOH/g)', 0, 1, issues);
  validateRange(input.ift, 'ift', 'Interfacial tension (mN/m)', 0, 60, issues);
  validateRange(input.ddf, 'ddf', 'Dissipation factor (Tan Delta)', 0, 2, issues);
  validateRange(input.resistivity, 'resistivity', 'Resistivity (GΩ·m)', 0, 2000, issues);
  validateRange(input.flashPoint, 'flashPoint', 'Flash point (°C)', 0, 350, issues);
  validateRange(input.viscosity, 'viscosity', 'Viscosity (cSt)', 0, 100, issues);
  validateRange(input.color, 'color', 'Color number (ASTM D1500)', 0, 8, issues);
  validateRange(input.pcb, 'pcb', 'PCB concentration (mg/kg)', 0, 5000, issues);

  if (input.pcb > 2) {
    issues.push({
      severity: 'warning',
      code: 'PCB_ABOVE_LIMIT',
      message: 'PCB concentration exceeds 2 mg/kg screening limit; environmental action required.',
      field: 'pcb',
    });
  }

  return issues;
};
