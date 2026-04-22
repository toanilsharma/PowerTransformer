import { UnitSystem } from '../../types';

export const KILOVOLT = 1000;

export const toKiloVolts = (volts: number): number => volts / KILOVOLT;

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const round = (value: number, digits = 3): number => {
  const factor = Math.pow(10, digits);
  return Math.round(value * factor) / factor;
};

export const normalizeUnitSystem = (value?: UnitSystem): UnitSystem => value ?? 'SI';

export const formatByUnitSystem = (value: number, unitSystem: UnitSystem, siUnit: string, ieeeUnit?: string): string => {
  if (unitSystem === 'SI' || !ieeeUnit) {
    return `${value.toLocaleString()} ${siUnit}`;
  }

  return `${value.toLocaleString()} ${ieeeUnit}`;
};
