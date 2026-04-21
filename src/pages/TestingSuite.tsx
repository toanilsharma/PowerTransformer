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

export const TestingSuite = () => {
  const [activeTab, setActiveTab] = useState('Test Methods');
  const [simInput, setSimInput] = useState({ ir: 2000, ratio: 0.1, bdv: 60 });
  const [simStatus, setSimStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  const checkCommissioning = () => {
    if (simInput.ir > 1000 && simInput.ratio < 0.5 && simInput.bdv > 50) {
      setSimStatus('approved');
    } else {
      setSimStatus('rejected');
    }
  };

  const tests = [
    { title: "Insulation Resistance (IR)", code: "IEEE C57.12.90", desc: "Measures resistance between windings and ground (Megger). Checks for moisture/contamination.", unit: "GΩ (Gigohms)" },
    { title: "Winding Resistance", code: "IEC 60076-1", desc: "DC resistance measurement to detect loose connections or broken strands.", unit: "mΩ (Milliohms)" },
    { title: "Turns Ratio (TTR)", code: "IEC 60076-1", desc: "Verifies voltage ratio and vector group. Detects shorted turns.", unit: "Ratio Error %" },
    { title: "Sweep Frequency (SFRA)", code: "IEC 60076-18", desc: "Detects mechanical deformation, core movement, or winding collapse.", unit: "dB vs Hz" },
    { title: "Tan Delta / PF", code: "IEEE C57.152", desc: "Dielectric loss angle. Measure of insulation quality and moisture content.", unit: "% PF" },
  ];

  return (
     <div className="space-y-6">
        <SectionHeader title="Testing & Commissioning Suite" subtitle="Procedures and standard values for acceptance testing." breadcrumbs={['Tools', 'Commissioning']} />
        <Tabs tabs={['Test Methods', 'Virtual Commissioning Simulator']} activeTab={activeTab} onChange={setActiveTab} />

        {activeTab === 'Test Methods' && (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              {tests.map((t, i) => (
                  <div key={i} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                        <h3 className="font-bold text-slate-800">{t.title}</h3>
                        <span className="text-[10px] font-mono bg-slate-100 px-2 py-1 rounded text-slate-500">{t.code}</span>
                    </div>
                    <p className="text-sm text-slate-600 mb-4">{t.desc}</p>
                    <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider">
                        <Activity size={14} />
                        Output: {t.unit}
                    </div>
                  </div>
              ))}
            </div>
            <Card title="Diagnostic Acceptance Criteria (NETA / IEC)">
              <div className="overflow-hidden rounded border border-slate-200">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-slate-100 font-bold text-xs uppercase">
                    <tr><th className="p-3">Test</th><th className="p-3">Limit (New)</th><th className="p-3">Limit (Service)</th><th className="p-3">Fail Cause</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    <tr><td className="p-3 font-bold">Turns Ratio (TTR)</td><td>± 0.5%</td><td>± 0.5%</td><td>Shorted turns, tap changer fault</td></tr>
                    <tr><td className="p-3 font-bold">Winding Res (DC)</td><td>&lt; 2% deviation</td><td>&lt; 5% deviation</td><td>Loose connection, broken strand</td></tr>
                    <tr><td className="p-3 font-bold">Power Factor (PF)</td><td>&lt; 0.5% (20°C)</td><td>&lt; 1.0% (20°C)</td><td>Wet insulation, carbon, sludge</td></tr>
                    <tr><td className="p-3 font-bold">Insulation Res (IR)</td><td>&gt; 10 GΩ</td><td>&gt; 1 GΩ / kV</td><td>Moisture, conductive path</td></tr>
                  </tbody>
                </table>
              </div>
            </Card>
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-lg flex gap-4 items-start mt-6">
              <Info className="text-blue-600 shrink-0 mt-1" />
              <div>
                  <h4 className="font-bold text-blue-900">Safety Checklist</h4>
                  <p className="text-sm text-blue-800 mt-1">Always ensure the transformer is de-energized and grounded before performing any off-line diagnostic tests. Disconnect bushings from surge arresters.</p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'Virtual Commissioning Simulator' && (
          <div className="grid md:grid-cols-2 gap-6">
             <Card title="Pre-Energization Checklist">
                <p className="text-sm text-slate-600 mb-4">Enter field test results to validate readiness for energization.</p>
                <div className="space-y-4">
                   <div>
                      <label htmlFor="input-TestingSuite-1" className="input-label">Insulation Resistance (MΩ)</label>
                      <input id="input-TestingSuite-1" type="number" value={simInput.ir} onChange={e => setSimInput({...simInput, ir: Number(e.target.value)})} className="input-field" />
                      <span className="text-xs text-slate-400">Min Limit: 1000 MΩ</span>
                   </div>
                   <div>
                      <label htmlFor="input-TestingSuite-2" className="input-label">Ratio Error (%)</label>
                      <input id="input-TestingSuite-2" type="number" step="0.1" value={simInput.ratio} onChange={e => setSimInput({...simInput, ratio: Number(e.target.value)})} className="input-field" />
                      <span className="text-xs text-slate-400">Max Limit: 0.5%</span>
                   </div>
                   <div>
                      <label htmlFor="input-TestingSuite-3" className="input-label">Oil BDV (kV)</label>
                      <input id="input-TestingSuite-3" type="number" value={simInput.bdv} onChange={e => setSimInput({...simInput, bdv: Number(e.target.value)})} className="input-field" />
                      <span className="text-xs text-slate-400">Min Limit: 50 kV</span>
                   </div>
                   <Button onClick={checkCommissioning} className="w-full">Validate & Generate Permit</Button>
                </div>
             </Card>
             
             <div className="space-y-6">
               {simStatus === 'pending' && (
                  <div className="bg-slate-100 h-full rounded border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 p-8">
                     <ClipboardCheck size={48} className="mb-4 opacity-50" />
                     <p>Awaiting Input Data...</p>
                  </div>
               )}
               {simStatus === 'approved' && (
                  <div className="bg-green-50 h-full rounded border border-green-200 flex flex-col items-center justify-center text-green-800 p-8 text-center">
                     <CheckCircle size={64} className="mb-4 text-green-600" />
                     <h3 className="text-2xl font-bold mb-2">READY TO ENERGIZE</h3>
                     <p className="text-sm">All critical parameters are within IEC/IEEE limits. Interlock released.</p>
                  </div>
               )}
               {simStatus === 'rejected' && (
                  <div className="bg-red-50 h-full rounded border border-red-200 flex flex-col items-center justify-center text-red-800 p-8 text-center">
                     <Unlock size={64} className="mb-4 text-red-600" />
                     <h3 className="text-2xl font-bold mb-2">LOCKOUT ENGAGED</h3>
                     <p className="text-sm">One or more parameters failed acceptance criteria. Do not energize.</p>
                  </div>
               )}
             </div>
          </div>
        )}
        
        <SocialShare />
     </div>
  );
};
