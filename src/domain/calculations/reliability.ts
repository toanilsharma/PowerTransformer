import { HealthParameter, HealthResult } from '../../types';
import { round } from '../units/conversions';

export const calculateMtbf = (operatingHours: number, failures: number) => {
  const mtbf = failures > 0 ? operatingHours / failures : operatingHours;
  const failureRate = failures > 0 ? 1 / mtbf : 0;
  return {
    mtbf: round(mtbf, 0),
    failureRate,
  };
};

export const calculateSystemReliabilityDetailed = (
  reliabilityPercent: number,
  count: number,
  type: 'series' | 'parallel'
) => {
  const reliability = reliabilityPercent / 100;
  const rSystem =
    type === 'series' ? Math.pow(reliability, count) : 1 - Math.pow(1 - reliability, count);
  return round(rSystem * 100, 4);
};

export const calculateHealthIndexDetailed = (params: HealthParameter[]): HealthResult => {
  let numerator = 0;
  let denominator = 0;

  params.forEach((parameter) => {
    numerator += parameter.weight * parameter.score;
    denominator += parameter.weight * 4;
  });

  const score = denominator > 0 ? (numerator / denominator) * 100 : 0;

  let condition = 'Very Good';
  let expectedLife = '> 15 years';
  let action = 'Normal maintenance';
  let failureProb = 1;

  if (score < 30) {
    condition = 'Very Poor';
    expectedLife = 'End of Life';
    action = 'Immediate risk mitigation and operational restrictions';
    failureProb = 85;
  } else if (score < 50) {
    condition = 'Poor';
    expectedLife = '< 3 years';
    action = 'Plan replacement or major refurbishment';
    failureProb = 35;
  } else if (score < 70) {
    condition = 'Fair';
    expectedLife = '3 - 10 years';
    action = 'Increase diagnostics frequency and resolve dominant defects';
    failureProb = 12;
  } else if (score < 85) {
    condition = 'Good';
    expectedLife = '10 - 15 years';
    action = 'Maintain routine condition-based maintenance';
    failureProb = 3;
  }

  return {
    score: round(score, 0),
    condition,
    expectedLife,
    action,
    failureProb,
  };
};

export const generateFailureCurveDeterministic = () => {
  const curve = [];
  for (let hi = 0; hi <= 100; hi += 10) {
    const probability = Math.min(0.5 * Math.exp(0.055 * (100 - hi)), 100);
    curve.push({ hi, prob: round(probability, 1) });
  }
  return curve;
};
