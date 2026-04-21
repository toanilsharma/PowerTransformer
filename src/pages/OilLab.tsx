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

export const OilLab = () => {
  const [activeTab, setActiveTab] = useState('DGA & Fault Gases');
  const [dga, setDga] = useState<DGAInput>({ h2: 10, ch4: 5, c2h6: 2, c2h4: 5, c2h2: 0, co: 150, co2: 2000 });
  const [dgaResult, setDgaResult] = useState<DGAResult | null>(null);

  const [oilQ, setOilQ] = useState<OilQualityInput>({ bdv: 60, moisture: 10, acidity: 0.05, ift: 30, ddf: 0.005, resistivity: 100, flashPoint: 145, viscosity: 9.0, color: 1.5, pcb: 0 });
  const [oilQResult, setOilQResult] = useState<any>(null);

  const [moistEq, setMoistEq] = useState<MoistureEquilibriumInput>({ moistureInOil: 10, temperature: 45 });
  const [moistResult, setMoistResult] = useState<any>(null);

  const [furan, setFuran] = useState<FuranInput>({ furan: 0.1 });
  const [furanResult, setFuranResult] = useState<any>(null);

  const runDga = () => setDgaResult(analyzeDGA(dga));
  const runOilQ = () => setOilQResult(assessOilQuality(oilQ));
  const runFuran = () => setFuranResult(calculateDP(furan));
  const runMoistEq = () => setMoistResult(calculateMoistureEquilibrium(moistEq));

  const handlePrintReport = () => {
    window.print();
  };

  const dgaChartData = [
    { name: 'H2', ppm: dga.h2 }, { name: 'CH4', ppm: dga.ch4 }, { name: 'C2H6', ppm: dga.c2h6 },
    { name: 'C2H4', ppm: dga.c2h4 }, { name: 'C2H2', ppm: dga.c2h2 }, { name: 'CO', ppm: dga.co/10 }
  ];

  // Logic for Visualizations
  const duvalCoords = calculateDuvalCoordinates(dga.ch4, dga.c2h4, dga.c2h2);
  const radarData = normalizeOilData(oilQ);
  const mockTrendMoisture = generateMockHistory(oilQ.moisture, 'degrading');
  const mockTrendBDV = generateMockHistory(oilQ.bdv, 'degrading');

  // --- Reusable Visual Components ---

  const renderDuvalTriangle = () => (
    <Card title="Duval Triangle 1 (Fault Visualization)">
      <div className="flex justify-center py-4">
          <svg width="300" height="260" viewBox="0 0 120 100" className="overflow-visible">
            {/* Triangle Background */}
            <polygon points="50,0 100,86.6 0,86.6" fill="none" stroke="#cbd5e1" strokeWidth="1" />
            
            {/* Zones (Simplified representation) */}
            <path d="M 50 0 L 100 86.6 L 0 86.6 Z" fill="none" />
            
            {/* Labels */}
            <text x="50" y="-5" textAnchor="middle" fontSize="6" fill="#64748b">CH4 (100%)</text>
            <text x="105" y="90" textAnchor="start" fontSize="6" fill="#64748b">C2H4 (100%)</text>
            <text x="-5" y="90" textAnchor="end" fontSize="6" fill="#64748b">C2H2 (100%)</text>

            {/* Plot Point */}
            <circle cx={duvalCoords.x} cy={duvalCoords.y} r="3" fill="#ef4444" stroke="white" strokeWidth="1" />
            
            {/* Legend */}
            <text x="60" y="105" textAnchor="middle" fontSize="5" fill="#ef4444">Current DGA Point</text>
          </svg>
      </div>
      <p className="text-xs text-center text-slate-500 mt-2">IEC 60599 Diagnostic Method</p>
    </Card>
  );

  const renderRadarChart = () => (
    <Card title="Oil Quality Index (Spider Chart)">
      <div className="h-64 w-full">
          <ResponsiveContainer>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{fontSize:10}} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                <Radar name="Oil Health" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
      </div>
    </Card>
  );

  const renderTrendCharts = () => (
    <Card title="Trend Analysis (Moisture & BDV)">
      <div className="h-64 w-full">
          <ResponsiveContainer>
            <LineChart data={mockTrendMoisture}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" tick={{fontSize:10}} />
                <YAxis yAxisId="left" tick={{fontSize:10}} label={{value: 'Moisture (ppm)', angle: -90, position: 'insideLeft', fontSize:10}} />
                <YAxis yAxisId="right" orientation="right" tick={{fontSize:10}} label={{value: 'BDV (kV)', angle: 90, position: 'insideRight', fontSize:10}} />
                <Tooltip />
                <Legend />
                <ReferenceArea y1={0} y2={10} yAxisId="left" fill="green" fillOpacity={0.05} />
                <ReferenceArea y1={30} y2={100} yAxisId="left" fill="red" fillOpacity={0.05} />
                <Line yAxisId="left" type="monotone" dataKey="value" stroke="#3b82f6" name="Moisture" strokeWidth={2} />
                <Line yAxisId="right" type="monotone" data={mockTrendBDV} dataKey="value" stroke="#10b981" name="BDV" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
      </div>
      <p className="text-xs text-center text-slate-400 mt-2">6-Month Rolling Trend (Simulated History)</p>
    </Card>
  );

  const renderCrossPlot = () => (
    <Card title="Aging Cross-Plot (Acidity vs IFT)">
      <div className="h-64 w-full">
          <ResponsiveContainer>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid />
                <XAxis type="number" dataKey="x" name="Acidity" unit=" mgKOH" label={{ value: 'Acidity', position: 'bottom', fontSize: 10 }} />
                <YAxis type="number" dataKey="y" name="IFT" unit=" mN/m" label={{ value: 'IFT', angle: -90, position: 'insideLeft', fontSize: 10 }} domain={[0, 60]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <ReferenceArea x1={0} x2={0.1} y1={30} y2={60} fill="green" fillOpacity={0.1} />
                <ReferenceArea x1={0.15} x2={0.5} y1={0} y2={25} fill="red" fillOpacity={0.1} />
                <Scatter name="Current Status" data={[{ x: oilQ.acidity, y: oilQ.ift }]} fill="#f59e0b" shape="circle" />
            </ScatterChart>
          </ResponsiveContainer>
      </div>
      <div className="flex justify-between text-[10px] text-slate-500 px-4">
          <span>Top Left: Healthy (New Oil)</span>
          <span>Bottom Right: Sludge Formation</span>
      </div>
    </Card>
  );

  const renderBeforeAfter = () => (
    <Card title="Filtration Impact Simulator">
        <div className="h-56 w-full">
          <ResponsiveContainer>
              <BarChart data={[
                { param: 'Moisture', Before: oilQ.moisture, After: 5 },
                { param: 'BDV', Before: oilQ.bdv, After: 75 },
                { param: 'Acidity', Before: oilQ.acidity * 100, After: 1 } // Scaled for viz
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="param" tick={{fontSize:10}} />
                <YAxis tick={{fontSize:10}} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Before" fill="#cbd5e1" name="Current" />
                <Bar dataKey="After" fill="#10b981" name="Post-Filtration" />
              </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-center text-slate-400">*Acidity scaled x100</p>
    </Card>
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Dissolved Gas Analysis Tool",
    "applicationCategory": "DiagnosticApplication",
    "operatingSystem": "Web",
    "description": "DGA fault interpretation using Duval and Rogers methods per IEC 60599"
  };

  return (
    <div className="space-y-6">
      <StructuredData data={schema} />
      <SectionHeader 
        title="Oil Analysis Laboratory" 
        subtitle="Industrial-grade diagnostics suite covering Electrical, Chemical, Physical, and DGA analysis."
        breadcrumbs={['Tools', 'Oil Lab']}
      />
      
      <Tabs 
        tabs={['DGA & Fault Gases', 'Physicochemical & Electrical', 'Paper Insulation (Furan/H2O)', 'Metals, PCB & Advanced', 'OLTC Oil Analysis', 'Management Dashboard & Trends']} 
        activeTab={activeTab} 
        onChange={setActiveTab} 
      />

      {activeTab === 'DGA & Fault Gases' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6 no-print">
            <Card title="Input Gases (ppm)">
              <div className="grid grid-cols-2 gap-4 text-sm">
                {Object.keys(dga).map((gas) => (
                  <div key={gas}>
                    <label htmlFor="input-OilLab-1" className="input-label">{gas}</label>
                      <input id="input-OilLab-1" 
                      type="number" 
                      value={dga[gas as keyof DGAInput]} 
                      onChange={e => setDga({...dga, [gas]: Number(e.target.value)})}
                      className="input-field"
                    />
                  </div>
                ))}
              </div>
              <Button onClick={runDga} className="w-full mt-6">Diagnose Fault (IEC 60599)</Button>
            </Card>
            <div className="bg-white p-4 rounded border border-slate-200 text-xs text-slate-600">
              <div className="flex items-center gap-2 font-bold mb-2 text-slate-800"><FlaskConical size={14}/><span>Technique: Headspace GC</span></div>
              <p>Headspace sampling and <strong>Gas Chromatography</strong> analysis (ASTM D3612 / IEC 60567). Identifies H₂, CH₄, C₂H₂, C₂H₄, CO, CO₂.</p>
              <div className="mt-4 flex items-center gap-2 font-bold mb-2 text-slate-800"><Microscope size={14}/><span>Advanced DGA: GC-MS</span></div>
              <p>Gas Chromatography–Mass Spectrometry is used for detailed speciation of organics and when unusual species are suspected.</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {dgaResult && (
              <>
              <Card 
                title="Diagnostic Report" 
                action={
                  <Button variant="outline" className="text-xs py-1 h-8" onClick={handlePrintReport}>
                    <Printer size={14} className="mr-2" /> Download PDF
                  </Button>
                }
              >
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-slate-50 rounded border border-slate-200">
                    <div className="text-xs text-slate-500 uppercase font-bold">Rogers Ratio</div>
                    <div className="font-bold text-lg text-primary">{dgaResult.rogersDiagnosis}</div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded border border-slate-200">
                    <div className="text-xs text-slate-500 uppercase font-bold">Duval Triangle 1</div>
                    <div className="font-bold text-lg text-primary">{dgaResult.duvalDiagnosis}</div>
                  </div>
                </div>

                <Alert 
                  type={dgaResult.status === 'Alarm' || dgaResult.status === 'Warning' ? 'error' : dgaResult.status === 'Caution' ? 'warning' : 'success'} 
                  title={`Condition: ${dgaResult.status}`}
                  message={dgaResult.recommendation} 
                />

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div className="h-48 w-full">
                     <h5 className="text-xs font-bold text-slate-500 mb-2">Gas Concentration Profile</h5>
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dgaChartData}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis dataKey="name" tickLine={false} tick={{fontSize:10}} />
                           <YAxis tick={{fontSize:10}} />
                           <Tooltip cursor={{fill: '#f1f5f9'}} />
                           <Bar dataKey="ppm" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
                  <div className="h-48 w-full">
                     <h5 className="text-xs font-bold text-slate-500 mb-2">Ratios (Rogers/IEC)</h5>
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={[
                           { r: 'CH4/H2', val: dga.ch4 / (dga.h2 || 1) },
                           { r: 'C2H2/C2H4', val: dga.c2h2 / (dga.c2h4 || 1) },
                           { r: 'C2H4/C2H6', val: dga.c2h4 / (dga.c2h6 || 1) }
                        ]}>
                           <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                           <XAxis type="number" hide />
                           <YAxis dataKey="r" type="category" width={80} tick={{fontSize:10}} />
                           <Tooltip />
                           <Bar dataKey="val" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
                </div>
              </Card>
              
              {/* Intelligent Context: Show Duval Triangle Here Immediately */}
              <div className="grid md:grid-cols-2 gap-6">
                  {renderDuvalTriangle()}
                  <Card title="Key Gas Interpretation Guide (IEC 60599)">
                    <div className="overflow-x-auto h-64 overflow-y-auto">
                      <table className="min-w-full text-xs text-left">
                        <thead className="bg-slate-100 uppercase font-bold text-slate-600 sticky top-0">
                          <tr><th className="p-3">Fault</th><th className="p-3">Key Gas</th><th className="p-3">Mechanism</th></tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <tr className="hover:bg-slate-50">
                            <td className="p-3 font-bold text-blue-600">Corona</td>
                            <td className="p-3 font-bold">Hydrogen (H₂)</td>
                            <td className="p-3 text-slate-600">Low energy discharges. Ionization.</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="p-3 font-bold text-red-600">Arcing</td>
                            <td className="p-3 font-bold">Acetylene (C₂H₂)</td>
                            <td className="p-3 text-slate-600">High-energy breakdown ({'>'}700°C).</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="p-3 font-bold text-amber-600">Cellulose</td>
                            <td className="p-3 font-bold">CO / CO₂</td>
                            <td className="p-3 text-slate-600">Paper overheating.</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="p-3 font-bold text-orange-600">Hot Oil</td>
                            <td className="p-3 font-bold">CH₄ / C₂H₄</td>
                            <td className="p-3 text-slate-600">Oil thermal decomposition.</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </Card>
              </div>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === 'Physicochemical & Electrical' && (
        <div className="space-y-8">
           <Card title="Oil Property Calculator (Electrical, Chemical & Physical)">
             <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                   <div>
                      <label htmlFor="input-OilLab-2" className="input-label">BDV (kV)</label>
                      <input id="input-OilLab-2" type="number" value={oilQ.bdv} onChange={e => setOilQ({...oilQ, bdv: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 60156</span>
                   </div>
                   <div>
                      <label htmlFor="input-OilLab-3" className="input-label">Moisture (ppm)</label>
                      <input id="input-OilLab-3" type="number" value={oilQ.moisture} onChange={e => setOilQ({...oilQ, moisture: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 60814</span>
                   </div>
                   <div>
                      <label htmlFor="input-OilLab-4" className="input-label">Acidity (mgKOH/g)</label>
                      <input id="input-OilLab-4" type="number" step="0.01" value={oilQ.acidity} onChange={e => setOilQ({...oilQ, acidity: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 62021-1</span>
                   </div>
                   <div>
                      <label htmlFor="input-OilLab-5" className="input-label">IFT (mN/m)</label>
                      <input id="input-OilLab-5" type="number" value={oilQ.ift} onChange={e => setOilQ({...oilQ, ift: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">ASTM D971</span>
                   </div>
                   <div>
                      <label htmlFor="input-OilLab-6" className="input-label">DDF (Tan δ)</label>
                      <input id="input-OilLab-6" type="number" step="0.001" value={oilQ.ddf} onChange={e => setOilQ({...oilQ, ddf: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 60247 (90°C)</span>
                   </div>
                   <div>
                      <label htmlFor="input-OilLab-7" className="input-label">Resistivity (GΩ·m)</label>
                      <input id="input-OilLab-7" type="number" value={oilQ.resistivity} onChange={e => setOilQ({...oilQ, resistivity: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 60247 (90°C)</span>
                   </div>
                   <div>
                      <label htmlFor="input-OilLab-8" className="input-label">Flash Point (°C)</label>
                      <input id="input-OilLab-8" type="number" value={oilQ.flashPoint} onChange={e => setOilQ({...oilQ, flashPoint: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">ISO 2592</span>
                   </div>
                   <div>
                      <label htmlFor="input-OilLab-9" className="input-label">Viscosity (cSt)</label>
                      <input id="input-OilLab-9" type="number" value={oilQ.viscosity} onChange={e => setOilQ({...oilQ, viscosity: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">ISO 3104</span>
                   </div>
                   <div>
                      <label htmlFor="input-OilLab-10" className="input-label">Color (0-8)</label>
                      <input id="input-OilLab-10" type="number" step="0.5" max="8" value={oilQ.color} onChange={e => setOilQ({...oilQ, color: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">ASTM D1500</span>
                   </div>
                </div>
                <Button onClick={runOilQ} className="w-full mt-4">Assess Comprehensive Oil Quality (IEC 60422)</Button>
             </div>
             {oilQResult && (
                <div className="mt-6 space-y-6">
                   <Alert 
                      type={oilQResult.condition === 'Good' ? 'success' : oilQResult.condition.includes('Critical') ? 'error' : 'warning'}
                      title={`Overall Condition: ${oilQResult.condition}`}
                      message={oilQResult.action}
                   />
                   
                   {/* Intelligent Context: Charts appear immediately after calculation */}
                   <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                      {renderRadarChart()}
                      {renderTrendCharts()}
                      {renderCrossPlot()}
                      {renderBeforeAfter()}
                   </div>
                </div>
             )}
           </Card>
           
           <div className="bg-white p-6 rounded-lg border border-slate-200">
             <SectionHeader title="Deep Dive: Electrical & Physical Properties" subtitle="Detailed limits and standards for maintenance." />
             
             <div className="grid md:grid-cols-3 gap-8">
                
                {/* Electrical Properties Column */}
                <div className="space-y-6">
                   <h3 className="flex items-center gap-2 font-bold text-lg text-blue-700 border-b pb-2 border-blue-100">
                     <Zap className="text-blue-500" size={20}/> Electrical Tests
                   </h3>
                   
                   <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm">Breakdown Voltage (BDV)</h4>
                      <p className="text-xs text-slate-600 mt-1 mb-2">Checks moisture & suspended impurities.</p>
                      <div className="text-xs p-2 bg-white rounded border border-slate-200 text-slate-500 space-y-1">
                         <div><strong>New Oil:</strong> ≥ 70 kV</div>
                         <div><strong>In-Service:</strong> ≥ 50 kV</div>
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400">Ref: IEC 60156</div>
                   </div>

                   <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm">Dielectric Dissipation Factor (Tan δ)</h4>
                      <p className="text-xs text-slate-600 mt-1 mb-2">Measures insulation aging & contamination.</p>
                      <div className="text-xs p-2 bg-white rounded border border-slate-200 text-slate-500 space-y-1">
                         <div><strong>New Oil:</strong> &lt; 0.5%</div>
                         <div><strong>In-Service:</strong> &lt; 1.0% (at 90°C)</div>
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400">Ref: IEC 60247</div>
                   </div>
                </div>

                {/* Chemical Properties Column */}
                <div className="space-y-6">
                   <h3 className="flex items-center gap-2 font-bold text-lg text-emerald-700 border-b pb-2 border-emerald-100">
                     <FlaskConical className="text-emerald-500" size={20}/> Chemical Tests
                   </h3>

                   <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm">Moisture Content (Water)</h4>
                      <p className="text-xs text-slate-600 mt-1 mb-2">Major cause of breakdown. Karl Fischer method.</p>
                      <div className="text-xs p-2 bg-white rounded border border-slate-200 text-slate-500 space-y-1">
                         <div><strong>New Oil:</strong> &lt; 10 ppm</div>
                         <div><strong>In-Service:</strong> &lt; 30 ppm</div>
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400">Ref: IEC 60814</div>
                   </div>

                   <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm">Acidity (Neutralization Num)</h4>
                      <p className="text-xs text-slate-600 mt-1 mb-2">Indicates oxidation rate.</p>
                      <div className="text-xs p-2 bg-white rounded border border-slate-200 text-slate-500 space-y-1">
                         <div><strong>New Oil:</strong> &lt; 0.01 mgKOH/g</div>
                         <div><strong>In-Service:</strong> &lt; 0.1 mgKOH/g</div>
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400">Ref: IEC 62021-1</div>
                   </div>
                </div>

                {/* Physical Properties Column */}
                <div className="space-y-6">
                   <h3 className="flex items-center gap-2 font-bold text-lg text-amber-700 border-b pb-2 border-amber-100">
                     <Droplet className="text-amber-500" size={20}/> Physical Tests
                   </h3>

                   <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm">Interfacial Tension (IFT)</h4>
                      <p className="text-xs text-slate-600 mt-1 mb-2">Sensitive indicator of sludge/polar contaminants.</p>
                      <div className="text-xs p-2 bg-white rounded border border-slate-200 text-slate-500 space-y-1">
                         <div><strong>New Oil:</strong> {'>'} 40 mN/m</div>
                         <div><strong>In-Service:</strong> {'<'} 20 mN/m (Bad)</div>
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400">Ref: ASTM D971</div>
                   </div>

                   <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm">Color & Appearance</h4>
                      <p className="text-xs text-slate-600 mt-1 mb-2">Visual indicator of oxidation.</p>
                      <div className="text-xs p-2 bg-white rounded border border-slate-200 text-slate-500">
                         Scale: 0.5 (Clear) to 8.0 (Dark). Darker = Oxidized.
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400">Ref: ASTM D1500</div>
                   </div>
                </div>

             </div>
           </div>
        </div>
      )}

      {activeTab === 'Paper Insulation (Furan/H2O)' && (
         <div className="grid md:grid-cols-2 gap-6">
           <Card title="Furan Analysis (IEC 61198)">
              <p className="text-slate-600 mb-4 text-sm">
                <strong>Technique: HPLC</strong> (High Performance Liquid Chromatography). 
                Measures 2-Furaldehyde (2-FAL) which is a specific marker for cellulose degradation.
              </p>
              <div className="space-y-4">
                 <div>
                   <label htmlFor="input-OilLab-11" className="input-label">2-FAL Content (ppm)</label>
                      <input id="input-OilLab-11" type="number" step="0.1" value={furan.furan} onChange={e => setFuran({furan: Number(e.target.value)})} className="input-field" />
                   <span className="text-[10px] text-slate-400">Note: 1000 ppb = 1 ppm. 1 ppm is critical.</span>
                 </div>
                 <Button onClick={runFuran} className="w-full">Calculate DP (Degree of Polymerization)</Button>
              </div>
              {furanResult && (
                 <div className="mt-6 bg-slate-50 p-6 rounded border border-slate-100 text-center">
                    <div className="text-xs uppercase text-slate-500 font-bold mb-2">Estimated DP Value</div>
                    <div className="text-4xl font-bold text-primary mb-2">{furanResult.dp}</div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${furanResult.condition === 'Healthy' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                       {furanResult.condition}
                    </span>
                 </div>
              )}
           </Card>

           <div className="space-y-6">
             <Card title="Moisture Equilibrium (Oommen Curves)">
                <p className="text-slate-600 mb-4 text-sm">
                  Calculates <strong>% Moisture in Paper</strong> based on oil ppm and sampling temperature. 
                  Critical for assessing bubbling risk during overload.
                </p>
                <div className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="input-OilLab-12" className="input-label">Oil Moisture (ppm)</label>
                      <input id="input-OilLab-12" type="number" value={moistEq.moistureInOil} onChange={e => setMoistEq({...moistEq, moistureInOil: Number(e.target.value)})} className="input-field" />
                      </div>
                      <div>
                        <label htmlFor="input-OilLab-13" className="input-label">Oil Temp (°C)</label>
                      <input id="input-OilLab-13" type="number" value={moistEq.temperature} onChange={e => setMoistEq({...moistEq, temperature: Number(e.target.value)})} className="input-field" />
                      </div>
                   </div>
                   <Button onClick={runMoistEq} variant="secondary" className="w-full">Calculate Paper Moisture %</Button>
                </div>
                {moistResult && (
                   <div className="mt-6">
                     <Alert 
                       type={Number(moistResult.moistureInPaper) < 2 ? 'success' : 'error'}
                       title={`Paper Moisture: ${moistResult.moistureInPaper}%`}
                       message={`Status: ${moistResult.status}`}
                     />
                   </div>
                )}
             </Card>
           </div>
         </div>
      )}

      {activeTab === 'Metals, PCB & Advanced' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
             <Card title="PCB & Environmental Compliance (IEC 61619)">
               <div className="flex gap-6 items-center">
                  <div className="shrink-0 bg-red-100 p-3 rounded-full text-red-600"><Biohazard size={24}/></div>
                  <div className="flex-grow">
                     <h4 className="font-bold text-slate-800">PCB Content (Polychlorinated Biphenyls)</h4>
                     <p className="text-sm text-slate-600 mb-3">Mandatory environmental test. Must be Non-Detectable (ND) or {'<'} 2 mg/kg.</p>
                     <div className="flex items-end gap-2">
                        <div className="flex-grow">
                           <label htmlFor="input-OilLab-14" className="input-label">Measured PCB (mg/kg / ppm)</label>
                      <input id="input-OilLab-14" type="number" step="0.1" value={oilQ.pcb} onChange={e => setOilQ({...oilQ, pcb: Number(e.target.value)})} className="input-field" />
                        </div>
                        <Button onClick={runOilQ} variant="danger" className="shrink-0">Check Compliance</Button>
                     </div>
                  </div>
               </div>
             </Card>
          </div>

          <Card title="Metals Analysis (ASTM D5185)">
             <div className="flex items-start gap-3 mb-4">
               <FlaskConical className="text-purple-600 shrink-0 mt-1" size={20} />
               <div className="text-sm text-slate-600">
                 <p><strong>Technique: ICP-OES</strong> (Inductively Coupled Plasma).</p> 
                 <p className="text-xs mt-1">Detects dissolved metals indicating internal wear or arcing.</p>
               </div>
             </div>
             <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2 bg-slate-50 rounded border border-slate-100">
                  <span className="font-bold text-slate-700 block">Copper (Cu)</span>
                  <span className="text-slate-500">Winding corrosion, contacts</span>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-100">
                  <span className="font-bold text-slate-700 block">Iron (Fe)</span>
                  <span className="text-slate-500">Core rust, tank corrosion</span>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-100">
                  <span className="font-bold text-slate-700 block">Aluminum (Al)</span>
                  <span className="text-slate-500">Heat exchanger, pump wear</span>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-100">
                  <span className="font-bold text-slate-700 block">Lead (Pb) / Tin (Sn)</span>
                  <span className="text-slate-500">Solder joints degradation</span>
                </div>
             </div>
          </Card>

          <Card title="Particle Count (ISO 4406)">
             <div className="flex items-start gap-3 mb-4">
               <Microscope className="text-slate-600 shrink-0 mt-1" size={20} />
               <div className="text-sm text-slate-600">
                 <p><strong>Application:</strong> Critical for transformers with ODAF cooling or OLTCs.</p> 
                 <p className="text-xs mt-1">Measuring suspended solid particles (cellulose fibers, carbon, metals).</p>
               </div>
             </div>
             <div className="bg-slate-50 p-3 rounded text-xs border border-slate-200">
                <strong>Standard Code:</strong> ISO 4406 (e.g., 18/16/13)
                <ul className="list-disc list-inside mt-2 space-y-1 text-slate-500">
                   <li>Size {'>'} 4µm (scale number)</li>
                   <li>Size {'>'} 6µm (scale number)</li>
                   <li>Size {'>'} 14µm (scale number)</li>
                </ul>
             </div>
          </Card>

          <div className="md:col-span-2">
            <Card title="Oxidation Stability (IEC 61125)">
               <div className="flex items-start gap-4">
                  <div className="bg-amber-50 p-3 rounded-full text-amber-600"><Flame size={20}/></div>
                  <div>
                     <h4 className="font-bold text-slate-800 text-sm">Purpose & Method</h4>
                     <p className="text-xs text-slate-600 leading-relaxed mb-2">
                        Accelerated aging test to determine the oil's resistance to oxidation and sludge formation.
                        Critical for <strong>Inhibited Oils</strong> (checking remaining inhibitor content like DBPC/T501).
                     </p>
                     <div className="text-xs bg-slate-100 p-2 rounded inline-block text-slate-700 font-mono">
                        Target: Induction time {'>'} 500 hours (for high grade oil).
                     </div>
                  </div>
               </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'OLTC Oil Analysis' && (
         <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg flex items-start gap-4">
               <Settings className="text-blue-600 shrink-0 mt-1" size={24} />
               <div>
                  <h3 className="font-bold text-blue-900 text-lg">On-Load Tap Changer (OLTC) Analysis</h3>
                  <p className="text-sm text-blue-800 leading-relaxed mt-1">
                     OLTC oil is separated from the main tank because arcing is <strong>normal</strong> during operation.
                     Therefore, DGA interpretation is different (Acetylene is expected). Key tests focus on wear and dielectric integrity.
                  </p>
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
               <Card title="Critical OLTC Tests">
                  <ul className="space-y-4">
                     <li className="flex justify-between items-center border-b border-slate-100 pb-2">
                        <span className="font-bold text-slate-700 text-sm">Dielectric Strength (BDV)</span>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Limit: {'>'} 30 kV</span>
                     </li>
                     <li className="flex justify-between items-center border-b border-slate-100 pb-2">
                        <span className="font-bold text-slate-700 text-sm">Moisture Content</span>
                        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">Limit: {'<'} 40 ppm</span>
                     </li>
                     <li className="flex justify-between items-center border-b border-slate-100 pb-2">
                        <span className="font-bold text-slate-700 text-sm">Particle Count (Metals)</span>
                        <span className="text-xs text-slate-500">Detects contact wear</span>
                     </li>
                  </ul>
               </Card>
               <Card title="Degradation Indicators">
                   <div className="space-y-4">
                      <div>
                         <h5 className="font-bold text-slate-800 text-sm mb-1">Sludge Formation</h5>
                         <p className="text-xs text-slate-600">Heavy arcing creates carbon particles. Sludge can block the diverter switch mechanism.</p>
                      </div>
                      <div>
                         <h5 className="font-bold text-slate-800 text-sm mb-1">Combustible Gases</h5>
                         <p className="text-xs text-slate-600">
                           High C2H2 (Acetylene) is normal. However, a rapid increase in <strong>Ethylene (C2H4)</strong> indicates overheating of transition resistors.
                         </p>
                      </div>
                   </div>
               </Card>
            </div>
         </div>
      )}

      {activeTab === 'Management Dashboard & Trends' && (
         <div className="space-y-6 animate-in fade-in">
            {/* Executive Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               <div className={`p-4 rounded-lg border ${oilQ.bdv > 50 ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1">Dielectric Status</div>
                  <div className="text-2xl font-bold">{oilQ.bdv} kV</div>
                  <div className="text-xs opacity-75">{oilQ.bdv > 50 ? 'Healthy' : 'Critical'}</div>
               </div>
               <div className={`p-4 rounded-lg border ${oilQ.moisture < 20 ? 'bg-green-50 border-green-200 text-green-800' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1">Moisture Status</div>
                  <div className="text-2xl font-bold">{oilQ.moisture} ppm</div>
                  <div className="text-xs opacity-75">{oilQ.moisture < 20 ? 'Dry' : 'Wet'}</div>
               </div>
               <div className={`p-4 rounded-lg border ${dga.c2h2 < 2 ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1">Arcing Status</div>
                  <div className="text-2xl font-bold">{dga.c2h2} ppm</div>
                  <div className="text-xs opacity-75">{dga.c2h2 < 2 ? 'None' : 'Active Arcing'}</div>
               </div>
               <div className={`p-4 rounded-lg border ${oilQ.ift > 25 ? 'bg-blue-50 border-blue-200 text-blue-800' : 'bg-slate-100 border-slate-300 text-slate-600'}`}>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1">Aging Status</div>
                  <div className="text-2xl font-bold">{oilQ.ift} mN/m</div>
                  <div className="text-xs opacity-75">{oilQ.ift > 25 ? 'Good' : 'Sludging'}</div>
               </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
               {/* Trend Charts */}
               {renderTrendCharts()}
               {renderDuvalTriangle()}
               {renderRadarChart()}
               {renderCrossPlot()}
               {renderBeforeAfter()}
            </div>
         </div>
      )}

      <style>{`
        .input-label { display: block; font-size: 0.75rem; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 0.25rem; }
        .input-field { width: 100%; border: 1px solid #cbd5e1; border-radius: 0.375rem; padding: 0.5rem; font-size: 0.875rem; }
        .input-field:focus { outline: none; border-color: #3b82f6; ring: 2px; ring-color: #bfdbfe; }
      `}</style>
      <SocialShare />
    </div>
  );
};

