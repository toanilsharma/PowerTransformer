import React, { useMemo, useState } from 'react';
import { Radar, RadarChart, PolarAngleAxis, PolarGrid, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Card, Button, GovernanceBadge, SectionHeader, Tabs, ValidationSummary } from '../components/SharedUI';
import { InputField } from '../components/forms/InputField';
import { CalculationReport } from '../components/reports/CalculationReport';
import { TrendChart } from '../components/charts/TrendChart';
import { analyzeDgaDetailed } from '../domain/calculations/dga';
import {
  assessOilQualityDetailed,
  calculateDpFromFuran,
  calculateMoistureEquilibriumDetailed,
} from '../domain/calculations/oil';
import { generateDeterministicHistory } from '../domain/calculations/trends';
import { normalizeOilData } from '../domain/calculations/visualization';
import { DGAInput, FuranInput, MoistureEquilibriumInput, OilQualityInput } from '../types';

export const OilLab = () => {
  const [activeTab, setActiveTab] = useState('DGA');

  const [dgaInput, setDgaInput] = useState<DGAInput>({
    h2: 30,
    ch4: 15,
    c2h6: 12,
    c2h4: 10,
    c2h2: 0,
    co: 220,
    co2: 2600,
  });

  const [oilInput, setOilInput] = useState<OilQualityInput>({
    bdv: 60,
    moisture: 10,
    acidity: 0.05,
    ift: 30,
    ddf: 0.01,
    resistivity: 100,
    flashPoint: 145,
    viscosity: 9,
    color: 1.5,
    pcb: 0,
  });

  const [furanInput, setFuranInput] = useState<FuranInput>({ furan: 0.1 });
  const [moistureInput, setMoistureInput] = useState<MoistureEquilibriumInput>({ moistureInOil: 10, temperature: 45 });
  const [runId, setRunId] = useState(0);

  const dgaResult = useMemo(() => analyzeDgaDetailed(dgaInput), [dgaInput, runId]);
  const oilResult = useMemo(() => assessOilQualityDetailed(oilInput), [oilInput, runId]);
  const furanResult = useMemo(() => calculateDpFromFuran(furanInput), [furanInput]);
  const moistureResult = useMemo(() => calculateMoistureEquilibriumDetailed(moistureInput), [moistureInput]);

  const radarData = useMemo(() => normalizeOilData(oilInput), [oilInput]);
  const moistureTrend = useMemo(() => generateDeterministicHistory(oilInput.moisture, 'degrading'), [oilInput.moisture]);
  const bdvTrend = useMemo(() => generateDeterministicHistory(oilInput.bdv, 'stable'), [oilInput.bdv]);

  const run = () => setRunId((value) => value + 1);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Diagnostics Workflow"
        subtitle="Laboratory-aligned dissolved gas and oil diagnostics with standards traceability."
        breadcrumbs={['Diagnostics']}
        badge={<GovernanceBadge status="review-pending" />}
      />

      <Tabs tabs={['DGA', 'Oil Quality', 'Paper Insulation']} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'DGA' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Dissolved gas input (ppm)">
            <div className="grid gap-4 md:grid-cols-2">
              {(['h2', 'ch4', 'c2h6', 'c2h4', 'c2h2', 'co', 'co2'] as (keyof DGAInput)[]).map((key) => (
                <InputField
                  key={key}
                  id={`dga-${key}`}
                  label={key.toUpperCase()}
                  value={dgaInput[key]}
                  unit="ppm"
                  min={0}
                  onChange={(value) => setDgaInput((prev) => ({ ...prev, [key]: value }))}
                />
              ))}
            </div>
            <div className="mt-4">
              <Button onClick={run}>Run DGA interpretation</Button>
            </div>

            <ValidationSummary issues={dgaResult.issues} />

            {dgaResult.ok && dgaResult.data && (
              <div className="mt-5 space-y-3 rounded border border-slate-200 bg-slate-50 p-4 text-sm">
                <p>
                  <strong>Rogers:</strong> {dgaResult.data.rogersDiagnosis}
                </p>
                <p>
                  <strong>Duval:</strong> {dgaResult.data.duvalDiagnosis}
                </p>
                <p>
                  <strong>TCG:</strong> {dgaResult.data.totalCombustibleGas.toFixed(1)} ppm
                </p>
                <p>
                  <strong>Status:</strong> {dgaResult.data.status}
                </p>
                <p className="text-slate-600">{dgaResult.data.recommendation}</p>
              </div>
            )}
          </Card>

          <CalculationReport title="DGA provenance and assumptions" metadata={dgaResult.metadata} />
        </div>
      )}

      {activeTab === 'Oil Quality' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="Physicochemical and electrical inputs">
              <div className="grid gap-4 md:grid-cols-2">
                <InputField id="oil-bdv" label="BDV" value={oilInput.bdv} unit="kV" onChange={(value) => setOilInput((prev) => ({ ...prev, bdv: value }))} />
                <InputField id="oil-moisture" label="Moisture" value={oilInput.moisture} unit="ppm" onChange={(value) => setOilInput((prev) => ({ ...prev, moisture: value }))} />
                <InputField id="oil-acidity" label="Acidity" value={oilInput.acidity} unit="mgKOH/g" step={0.01} onChange={(value) => setOilInput((prev) => ({ ...prev, acidity: value }))} />
                <InputField id="oil-ift" label="IFT" value={oilInput.ift} unit="mN/m" onChange={(value) => setOilInput((prev) => ({ ...prev, ift: value }))} />
                <InputField id="oil-ddf" label="Tan Delta" value={oilInput.ddf} step={0.001} onChange={(value) => setOilInput((prev) => ({ ...prev, ddf: value }))} />
                <InputField id="oil-res" label="Resistivity" value={oilInput.resistivity} unit="GΩ·m" onChange={(value) => setOilInput((prev) => ({ ...prev, resistivity: value }))} />
                <InputField id="oil-flash" label="Flash point" value={oilInput.flashPoint} unit="°C" onChange={(value) => setOilInput((prev) => ({ ...prev, flashPoint: value }))} />
                <InputField id="oil-pcb" label="PCB" value={oilInput.pcb} unit="mg/kg" onChange={(value) => setOilInput((prev) => ({ ...prev, pcb: value }))} />
              </div>
              <div className="mt-4">
                <Button onClick={run}>Run oil quality assessment</Button>
              </div>
              <ValidationSummary issues={oilResult.issues} />
              {oilResult.ok && oilResult.data && (
                <div className="mt-5 rounded border border-slate-200 bg-slate-50 p-4 text-sm">
                  <p className="text-xs uppercase tracking-wide text-slate-500">Composite score</p>
                  <p className="text-2xl font-bold text-slate-900">{oilResult.data.score}</p>
                  <p className="font-semibold text-slate-800">{oilResult.data.condition}</p>
                  <p className="text-slate-600">{oilResult.data.action}</p>
                </div>
              )}
            </Card>

            <CalculationReport title="Oil quality provenance" metadata={oilResult.metadata} />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card title="Oil health radar">
              <div className="h-52 w-full">
                <ResponsiveContainer>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                    <Radar dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card title="Moisture trend (deterministic)">
              <TrendChart data={moistureTrend} yLabel="ppm" color="#f59e0b" />
            </Card>
            <Card title="BDV trend (deterministic)">
              <TrendChart data={bdvTrend} yLabel="kV" color="#10b981" />
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'Paper Insulation' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Furan-based DP estimate">
            <InputField
              id="furan"
              label="2-FAL concentration"
              value={furanInput.furan}
              unit="ppm"
              step={0.01}
              onChange={(value) => setFuranInput({ furan: value })}
            />
            <div className="mt-4 rounded border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Estimated DP</p>
              <p className="text-3xl font-bold text-slate-900">{furanResult.dp}</p>
              <p className="text-sm text-slate-600">{furanResult.condition}</p>
            </div>
          </Card>

          <Card title="Moisture equilibrium (oil ↔ paper)">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                id="moist-oil"
                label="Oil moisture"
                value={moistureInput.moistureInOil}
                unit="ppm"
                onChange={(value) => setMoistureInput((prev) => ({ ...prev, moistureInOil: value }))}
              />
              <InputField
                id="moist-temp"
                label="Sampling temperature"
                value={moistureInput.temperature}
                unit="°C"
                onChange={(value) => setMoistureInput((prev) => ({ ...prev, temperature: value }))}
              />
            </div>
            <div className="mt-4 rounded border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Estimated paper moisture</p>
              <p className="text-3xl font-bold text-slate-900">{moistureResult.moistureInPaper.toFixed(2)}%</p>
              <p className="text-sm text-slate-600">{moistureResult.status}</p>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
