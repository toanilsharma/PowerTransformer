import React, { useMemo, useState } from 'react';
import { Card, Button, GovernanceBadge, SectionHeader, Tabs, ValidationSummary } from '../components/SharedUI';
import { InputField } from '../components/forms/InputField';
import { CalculationReport } from '../components/reports/CalculationReport';
import {
  calculateEfficiencyDetailed,
  calculateShortCircuitDetailed,
  calculateThermalAgingDetailed,
  calculateTransformerRating,
} from '../domain/calculations/design';
import { EfficiencyInput, ShortCircuitInput, ThermalInput, TransformerRatingInput } from '../types';

export const DesignLab = () => {
  const [activeTab, setActiveTab] = useState('Ratings');

  const [ratingInput, setRatingInput] = useState<TransformerRatingInput>({
    kva: 2500,
    voltageHV: 33000,
    voltageLV: 400,
  });
  const [efficiencyInput, setEfficiencyInput] = useState<EfficiencyInput>({
    kva: 2500,
    loadFactor: 0.8,
    pf: 0.9,
    noLoadLoss: 2.5,
    loadLoss: 22,
  });
  const [thermalInput, setThermalInput] = useState<ThermalInput>({
    ambientTemp: 30,
    topOilTemp: 55,
    hotSpotRise: 25,
  });
  const [shortCircuitInput, setShortCircuitInput] = useState<ShortCircuitInput>({
    kva: 2500,
    voltageHV: 33000,
    impedance: 6.25,
  });

  const [runId, setRunId] = useState(0);

  const ratingResult = useMemo(() => calculateTransformerRating(ratingInput), [ratingInput, runId]);
  const efficiencyResult = useMemo(() => calculateEfficiencyDetailed(efficiencyInput), [efficiencyInput, runId]);
  const thermalResult = useMemo(() => calculateThermalAgingDetailed(thermalInput), [thermalInput, runId]);
  const shortCircuitResult = useMemo(
    () => calculateShortCircuitDetailed(shortCircuitInput),
    [shortCircuitInput, runId]
  );

  const rerun = () => setRunId((value) => value + 1);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Design Workflow"
        subtitle="Clause-traceable design calculations with validation guardrails and explainable outputs."
        breadcrumbs={['Design']}
        badge={<GovernanceBadge status="verified" />}
      />

      <Tabs
        tabs={['Ratings', 'Efficiency', 'Thermal Aging', 'Short Circuit']}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'Ratings' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Nameplate rating calculator">
            <div className="grid gap-4">
              <InputField
                id="rating-kva"
                label="Rated power"
                value={ratingInput.kva}
                unit="kVA"
                min={1}
                onChange={(value) => setRatingInput((prev) => ({ ...prev, kva: value }))}
              />
              <InputField
                id="rating-hv"
                label="HV voltage"
                value={ratingInput.voltageHV}
                unit="V"
                min={100}
                onChange={(value) => setRatingInput((prev) => ({ ...prev, voltageHV: value }))}
              />
              <InputField
                id="rating-lv"
                label="LV voltage"
                value={ratingInput.voltageLV}
                unit="V"
                min={50}
                onChange={(value) => setRatingInput((prev) => ({ ...prev, voltageLV: value }))}
              />
              <Button onClick={rerun}>Run calculation</Button>
            </div>

            <ValidationSummary issues={ratingResult.issues} />

            {ratingResult.ok && ratingResult.data && (
              <div className="mt-5 space-y-2 rounded border border-slate-200 bg-slate-50 p-4 text-sm">
                <p className="flex justify-between">
                  <span>HV current</span>
                  <strong>{ratingResult.data.currentHV.toFixed(2)} A</strong>
                </p>
                <p className="flex justify-between">
                  <span>LV current</span>
                  <strong>{ratingResult.data.currentLV.toFixed(2)} A</strong>
                </p>
                <p className="flex justify-between">
                  <span>Base impedance (HV)</span>
                  <strong>{ratingResult.data.impedanceOhmsHV.toFixed(4)} Ω</strong>
                </p>
              </div>
            )}
          </Card>

          <CalculationReport title="Calculation transparency" metadata={ratingResult.metadata} />
        </div>
      )}

      {activeTab === 'Efficiency' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Loss and efficiency estimator">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                id="eff-kva"
                label="Rated power"
                value={efficiencyInput.kva}
                unit="kVA"
                onChange={(value) => setEfficiencyInput((prev) => ({ ...prev, kva: value }))}
              />
              <InputField
                id="eff-load"
                label="Load factor"
                value={efficiencyInput.loadFactor}
                step={0.05}
                onChange={(value) => setEfficiencyInput((prev) => ({ ...prev, loadFactor: value }))}
              />
              <InputField
                id="eff-pf"
                label="Power factor"
                value={efficiencyInput.pf}
                step={0.01}
                onChange={(value) => setEfficiencyInput((prev) => ({ ...prev, pf: value }))}
              />
              <InputField
                id="eff-nll"
                label="No-load losses"
                value={efficiencyInput.noLoadLoss}
                unit="kW"
                onChange={(value) => setEfficiencyInput((prev) => ({ ...prev, noLoadLoss: value }))}
              />
              <InputField
                id="eff-ll"
                label="Load losses"
                value={efficiencyInput.loadLoss}
                unit="kW"
                onChange={(value) => setEfficiencyInput((prev) => ({ ...prev, loadLoss: value }))}
              />
            </div>
            <div className="mt-4">
              <Button onClick={rerun}>Run calculation</Button>
            </div>
            <ValidationSummary issues={efficiencyResult.issues} />
            {efficiencyResult.ok && efficiencyResult.data && (
              <div className="mt-5 rounded border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <p className="text-xs uppercase tracking-wide">Calculated efficiency</p>
                <p className="text-3xl font-bold">{efficiencyResult.data.efficiency.toFixed(3)}%</p>
                <p>Pout: {efficiencyResult.data.pOut.toFixed(2)} kW</p>
                <p>Total losses: {efficiencyResult.data.totalLosses.toFixed(2)} kW</p>
              </div>
            )}
          </Card>
          <CalculationReport title="Assumptions and references" metadata={efficiencyResult.metadata} />
        </div>
      )}

      {activeTab === 'Thermal Aging' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Hot-spot aging factor">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                id="th-amb"
                label="Ambient temperature"
                value={thermalInput.ambientTemp}
                unit="°C"
                onChange={(value) => setThermalInput((prev) => ({ ...prev, ambientTemp: value }))}
              />
              <InputField
                id="th-top"
                label="Top-oil rise"
                value={thermalInput.topOilTemp}
                unit="K"
                onChange={(value) => setThermalInput((prev) => ({ ...prev, topOilTemp: value }))}
              />
              <InputField
                id="th-hot"
                label="Hot-spot gradient"
                value={thermalInput.hotSpotRise}
                unit="K"
                onChange={(value) => setThermalInput((prev) => ({ ...prev, hotSpotRise: value }))}
              />
            </div>
            <div className="mt-4">
              <Button onClick={rerun}>Run calculation</Button>
            </div>
            <ValidationSummary issues={thermalResult.issues} />
            {thermalResult.ok && thermalResult.data && (
              <div className="mt-5 space-y-1 rounded border border-slate-200 bg-slate-50 p-4 text-sm">
                <p>Hot-spot temperature: {thermalResult.data.hotSpotTemp.toFixed(1)} °C</p>
                <p>Aging acceleration factor: {thermalResult.data.agingFactor.toFixed(3)}</p>
                <p className="font-semibold">Category: {thermalResult.data.lifeLossCategory}</p>
              </div>
            )}
          </Card>
          <CalculationReport title="Thermal model context" metadata={thermalResult.metadata} />
        </div>
      )}

      {activeTab === 'Short Circuit' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Fault current stress screening">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                id="sc-kva"
                label="Rated power"
                value={shortCircuitInput.kva}
                unit="kVA"
                onChange={(value) => setShortCircuitInput((prev) => ({ ...prev, kva: value }))}
              />
              <InputField
                id="sc-voltage"
                label="HV voltage"
                value={shortCircuitInput.voltageHV}
                unit="V"
                onChange={(value) => setShortCircuitInput((prev) => ({ ...prev, voltageHV: value }))}
              />
              <InputField
                id="sc-z"
                label="Impedance"
                value={shortCircuitInput.impedance}
                unit="%Z"
                step={0.1}
                onChange={(value) => setShortCircuitInput((prev) => ({ ...prev, impedance: value }))}
              />
            </div>
            <div className="mt-4">
              <Button onClick={rerun}>Run calculation</Button>
            </div>
            <ValidationSummary issues={shortCircuitResult.issues} />
            {shortCircuitResult.ok && shortCircuitResult.data && (
              <div className="mt-5 space-y-1 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-900">
                <p>Rated current: {shortCircuitResult.data.iRated.toFixed(2)} A</p>
                <p>Symmetrical short-circuit current: {(shortCircuitResult.data.iSc / 1000).toFixed(2)} kA</p>
                <p>Peak current: {(shortCircuitResult.data.iPeak / 1000).toFixed(2)} kA</p>
                <p className="font-semibold">Force multiplier: {shortCircuitResult.data.forceMultiplier.toFixed(2)}x</p>
              </div>
            )}
          </Card>
          <CalculationReport title="Short-circuit model context" metadata={shortCircuitResult.metadata} />
        </div>
      )}
    </div>
  );
};
