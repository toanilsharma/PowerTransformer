import React, { useState, useCallback, useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { 
  SectionHeader, Card, Button, Alert, SocialShare, Tabs, StructuredData 
} from '../components/SharedUI';
import { 
  calculateTransformerParams, calculateEfficiency, calculateAgingFactor, calculateShortCircuit
} from '../services/engineeringLogic';
import { EfficiencyInput, ThermalInput, ShortCircuitInput } from '../types';
import { Zap, Info } from 'lucide-react';

export const DesignLab = () => {
  const [activeTab, setActiveTab] = useState('Ratings');
  
  const [ratingInputs, setRatingInputs] = useState({ kva: 2500, hv: 33000, lv: 400 });
  const [ratingResult, setRatingResult] = useState<any>(null);

  const [effInputs, setEffInputs] = useState<EfficiencyInput>({ kva: 2500, loadFactor: 0.8, pf: 0.9, noLoadLoss: 2.5, loadLoss: 22.0 });
  const [effResult, setEffResult] = useState<any>(null);

  const [thermalInputs, setThermalInputs] = useState<ThermalInput>({ ambientTemp: 30, topOilTemp: 55, hotSpotRise: 25 });
  const [thermalResult, setThermalResult] = useState<any>(null);

  const [scInputs, setScInputs] = useState<ShortCircuitInput>({ kva: 2500, voltageHV: 33000, impedance: 6.25 });
  const [scResult, setScResult] = useState<any>(null);

  const handleRatingCalc = useCallback(() => setRatingResult(calculateTransformerParams(ratingInputs.kva, ratingInputs.hv, ratingInputs.lv)), [ratingInputs]);
  const handleEffCalc = useCallback(() => setEffResult(calculateEfficiency(effInputs)), [effInputs]);
  const handleThermalCalc = useCallback(() => setThermalResult(calculateAgingFactor(thermalInputs)), [thermalInputs]);
  const handleScCalc = useCallback(() => setScResult(calculateShortCircuit(scInputs)), [scInputs]);

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Transformer Design Calculator",
    "applicationCategory": "EngineeringApplication",
    "operatingSystem": "Web",
    "featureList": "Rating Calculation, Efficiency Estimation, Thermal Modeling"
  }), []);

  const lineChartData = useMemo(() => [{t:80, f:0.125}, {t:90, f:0.25}, {t:98, f:0.5}, {t:110, f:1.0}, {t:120, f:2.0}, {t:130, f:4.0}], []);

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
                <label htmlFor="rating-kva" className="block text-xs font-bold text-slate-500 uppercase mb-1">Rating (kVA)</label>
                <input id="rating-kva" type="number" value={ratingInputs.kva} onChange={e => setRatingInputs({...ratingInputs, kva: Number(e.target.value)})} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rating-hv" className="block text-xs font-bold text-slate-500 uppercase mb-1">HV Voltage (V)</label>
                  <input id="rating-hv" type="number" value={ratingInputs.hv} onChange={e => setRatingInputs({...ratingInputs, hv: Number(e.target.value)})} className="input-field" />
                </div>
                <div>
                  <label htmlFor="rating-lv" className="block text-xs font-bold text-slate-500 uppercase mb-1">LV Voltage (V)</label>
                  <input id="rating-lv" type="number" value={ratingInputs.lv} onChange={e => setRatingInputs({...ratingInputs, lv: Number(e.target.value)})} className="input-field" />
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
                     <label htmlFor="eff-kva" className="input-label">Rated kVA</label>
                     <input id="eff-kva" type="number" value={effInputs.kva} onChange={e => setEffInputs({...effInputs, kva: Number(e.target.value)})} className="input-field" />
                  </div>
                  <div>
                     <label htmlFor="eff-lf" className="input-label">Load Factor (0-1.0)</label>
                     <input id="eff-lf" type="number" step="0.1" max="1.0" value={effInputs.loadFactor} onChange={e => setEffInputs({...effInputs, loadFactor: Number(e.target.value)})} className="input-field" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                   <div>
                      <label htmlFor="eff-pf" className="input-label">P.F.</label>
                      <input id="eff-pf" type="number" step="0.05" value={effInputs.pf} onChange={e => setEffInputs({...effInputs, pf: Number(e.target.value)})} className="input-field" />
                   </div>
                   <div>
                      <label htmlFor="eff-nll" className="input-label">No-Load (kW)</label>
                      <input id="eff-nll" type="number" value={effInputs.noLoadLoss} onChange={e => setEffInputs({...effInputs, noLoadLoss: Number(e.target.value)})} className="input-field" />
                   </div>
                   <div>
                      <label htmlFor="eff-ll" className="input-label">Load Loss (kW)</label>
                      <input id="eff-ll" type="number" value={effInputs.loadLoss} onChange={e => setEffInputs({...effInputs, loadLoss: Number(e.target.value)})} className="input-field" />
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
                   <label htmlFor="therm-amb" className="input-label">Ambient Temperature (°C)</label>
                   <input id="therm-amb" type="number" value={thermalInputs.ambientTemp} onChange={e => setThermalInputs({...thermalInputs, ambientTemp: Number(e.target.value)})} className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label htmlFor="therm-top" className="input-label">Top Oil Rise (K)</label>
                     <input id="therm-top" type="number" value={thermalInputs.topOilTemp} onChange={e => setThermalInputs({...thermalInputs, topOilTemp: Number(e.target.value)})} className="input-field" />
                  </div>
                  <div>
                     <label htmlFor="therm-hs" className="input-label">Hot Spot Gradient (K)</label>
                     <input id="therm-hs" type="number" value={thermalInputs.hotSpotRise} onChange={e => setThermalInputs({...thermalInputs, hotSpotRise: Number(e.target.value)})} className="input-field" />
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
                 <LineChart data={lineChartData}>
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
                    <label htmlFor="sc-kva" className="input-label">Rated kVA</label>
                    <input id="sc-kva" type="number" value={scInputs.kva} onChange={e => setScInputs({...scInputs, kva: Number(e.target.value)})} className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="sc-hv" className="input-label">HV Voltage (V)</label>
                    <input id="sc-hv" type="number" value={scInputs.voltageHV} onChange={e => setScInputs({...scInputs, voltageHV: Number(e.target.value)})} className="input-field" />
                  </div>
               </div>
               <div>
                 <label htmlFor="sc-z" className="input-label">Impedance (%Z)</label>
                 <input id="sc-z" type="number" step="0.1" value={scInputs.impedance} onChange={e => setScInputs({...scInputs, impedance: Number(e.target.value)})} className="input-field" />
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