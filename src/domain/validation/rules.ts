import { CalculationMessage } from '../../types';

export const makeIssue = (
  severity: CalculationMessage['severity'],
  code: string,
  message: string,
  field?: string
): CalculationMessage => ({ severity, code, message, field });

export const validateRequiredNumber = (
  value: number,
  field: string,
  label: string,
  issues: CalculationMessage[]
) => {
  if (!Number.isFinite(value)) {
    issues.push(makeIssue('error', 'INVALID_NUMBER', `${label} must be a finite number.`, field));
  }
};

export const validateRange = (
  value: number,
  field: string,
  label: string,
  min: number,
  max: number,
  issues: CalculationMessage[],
  severity: CalculationMessage['severity'] = 'error'
) => {
  if (value < min || value > max) {
    issues.push(
      makeIssue(severity, 'OUT_OF_RANGE', `${label} should be between ${min} and ${max}.`, field)
    );
  }
};

export const hasErrors = (issues: CalculationMessage[]) => issues.some((issue) => issue.severity === 'error');
