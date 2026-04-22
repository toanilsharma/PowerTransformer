import { HistoryData } from '../../types';
import { round } from '../units/conversions';

const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

export const generateDeterministicHistory = (
  currentValue: number,
  trend: 'stable' | 'degrading' | 'improving'
): HistoryData[] => {
  const progression = trend === 'degrading' ? 1.08 : trend === 'improving' ? 0.92 : 1;
  const base = currentValue / Math.pow(progression, monthLabels.length - 1);

  return monthLabels.map((month, index) => ({
    date: month,
    value: index === monthLabels.length - 1 ? round(currentValue, 2) : round(base * Math.pow(progression, index), 2),
  }));
};
