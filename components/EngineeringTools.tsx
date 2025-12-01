
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ScatterChart, Scatter, ZAxis, ReferenceArea,
  Legend, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  SectionHeader, Card, Button, Alert, SocialShare, AdUnit, Tabs, StructuredData 
} from './SharedUI';
import { 
  calculateTransformerParams, analyzeDGA, reliabilityMetrics, calculateEfficiency, calculateAgingFactor, 
  assessOilQuality, calculateShortCircuit, calculateDP, calculateSystemReliability, calculateMoistureEquilibrium,
  calculateDuvalCoordinates, normalizeOilData, generateMockHistory, calculateHealthIndex, generateFailureCurve
} from '../services/engineeringLogic';
import { DGAInput, DGAResult, EfficiencyInput, ThermalInput, OilQualityInput, ShortCircuitInput, FuranInput, MoistureEquilibriumInput, HealthParameter } from '../types';
import { Calculator, Activity, FileText, Zap, Thermometer, ClipboardCheck, AlertTriangle, Settings, Info, ChevronRight, Printer, Shield, CheckCircle, Unlock, FlaskConical, Microscope, Droplet, Waves, Flame, Scale, Biohazard, HeartPulse, TrendingDown, Clock } from 'lucide-react';

// --- Design Lab Component ---
export const DesignLab = () => {
  const [activeTab, setActiveTab] = useState('Ratings');
  
  // State for Ratings
  const [ratingInputs, setRatingInputs] = useState({ kva: 2500, hv: 33000, lv: 400 });
  const [ratingResult, setRatingResult] = useState<any>(null);

  // State for Efficiency
  const [effInputs, setEffInputs] = useState<EfficiencyInput>({ kva: 2500, loadFactor: 0.8, pf: 0.9, noLoadLoss: 2.5, loadLoss: 22.0 });
  const [effResult, setEffResult] = useState<any>(null);

  // State for Thermal
  const [thermalInputs, setThermalInputs] = useState<ThermalInput>({ ambientTemp: 30, topOilTemp: 55, hotSpotRise: 25 });
  const [thermalResult, setThermalResult] = useState<any>(null);

  // State for Short Circuit
  const [scInputs, setScInputs] = useState<ShortCircuitInput>({ kva: 2500, voltageHV: 33000, impedance: 6.25 });
  const [scResult, setScResult] = useState<any>(null);

  const handleRatingCalc = () => setRatingResult(calculateTransformerParams(ratingInputs.kva, ratingInputs.hv, ratingInputs.lv));
  const handleEffCalc = () => setEffResult(calculateEfficiency(effInputs));
  const handleThermalCalc = () => setThermalResult(calculateAgingFactor(thermalInputs));
  const handleScCalc = () => setScResult(calculateShortCircuit(scInputs));

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Transformer Design Calculator",
    "applicationCategory": "EngineeringApplication",
    "operatingSystem": "Web",
    "featureList": "Rating Calculation, Efficiency Estimation, Thermal Modeling"
  };

  return (
    <div className="space-y-6">
      <StructuredData data={schema} />
      <SectionHeader 
        title="Transformer Design Engineering Lab" 
        subtitle="Advanced calculators for rating, efficiency, and thermal lifecycle per IEC 60076."
        breadcrumbs={['Tools', 'Design Lab']}
      />
      
      <Tabs tabs={['Ratings', 'Losses & Efficiency', 'Thermal Model', 'Short Circuit']} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'Ratings' && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card title="Rating Parameters (IEC 60076-1)">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Rating (kVA)</label>
                <input type="number" value={ratingInputs.kva} onChange={e => setRatingInputs({...ratingInputs, kva: Number(e.target.value)})} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">HV Voltage (V)</label>
                  <input type="number" value={ratingInputs.hv} onChange={e => setRatingInputs({...ratingInputs, hv: Number(e.target.value)})} className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">LV Voltage (V)</label>
                  <input type="number" value={ratingInputs.lv} onChange={e => setRatingInputs({...ratingInputs, lv: Number(e.target.value)})} className="input-field" />
                </div>
              </div>
              <Button onClick={handleRatingCalc} className="w-full">Calculate Nominal Values</Button>
            </div>
            {ratingResult && (
              <div className="mt-6 bg-slate-50 p-4 rounded border border-slate-200 text-sm space-y-2">
                <div className="flex justify-between"><span>HV Current:</span> <span className="font-mono font-bold">{ratingResult.currentHV} A</span></div>
                <div className="flex justify-between"><span>LV Current:</span> <span className="font-mono font-bold">{ratingResult.currentLV} A</span></div>
                <div className="flex justify-between"><span>HV Base Impedance:</span> <span className="font-mono font-bold">{ratingResult.impedanceOhmsHV} Ω</span></div>
              </div>
            )}
          </Card>
          <Card title="Vector Group Reference">
             <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMTAwIiBmaWxsPSJub25lIiBzdHJva2U9IiM2NDc0OGIiPjx0ZXh0IHg9IjEwIiB5PSI1MCIgZm9udC1zaXplPSIxMiI+RHluMTEgLyBZTmQxIFZpc3VhbHM8L3RleHQ+PC9zdmc+" alt="Vector Group Placeholder" className="w-full h-48 bg-slate-100 rounded flex items-center justify-center opacity-50" />
             <p className="text-xs text-slate-500 mt-2 text-center">IEC 60076-1 Annex C: Clock hour notation examples.</p>
          </Card>
        </div>
      )}

      {activeTab === 'Losses & Efficiency' && (
        <div className="grid md:grid-cols-2 gap-6">
           <Card title="Efficiency Estimator">
             <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="input-label">Rated kVA</label>
                     <input type="number" value={effInputs.kva} onChange={e => setEffInputs({...effInputs, kva: Number(e.target.value)})} className="input-field" />
                  </div>
                  <div>
                     <label className="input-label">Load Factor (0-1.0)</label>
                     <input type="number" step="0.1" max="1.0" value={effInputs.loadFactor} onChange={e => setEffInputs({...effInputs, loadFactor: Number(e.target.value)})} className="input-field" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                   <div>
                      <label className="input-label">P.F.</label>
                      <input type="number" step="0.05" value={effInputs.pf} onChange={e => setEffInputs({...effInputs, pf: Number(e.target.value)})} className="input-field" />
                   </div>
                   <div>
                      <label className="input-label">No-Load (kW)</label>
                      <input type="number" value={effInputs.noLoadLoss} onChange={e => setEffInputs({...effInputs, noLoadLoss: Number(e.target.value)})} className="input-field" />
                   </div>
                   <div>
                      <label className="input-label">Load Loss (kW)</label>
                      <input type="number" value={effInputs.loadLoss} onChange={e => setEffInputs({...effInputs, loadLoss: Number(e.target.value)})} className="input-field" />
                   </div>
                </div>
                <Button onClick={handleEffCalc} className="w-full">Calculate Efficiency</Button>
             </div>
             {effResult && (
               <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded">
                  <div className="text-center">
                    <div className="text-sm text-emerald-800 uppercase tracking-wide">Calculated Efficiency</div>
                    <div className="text-4xl font-bold text-emerald-600">{effResult.efficiency}%</div>
                    <div className="text-xs text-emerald-700 mt-1">Total Losses: {effResult.totalLosses} kW</div>
                  </div>
               </div>
             )}
           </Card>
           <div className="space-y-6">
             
             <div className="bg-blue-50 p-4 rounded text-sm text-blue-800 border border-blue-100">
               <div className="flex items-center gap-2 font-bold mb-2"><Info size={16}/> Note on Ecodesign (EU 548/2014)</div>
               <p className="mb-2">Modern transformers (Tier 2) require significantly reduced no-load losses.</p>
               <ul className="list-disc list-inside text-xs space-y-1">
                  <li><strong>Peak Efficiency:</strong> Occurs when No-Load Loss ≈ Load Loss.</li>
                  <li><strong>Low Load Factor:</strong> For average loading (30-40%), minimizing No-Load (Core) loss is crucial.</li>
               </ul>
             </div>
           </div>
        </div>
      )}

      {activeTab === 'Thermal Model' && (
         <div className="grid md:grid-cols-2 gap-6">
           <Card title="Insulation Life (IEEE C57.91)">
              <div className="space-y-4">
                <div>
                   <label className="input-label">Ambient Temperature (°C)</label>
                   <input type="number" value={thermalInputs.ambientTemp} onChange={e => setThermalInputs({...thermalInputs, ambientTemp: Number(e.target.value)})} className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="input-label">Top Oil Rise (K)</label>
                     <input type="number" value={thermalInputs.topOilTemp} onChange={e => setThermalInputs({...thermalInputs, topOilTemp: Number(e.target.value)})} className="input-field" />
                  </div>
                  <div>
                     <label className="input-label">Hot Spot Gradient (K)</label>
                     <input type="number" value={thermalInputs.hotSpotRise} onChange={e => setThermalInputs({...thermalInputs, hotSpotRise: Number(e.target.value)})} className="input-field" />
                  </div>
                </div>
                <Button onClick={handleThermalCalc} className="w-full">Calculate Aging Factor</Button>
              </div>
              {thermalResult && (
                 <div className="mt-6 space-y-3">
                    <Alert 
                      type={thermalResult.agingFactor > 1 ? 'warning' : 'success'} 
                      title={`Aging Factor: ${thermalResult.agingFactor}`}
                      message={`Hot Spot Temp: ${thermalResult.hotSpotTemp}°C. Category: ${thermalResult.lifeLossCategory}`}
                    />
                 </div>
              )}
           </Card>
           <div className="space-y-6">
             <Card title="Aging Zones Interpretation">
                <table className="min-w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold">
                    <tr><th className="p-2">Factor (FAA)</th><th className="p-2">Interpretation</th><th className="p-2">Standard Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr><td className="p-2 font-bold text-green-600">&lt; 1.0</td><td>Life Extension</td><td>Normal Loading</td></tr>
                    <tr><td className="p-2 font-bold text-blue-600">1.0</td><td>Normal Aging</td><td>Rated Load (110°C Hottest Spot)</td></tr>
                    <tr><td className="p-2 font-bold text-amber-600">2.0 - 4.0</td><td>Accelerated Aging</td><td>Acceptable for short peak cyclic loading.</td></tr>
                    <tr><td className="p-2 font-bold text-red-600">&gt; 10.0</td><td>Critical Aging</td><td>Reduce load immediately. Risk of bubble formation.</td></tr>
                  </tbody>
                </table>
             </Card>
             <div className="h-32 w-full bg-white p-2 rounded border border-slate-200">
               <ResponsiveContainer>
                 <LineChart data={[{t:80, f:0.125}, {t:90, f:0.25}, {t:98, f:0.5}, {t:110, f:1.0}, {t:120, f:2.0}, {t:130, f:4.0}]}>
                   <CartesianGrid strokeDasharray="3 3" />
                   <XAxis dataKey="t" label={{ value: 'Temp (°C)', position: 'bottom', offset: -5, fontSize: 10 }} tick={{fontSize: 10}} />
                   <YAxis label={{ value: 'Aging Factor', angle: -90, position: 'insideLeft', fontSize: 10 }} tick={{fontSize: 10}} />
                   <Tooltip />
                   <Line type="monotone" dataKey="f" stroke="#ef4444" />
                 </LineChart>
               </ResponsiveContainer>
             </div>
           </div>
         </div>
      )}

      {activeTab === 'Short Circuit' && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card title="Mechanical Stress Estimator">
            <div className="space-y-4">
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Rated kVA</label>
                    <input type="number" value={scInputs.kva} onChange={e => setScInputs({...scInputs, kva: Number(e.target.value)})} className="input-field" />
                  </div>
                  <div>
                    <label className="input-label">HV Voltage (V)</label>
                    <input type="number" value={scInputs.voltageHV} onChange={e => setScInputs({...scInputs, voltageHV: Number(e.target.value)})} className="input-field" />
                  </div>
               </div>
               <div>
                 <label className="input-label">Impedance (%Z)</label>
                 <input type="number" step="0.1" value={scInputs.impedance} onChange={e => setScInputs({...scInputs, impedance: Number(e.target.value)})} className="input-field" />
               </div>
               <Button onClick={handleScCalc} className="w-full">Calculate I_sc & Forces</Button>
            </div>
            
            {scResult && (
              <div className="mt-6 space-y-4">
                 <div className="bg-red-50 p-4 rounded border border-red-100">
                    <div className="flex justify-between text-sm mb-2"><span>Rated Current:</span> <span>{scResult.iRated} A</span></div>
                    <div className="flex justify-between text-lg font-bold text-red-900 mb-1"><span>Short Circuit Current:</span> <span>{scResult.iSc} kA</span></div>
                    <div className="flex justify-between text-sm text-red-800"><span>Peak Current (dynamic):</span> <span>{scResult.iPeak} kA</span></div>
                 </div>
                 <div className="text-xs text-slate-500">
                   The electromechanical force is proportional to the square of the current.
                   <br/>
                   <strong>Force Multiplier:</strong> {scResult.forceMultiplier}x rated force.
                 </div>
              </div>
            )}
          </Card>
          <div className="space-y-6">
             <Card title="Mechanical Force Interpretation">
               <div className="text-xs space-y-3">
                  <div className="flex items-start gap-3">
                     <div className="bg-red-100 text-red-600 p-1 rounded shrink-0"><Zap size={14} /></div>
                     <div>
                        <strong className="block text-slate-800">Radial Forces (Hoop Stress)</strong>
                        <span className="text-slate-600">Outward force on outer windings (Bursting) and Inward force on inner windings (Buckling/Crushing).</span>
                     </div>
                  </div>
                  <div className="flex items-start gap-3">
                     <div className="bg-amber-100 text-amber-600 p-1 rounded shrink-0"><Zap size={14} /></div>
                     <div>
                        <strong className="block text-slate-800">Axial Forces</strong>
                        <span className="text-slate-600">Vertical compression or "Telescoping" if magnetic centers are misaligned. Can bend clamping structures.</span>
                     </div>
                  </div>
                  <div className="bg-slate-100 p-2 rounded border border-slate-200 mt-2">
                     <strong>IEC 60076-5 Limit:</strong> Transformers must withstand these forces for 2 seconds.
                  </div>
               </div>
             </Card>
             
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

// --- Oil Analysis Lab ---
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
                    <label className="input-label">{gas}</label>
                    <input 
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
                      <label className="input-label">BDV (kV)</label>
                      <input type="number" value={oilQ.bdv} onChange={e => setOilQ({...oilQ, bdv: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 60156</span>
                   </div>
                   <div>
                      <label className="input-label">Moisture (ppm)</label>
                      <input type="number" value={oilQ.moisture} onChange={e => setOilQ({...oilQ, moisture: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 60814</span>
                   </div>
                   <div>
                      <label className="input-label">Acidity (mgKOH/g)</label>
                      <input type="number" step="0.01" value={oilQ.acidity} onChange={e => setOilQ({...oilQ, acidity: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 62021-1</span>
                   </div>
                   <div>
                      <label className="input-label">IFT (mN/m)</label>
                      <input type="number" value={oilQ.ift} onChange={e => setOilQ({...oilQ, ift: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">ASTM D971</span>
                   </div>
                   <div>
                      <label className="input-label">DDF (Tan δ)</label>
                      <input type="number" step="0.001" value={oilQ.ddf} onChange={e => setOilQ({...oilQ, ddf: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 60247 (90°C)</span>
                   </div>
                   <div>
                      <label className="input-label">Resistivity (GΩ·m)</label>
                      <input type="number" value={oilQ.resistivity} onChange={e => setOilQ({...oilQ, resistivity: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">IEC 60247 (90°C)</span>
                   </div>
                   <div>
                      <label className="input-label">Flash Point (°C)</label>
                      <input type="number" value={oilQ.flashPoint} onChange={e => setOilQ({...oilQ, flashPoint: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">ISO 2592</span>
                   </div>
                   <div>
                      <label className="input-label">Viscosity (cSt)</label>
                      <input type="number" value={oilQ.viscosity} onChange={e => setOilQ({...oilQ, viscosity: Number(e.target.value)})} className="input-field" />
                      <span className="text-[10px] text-slate-400">ISO 3104</span>
                   </div>
                   <div>
                      <label className="input-label">Color (0-8)</label>
                      <input type="number" step="0.5" max="8" value={oilQ.color} onChange={e => setOilQ({...oilQ, color: Number(e.target.value)})} className="input-field" />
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
                   <label className="input-label">2-FAL Content (ppm)</label>
                   <input type="number" step="0.1" value={furan.furan} onChange={e => setFuran({furan: Number(e.target.value)})} className="input-field" />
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
                        <label className="input-label">Oil Moisture (ppm)</label>
                        <input type="number" value={moistEq.moistureInOil} onChange={e => setMoistEq({...moistEq, moistureInOil: Number(e.target.value)})} className="input-field" />
                      </div>
                      <div>
                        <label className="input-label">Oil Temp (°C)</label>
                        <input type="number" value={moistEq.temperature} onChange={e => setMoistEq({...moistEq, temperature: Number(e.target.value)})} className="input-field" />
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
                           <label className="input-label">Measured PCB (mg/kg / ppm)</label>
                           <input type="number" step="0.1" value={oilQ.pcb} onChange={e => setOilQ({...oilQ, pcb: Number(e.target.value)})} className="input-field" />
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

// --- Reliability Module ---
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
                    <label className="input-label">Total Operating Hours (Fleet)</label>
                    <input type="number" value={hours} onChange={e => setHours(Number(e.target.value))} className="input-field" />
                  </div>
                  <div>
                    <label className="input-label">Number of Failures</label>
                    <input type="number" value={fails} onChange={e => setFails(Number(e.target.value))} className="input-field" />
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
                        <label className="input-label">Asset Reliability (%)</label>
                        <input type="number" value={sysRelInputs.r} onChange={e => setSysRelInputs({...sysRelInputs, r: Number(e.target.value)})} className="input-field" />
                     </div>
                     <div>
                        <label className="input-label">Count (n)</label>
                        <input type="number" value={sysRelInputs.count} onChange={e => setSysRelInputs({...sysRelInputs, count: Number(e.target.value)})} className="input-field" />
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

// --- Troubleshooting Wizard ---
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

// --- Testing & Diagnostics Suite ---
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
                      <label className="input-label">Insulation Resistance (MΩ)</label>
                      <input type="number" value={simInput.ir} onChange={e => setSimInput({...simInput, ir: Number(e.target.value)})} className="input-field" />
                      <span className="text-xs text-slate-400">Min Limit: 1000 MΩ</span>
                   </div>
                   <div>
                      <label className="input-label">Ratio Error (%)</label>
                      <input type="number" step="0.1" value={simInput.ratio} onChange={e => setSimInput({...simInput, ratio: Number(e.target.value)})} className="input-field" />
                      <span className="text-xs text-slate-400">Max Limit: 0.5%</span>
                   </div>
                   <div>
                      <label className="input-label">Oil BDV (kV)</label>
                      <input type="number" value={simInput.bdv} onChange={e => setSimInput({...simInput, bdv: Number(e.target.value)})} className="input-field" />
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
