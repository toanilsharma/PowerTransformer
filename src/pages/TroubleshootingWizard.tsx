import React, { useState, useEffect } from 'react';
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

export const TroubleshootingWizard = () => {
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState<string[]>([]);

  const reset = () => { setStep(0); setHistory([]); };

  const steps = [
    {
      id: 0,
      q: "What is the primary symptom observed?",
      options: [
        { label: "Gas Alarm / Relay Trip", next: 1 },
        { label: "High Temperature", next: 2 },
        { label: "Abnormal Noise / Vibration", next: 3 },
        { label: "Oil Leakage", next: 4 }
      ]
    },
    {
      id: 1,
      q: "Gas Relay Trip: What is the color of the gas?",
      options: [
        { label: "Colorless / Odorless", next: 11 },
        { label: "Grey / White / Acrid Smell", next: 12 },
        { label: "Yellow / Black / Burnt", next: 13 }
      ]
    },
    {
      id: 11,
      result: "Air Accumulation",
      detail: "Likely due to maintenance work, pump suction leak, or rapid cooling. Bleed gas and analyze oxygen content."
    },
    {
      id: 12,
      result: "Overheating Insulation",
      detail: "Indicates paper insulation decomposition. Perform DGA immediately. Check for C2H4 and CO gases."
    },
    {
      id: 13,
      result: "Oil Decomposition / Arcing",
      detail: "Serious internal fault. Arcing in oil generates Acetylene (C2H2). Do NOT re-energize without comprehensive testing (Resistance, TTR, DGA)."
    },
    {
      id: 2,
      q: "High Temp: Is load normal?",
      options: [
         { label: "Yes, Load is Normal", next: 21 },
         { label: "No, Overloaded", next: 22 }
      ]
    },
    {
      id: 21,
      result: "Cooling System Failure",
      detail: "Check fans, pumps, and radiator valves. Verify oil level is sufficient. Check temperature gauge calibration."
    },
    {
      id: 3,
      result: "Mechanical Resonance or Core Issue",
      detail: "Loose clamping bolts, core resonance, or DC bias in the system. Perform vibration analysis."
    },
    {
      id: 4,
      result: "Gasket Failure or Bushing Crack",
      detail: "Inspect O-rings and gaskets. Tighten bolts to torque specs. Clean surfaces."
    }
  ];

  const currentStep = steps.find(s => s.id === step);

  return (
    <div className="space-y-6">
       <StructuredData data={{
         "@context": "https://schema.org",
         "@type": "HowTo",
         "name": "Transformer Troubleshooting Guide",
         "step": steps.map(s => ({ "@type": "HowToStep", "text": s.q || s.result || "Question" }))
       }} />
       <SectionHeader title="Troubleshooting Wizard" subtitle="Interactive diagnostic decision tree for field engineers." breadcrumbs={['Tools', 'Troubleshooting']} />
       
       <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="bg-slate-900 text-white p-6">
                  <div className="flex items-center gap-3 mb-2">
                     <Activity className="text-accent" />
                     <h3 className="font-bold text-xl">Diagnostic Engine</h3>
                  </div>
                  <p className="opacity-80 text-sm">Select the observed symptoms to narrow down root causes.</p>
               </div>
               <div className="p-8">
                  {currentStep?.q ? (
                    <div className="space-y-6">
                       <h4 className="text-lg font-medium text-slate-800">{currentStep.q}</h4>
                       <div className="grid gap-3">
                          {currentStep.options?.map((opt, idx) => (
                            <button 
                              key={idx}
                              onClick={() => { setHistory([...history, opt.label]); setStep(opt.next); }}
                              className="p-4 text-left border border-slate-200 rounded-lg hover:border-secondary hover:bg-blue-50 transition-all flex justify-between group"
                            >
                              <span className="font-medium text-slate-700 group-hover:text-blue-800">{opt.label}</span>
                              <ChevronRight className="text-slate-300 group-hover:text-blue-500" />
                            </button>
                          ))}
                       </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                       <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <ClipboardCheck size={32} />
                       </div>
                       <h4 className="text-xl font-bold text-slate-900 mb-2">{currentStep?.result}</h4>
                       <p className="text-slate-600 mb-8 max-w-md mx-auto">{currentStep?.detail}</p>
                       <Button onClick={reset}>Start New Diagnosis</Button>
                    </div>
                  )}
               </div>
            </div>
          </div>
          
          <div className="space-y-6">
             <Card title="Session History">
                {history.length === 0 && <span className="text-slate-400 text-sm italic">No selections made.</span>}
                <ul className="space-y-4">
                   {history.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                         <div className="w-2 h-2 bg-secondary rounded-full"></div>
                         {item}
                      </li>
                   ))}
                </ul>
             </Card>
          </div>
       </div>
       <SocialShare />
    </div>
  );
};

