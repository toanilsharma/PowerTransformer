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

export type ReviewStatus = 'verified' | 'review-pending' | 'informational';
export type MessageSeverity = 'info' | 'warning' | 'error';
export type UnitSystem = 'SI' | 'IEEE';

export interface StandardReference {
  id: string;
  organization: 'IEC' | 'IEEE' | 'ASTM' | 'CIGRE' | 'ISO' | 'OTHER';
  standard: string;
  part?: string;
  edition: string;
  clause: string;
  title: string;
  applicability: string;
  units?: string[];
  sourceStatus: 'normative' | 'informative' | 'derived';
  confidence: ReviewStatus;
  review: {
    reviewedOn: string;
    reviewer: string;
  };
  notes?: string;
}

export interface CalculationMessage {
  severity: MessageSeverity;
  code: string;
  message: string;
  field?: string;
  referenceIds?: string[];
}

export interface CalculationMetadata {
  assumptions: string[];
  validityRanges: string[];
  warnings: CalculationMessage[];
  references: StandardReference[];
  equation?: string;
  unitSystem: UnitSystem;
}

export interface EngineResult<T> {
  ok: boolean;
  data?: T;
  issues: CalculationMessage[];
  metadata: CalculationMetadata;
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

export interface DGAAnalysisDetailed extends DGAResult {
  ratios: {
    ch4H2: number;
    c2h2C2h4: number;
    c2h4C2h6: number;
  };
}

export interface EfficiencyInput {
  kva: number;
  loadFactor: number;
  pf: number;
  noLoadLoss: number;
  loadLoss: number;
}

export interface EfficiencyResult {
  efficiency: number;
  totalLosses: number;
  pOut: number;
}

export interface ThermalInput {
  topOilTemp: number;
  hotSpotRise: number;
  ambientTemp: number;
}

export interface ThermalAgingResult {
  hotSpotTemp: number;
  agingFactor: number;
  lifeLossCategory: 'Normal' | 'Moderate' | 'Accelerated' | 'Critical';
}

export interface OilQualityInput {
  bdv: number;
  moisture: number;
  acidity: number;
  ift: number;
  ddf: number;
  resistivity: number;
  flashPoint: number;
  viscosity: number;
  color: number;
  pcb: number;
}

export interface OilQualityResult {
  score: number;
  condition: 'Good' | 'Marginal / Fair' | 'Poor / Critical' | 'HAZARDOUS / CRITICAL';
  action: string;
}

export interface ShortCircuitInput {
  kva: number;
  voltageHV: number;
  impedance: number;
}

export interface ShortCircuitResult {
  iRated: number;
  iSc: number;
  iPeak: number;
  forceMultiplier: number;
}

export interface FuranInput {
  furan: number;
}

export interface MoistureEquilibriumInput {
  moistureInOil: number;
  temperature: number;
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
  score: number;
  description: string;
}

export interface HealthResult {
  score: number;
  condition: string;
  expectedLife: string;
  action: string;
  failureProb: number;
}

export interface TransformerRatingInput {
  kva: number;
  voltageHV: number;
  voltageLV: number;
}

export interface TransformerRatingResult {
  currentHV: number;
  currentLV: number;
  impedanceOhmsHV: number;
}
