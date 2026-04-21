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

export const ReliabilityModule = () => {
  const [activeTab, setActiveTab] = useState('Asset Health Index (AHI)');
  const [hours, setHours] = useState(87600); // 10 years
  const [fails, setFails] = useState(1);
  const metrics = reliabilityMetrics(hours, fails);

  // System Reliability State
  const [sysRelInputs, setSysRelInputs] = useState({ r: 98, count: 2, type: 'parallel' as 'parallel' | 'series' });
  const [sysRelResult, setSysRelResult] = useState<string | null>(null);
  
  const calcSysRel = () => setSysRelResult(calculateSystemReliability(sysRelInputs.r, sysRelInputs.count, sysRelInputs.type));

  // Health Index State
  const [hiParams, setHiParams] = useState<HealthParameter[]>([
     { id: '1', name: 'DGA (Gases)', weight: 10, score: 3, description: 'TCG < 720 ppm, Normal Ratios' },
     { id: '2', name: 'Tan Delta (PF)', weight: 10, score: 4, description: '< 0.5% (Excellent)' },
     { id: '3', name: 'Oil Quality', weight: 8, score: 3, description: 'BDV > 50kV, IFT > 30' },
     { id: '4', name: 'Polarization Index', weight: 5, score: 2, description: 'PI > 1.25 (Fair)' },
     { id: '5', name: 'Furan (Paper)', weight: 6, score: 4, description: 'Furaldehyde < 0.1 ppm' },
     { id: '6', name: 'Bushing Condition', weight: 5, score: 3, description: 'C1/C2 Stable' }
  ]);

  const hiResult = calculateHealthIndex(hiParams);
  const curveData = generateFailureCurve(hiResult.score);

  const updateHiScore = (id: string, val: number) => {
     setHiParams(prev => prev.map(p => {
        if (p.id !== id) return p;
        // Map slider value to description logic
        let desc = "";
        switch (val) {
           case 4: desc = "Condition A (New/Excellent)"; break;
           case 3: desc = "Condition B (Good/Normal)"; break;
           case 2: desc = "Condition C (Fair/Aging)"; break;
           case 1: desc = "Condition D (Poor/Risk)"; break;
           case 0: desc = "Condition E (Very Poor/Critical)"; break;
           default: desc = "";
        }
        return { ...p, score: val, description: desc };
     }));
  };

  const getHealthColor = (score: number) => {
     if (score >= 85) return '#10b981'; // Green
     if (score >= 70) return '#3b82f6'; // Blue
     if (score >= 50) return '#f59e0b'; // Amber
     if (score >= 30) return '#f97316'; // Orange
     return '#ef4444'; // Red
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Reliability Engineering" subtitle="MTBF, Failure Rates, and Asset Management" breadcrumbs={['Tools', 'Reliability']} />
      <Tabs tabs={['MTBF Calculator', 'System Modeling', 'Asset Health Index (AHI)', 'Risk Matrix']} activeTab={activeTab} onChange={setActiveTab} />
      
      {activeTab === 'MTBF Calculator' && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card title="Failure Rate Analysis">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="input-ReliabilityModule-1" className="input-label">Total Operating Hours (Fleet)</label>
                      <input id="input-ReliabilityModule-1" type="number" value={hours} onChange={e => setHours(Number(e.target.value))} className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="input-ReliabilityModule-2" className="input-label">Number of Failures</label>
                      <input id="input-ReliabilityModule-2" type="number" value={fails} onChange={e => setFails(Number(e.target.value))} className="input-field" />
                  </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded border border-slate-200 flex flex-col justify-center">
                  <div className="mb-4">
                    <div className="text-xs text-slate-500 uppercase font-bold">MTBF (Mean Time Between Failures)</div>
                    <div className="text-2xl font-bold text-primary">{metrics.mtbf} <span className="text-sm font-normal text-slate-500">hours</span></div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold">Failure Rate (λ)</div>
                    <div className="text-2xl font-bold text-primary">{metrics.failureRate} <span className="text-sm font-normal text-slate-500">f/hr</span></div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card title="Bathtub Curve">
                <div className="h-40 w-full">
                  <ResponsiveContainer>
                    <LineChart data={[{x:0, y:10}, {x:10, y:2}, {x:50, y:2}, {x:80, y:3}, {x:100, y:8}]}>
                      <Line type="monotone" dataKey="y" stroke="#3b82f6" dot={false} strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-xs text-center text-slate-500 mt-1">Infant Mortality vs Wear Out</p>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'Asset Health Index (AHI)' && (
         <div className="grid lg:grid-cols-12 gap-8">
            {/* Input Section */}
            <div className="lg:col-span-5 space-y-4">
               <Card title="Assessment Criteria (CIGRE TB 461)">
                  <p className="text-xs text-slate-500 mb-6">Adjust the condition score (0-4) for each weighted parameter based on latest test results.</p>
                  <div className="space-y-6">
                     {hiParams.map((p) => (
                        <div key={p.id}>
                           <div className="flex justify-between items-end mb-2">
                              <label className="text-sm font-bold text-slate-700">{p.name}</label>
                              <span className={`text-xs px-2 py-0.5 rounded ${p.score >= 3 ? 'bg-green-100 text-green-700' : p.score >= 2 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                                 Score: {p.score}/4
                              </span>
                           </div>
                           <input 
                              type="range" min="0" max="4" step="1" 
                              value={p.score} 
                              onChange={(e) => updateHiScore(p.id, Number(e.target.value))}
                              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                           />
                           <div className="flex justify-between mt-1 text-[10px] text-slate-400">
                              <span>Critical (0)</span>
                              <span>Excellent (4)</span>
                           </div>
                           <p className="text-xs text-slate-500 mt-1 italic">{p.description}</p>
                        </div>
                     ))}
                  </div>
               </Card>
            </div>

            {/* Dashboard Section */}
            <div className="lg:col-span-7 space-y-6">
               <div className="grid md:grid-cols-2 gap-6">
                  {/* Gauge Card */}
                  <Card title="Transformer Health Score">
                     <div className="h-48 relative flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                           <PieChart>
                              <Pie
                                 data={[{ value: hiResult.score }, { value: 100 - hiResult.score }]}
                                 cx="50%" cy="70%"
                                 startAngle={180} endAngle={0}
                                 innerRadius="60%" outerRadius="80%"
                                 paddingAngle={5}
                                 dataKey="value"
                              >
                                 <Cell fill={getHealthColor(hiResult.score)} />
                                 <Cell fill="#e2e8f0" />
                              </Pie>
                           </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                           <div className="text-5xl font-bold text-slate-800">{hiResult.score}</div>
                           <div className="text-xs uppercase font-bold text-slate-400">Index Value</div>
                        </div>
                     </div>
                     <div className="text-center pb-2">
                        <span className="text-lg font-bold" style={{ color: getHealthColor(hiResult.score) }}>{hiResult.condition}</span>
                     </div>
                  </Card>

                  {/* Residual Life Card */}
                  <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 flex flex-col justify-center">
                     <div className="flex items-center gap-2 mb-4">
                        <Clock className="text-secondary" />
                        <h4 className="font-bold text-slate-800">Residual Life Estimate</h4>
                     </div>
                     <div className="text-3xl font-bold text-slate-900 mb-2">{hiResult.expectedLife}</div>
                     <div className="bg-slate-50 p-3 rounded text-xs text-slate-600 border-l-4 border-secondary">
                        <strong>Recommended Action:</strong> <br/>
                        {hiResult.action}
                     </div>
                  </div>
               </div>

               {/* Probability Curve */}
               <Card title="Probability of Failure (POF) Curve">
                  <div className="h-64 w-full">
                     <ResponsiveContainer>
                        <AreaChart data={curveData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                           <defs>
                              <linearGradient id="colorProb" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                                 <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                              </linearGradient>
                           </defs>
                           <XAxis dataKey="hi" label={{ value: 'Health Index', position: 'insideBottom', offset: -5, fontSize: 10 }} tick={{fontSize: 10}} reversed />
                           <YAxis label={{ value: 'Probability (%)', angle: -90, position: 'insideLeft', fontSize: 10 }} tick={{fontSize: 10}} />
                           <CartesianGrid strokeDasharray="3 3" />
                           <Tooltip />
                           <ReferenceArea x1={hiResult.score} x2={hiResult.score + 1} fill="blue" fillOpacity={0.5} label="You" />
                           <Area type="monotone" dataKey="prob" stroke="#ef4444" fillOpacity={1} fill="url(#colorProb)" name="Failure Probability" />
                        </AreaChart>
                     </ResponsiveContainer>
                  </div>
                  <div className="flex justify-between items-center mt-2 text-xs text-slate-500">
                     <span>Estimated POF: <strong>{hiResult.failureProb.toFixed(1)}%</strong></span>
                     <span className="flex items-center gap-1"><TrendingDown size={12}/> Exponential Model</span>
                  </div>
               </Card>
            </div>
         </div>
      )}

      {activeTab === 'System Modeling' && (
         <div className="grid md:grid-cols-2 gap-6">
            <Card title="Redundancy Calculator (RBD)">
               <p className="text-sm text-slate-600 mb-4">Calculate the system availability based on component configuration (Series vs Parallel).</p>
               <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="input-ReliabilityModule-3" className="input-label">Asset Reliability (%)</label>
                      <input id="input-ReliabilityModule-3" type="number" value={sysRelInputs.r} onChange={e => setSysRelInputs({...sysRelInputs, r: Number(e.target.value)})} className="input-field" />
                     </div>
                     <div>
                        <label htmlFor="input-ReliabilityModule-4" className="input-label">Count (n)</label>
                      <input id="input-ReliabilityModule-4" type="number" value={sysRelInputs.count} onChange={e => setSysRelInputs({...sysRelInputs, count: Number(e.target.value)})} className="input-field" />
                     </div>
                  </div>
                  <div>
                     <label className="input-label">Configuration</label>
                     <div className="flex gap-4 mt-1">
                        <label className="flex items-center gap-2 text-sm">
                           <input type="radio" checked={sysRelInputs.type === 'parallel'} onChange={() => setSysRelInputs({...sysRelInputs, type: 'parallel'})} />
                           Parallel (Redundant 1-of-n)
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                           <input type="radio" checked={sysRelInputs.type === 'series'} onChange={() => setSysRelInputs({...sysRelInputs, type: 'series'})} />
                           Series (n-1 Dependency)
                        </label>
                     </div>
                  </div>
                  <Button onClick={calcSysRel} className="w-full">Calculate System Reliability</Button>
               </div>
               {sysRelResult && (
                  <div className="mt-6 text-center bg-indigo-50 p-6 rounded border border-indigo-100">
                     <div className="text-xs uppercase font-bold text-indigo-500">System Reliability</div>
                     <div className="text-4xl font-bold text-indigo-900">{sysRelResult}%</div>
                  </div>
               )}
            </Card>
            <div className="space-y-6">
               <div className="bg-white p-6 rounded border border-slate-200">
                  <div className="flex items-center gap-3 mb-3">
                     <Shield className="text-secondary" />
                     <h4 className="font-bold text-slate-800">Reliability Logic</h4>
                  </div>
                  <p className="text-sm text-slate-600 mb-4">
                     <strong>Parallel (Active Redundancy):</strong> System works if at least one component works. <br/><br/>
                     <strong>Series (Dependency):</strong> System fails if any single component fails.
                  </p>
               </div>
            </div>
         </div>
      )}

      {activeTab === 'Risk Matrix' && (
        <Card title="Risk Matrix Generator (FMEA)">
              <div className="grid grid-cols-3 gap-1 h-64 text-xs text-white font-bold text-center">
                <div className="bg-green-500 flex items-center justify-center flex-col p-2"><span>Low Prob</span><span>Low Impact</span></div>
                <div className="bg-yellow-500 flex items-center justify-center flex-col p-2"><span>Med Prob</span><span>Low Impact</span></div>
                <div className="bg-orange-500 flex items-center justify-center flex-col p-2"><span>High Prob</span><span>Low Impact</span></div>
                
                <div className="bg-green-500 flex items-center justify-center flex-col p-2"><span>Low Prob</span><span>Med Impact</span></div>
                <div className="bg-yellow-500 flex items-center justify-center flex-col p-2"><span>Med Prob</span><span>Med Impact</span></div>
                <div className="bg-red-500 flex items-center justify-center flex-col p-2"><span>High Prob</span><span>Med Impact</span></div>
                
                <div className="bg-orange-500 flex items-center justify-center flex-col p-2"><span>Low Prob</span><span>High Impact</span></div>
                <div className="bg-red-500 flex items-center justify-center flex-col p-2"><span>Med Prob</span><span>High Impact</span></div>
                <div className="bg-red-700 flex items-center justify-center flex-col p-2"><span>High Prob</span><span>High Impact</span></div>
              </div>
              <p className="text-xs text-slate-500 mt-2">Based on IEC 60812 (FMEA) principles.</p>
        </Card>
      )}
      <SocialShare />
    </div>
  );
};

