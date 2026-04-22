import { DuvalPoint, OilQualityInput } from '../../types';

export const calculateDuvalCoordinates = (ch4: number, c2h4: number, c2h2: number): DuvalPoint => {
  const sum = ch4 + c2h4 + c2h2;
  if (sum === 0) {
    return { x: 50, y: 50 };
  }

  const nCh4 = ch4 / sum;
  const nC2h4 = c2h4 / sum;
  const nC2h2 = c2h2 / sum;

  return {
    x: 50 * nCh4 + 100 * nC2h4,
    y: 86.6 * (nC2h4 + nC2h2),
  };
};

const normalize = (value: number, minBad: number, maxGood: number, invert = false) => {
  if (invert) {
    if (value <= maxGood) return 100;
    if (value >= minBad) return 0;
    return Math.round(100 - ((value - maxGood) / (minBad - maxGood)) * 100);
  }

  if (value >= maxGood) return 100;
  if (value <= minBad) return 0;
  return Math.round(((value - minBad) / (maxGood - minBad)) * 100);
};

export const normalizeOilData = (data: OilQualityInput) => [
  { subject: 'BDV', A: normalize(data.bdv, 30, 60), fullMark: 100 },
  { subject: 'Moisture', A: normalize(data.moisture, 30, 10, true), fullMark: 100 },
  { subject: 'IFT', A: normalize(data.ift, 20, 35), fullMark: 100 },
  { subject: 'Acidity', A: normalize(data.acidity, 0.2, 0.05, true), fullMark: 100 },
  { subject: 'Tan Delta', A: normalize(data.ddf, 1.0, 0.1, true), fullMark: 100 },
  { subject: 'PCB', A: normalize(data.pcb, 10, 0, true), fullMark: 100 },
];
