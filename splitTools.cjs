const fs = require('fs');

const content = fs.readFileSync('src/components/EngineeringTools.tsx', 'utf8');

const imports = `import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ScatterChart, Scatter, ZAxis, ReferenceArea,
  Legend, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  SectionHeader, Card, Button, Alert, SocialShare, AdUnit, Tabs, StructuredData 
} from '../components/SharedUI';
import { 
  calculateTransformerParams, analyzeDGA, reliabilityMetrics, calculateEfficiency, calculateAgingFactor, 
  assessOilQuality, calculateShortCircuit, calculateDP, calculateSystemReliability, calculateMoistureEquilibrium,
  calculateDuvalCoordinates, normalizeOilData, generateMockHistory, calculateHealthIndex, generateFailureCurve
} from '../services/engineeringLogic';
import { DGAInput, DGAResult, EfficiencyInput, ThermalInput, OilQualityInput, ShortCircuitInput, FuranInput, MoistureEquilibriumInput, HealthParameter } from '../types';
import { Calculator, Activity, FileText, Zap, Thermometer, ClipboardCheck, AlertTriangle, Settings, Info, ChevronRight, Printer, Shield, CheckCircle, Unlock, FlaskConical, Microscope, Droplet, Waves, Flame, Scale, Biohazard, HeartPulse, TrendingDown, Clock } from 'lucide-react';
`;

const parts = [
  { name: 'DesignLab.tsx', start: 'export const DesignLab', end: '// --- Oil Analysis Lab ---' },
  { name: 'OilLab.tsx', start: 'export const OilLab', end: '// --- Reliability Module ---' },
  { name: 'ReliabilityModule.tsx', start: 'export const ReliabilityModule', end: '// --- Troubleshooting Wizard ---' },
  { name: 'TroubleshootingWizard.tsx', start: 'export const TroubleshootingWizard', end: '// --- Testing & Diagnostics Suite ---' },
  { name: 'TestingSuite.tsx', start: 'export const TestingSuite', end: null }
];

parts.forEach(part => {
  const startIdx = content.indexOf(part.start);
  const endIdx = part.end ? content.indexOf(part.end) : content.length;
  let componentCode = content.substring(startIdx, endIdx);
  fs.writeFileSync(`src/pages/${part.name}`, imports + '\n' + componentCode);
});
