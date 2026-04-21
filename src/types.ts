import React from 'react';

export enum View {
  HOME = 'HOME',
  DESIGN_LAB = 'DESIGN_LAB',
  OIL_LAB = 'OIL_LAB',
  TESTING = 'TESTING',
  TROUBLESHOOTING = 'TROUBLESHOOTING',
  STANDARDS = 'STANDARDS',
  TECH_HUB = 'TECH_HUB',
  RELIABILITY = 'RELIABILITY',
  LEARNING = 'LEARNING',
  QUIZ = 'QUIZ',
  LEGAL_PRIVACY = 'LEGAL_PRIVACY',
  LEGAL_TERMS = 'LEGAL_TERMS',
  LEGAL_DISCLAIMER = 'LEGAL_DISCLAIMER',
  LEGAL_COOKIES = 'LEGAL_COOKIES',
}

export interface NavItem {
  label: string;
  path: string;
  icon: React.FC<any>;
}

export interface DGAInput {
  h2: number;
  ch4: number;
  c2h6: number;
  c2h4: number;
  c2h2: number;
  co: number;
  co2: number;
}

export interface DGAResult {
  rogersDiagnosis: string;
  duvalDiagnosis: string;
  totalCombustibleGas: number;
  status: 'Normal' | 'Caution' | 'Warning' | 'Alarm';
  recommendation: string;
}

export interface EfficiencyInput {
  kva: number;
  loadFactor: number; // 0-1
  pf: number; // Power Factor
  noLoadLoss: number; // kW
  loadLoss: number; // kW at rated load
}

export interface ThermalInput {
  topOilTemp: number;
  hotSpotRise: number;
  ambientTemp: number;
}

export interface OilQualityInput {
  bdv: number; // kV
  moisture: number; // ppm
  acidity: number; // mgKOH/g
  ift: number; // mN/m
  ddf: number; // Tan Delta (at 90C)
  resistivity: number; // Gohm-m (at 90C)
  flashPoint: number; // Celsius
  viscosity: number; // cSt (at 40C)
  color: number; // ASTM D1500 (0.5 - 8.0)
  pcb: number; // mg/kg (ppm)
}

export interface ShortCircuitInput {
  kva: number;
  voltageHV: number; // Volts
  impedance: number; // %Z
}

export interface FuranInput {
  furan: number; // 2-FAL ppm
}

export interface MoistureEquilibriumInput {
  moistureInOil: number; // ppm
  temperature: number; // Celsius
}

export interface HistoryData {
  date: string;
  value: number;
}

export interface DuvalPoint {
  x: number;
  y: number;
}

export interface HealthParameter {
  id: string;
  name: string;
  weight: number;
  score: number; // 4 (Best) to 0 (Worst)
  description: string;
}

export interface HealthResult {
  score: number; // 0-100
  condition: string;
  expectedLife: string;
  action: string;
  failureProb: number; // %
}