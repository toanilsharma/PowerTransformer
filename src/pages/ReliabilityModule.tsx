import React, { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Button, Card, GovernanceBadge, SectionHeader, Tabs } from '../components/SharedUI';
import { InputField } from '../components/forms/InputField';
import {
  calculateHealthIndexDetailed,
  calculateMtbf,
  calculateSystemReliabilityDetailed,
  generateFailureCurveDeterministic,
} from '../domain/calculations/reliability';
import { HealthParameter } from '../types';

const defaultHealthParameters: HealthParameter[] = [
  { id: 'dga', name: 'DGA trend', weight: 10, score: 3, description: 'Gas pattern and trend quality' },
  { id: 'oil', name: 'Oil condition', weight: 8, score: 3, description: 'Physicochemical and electrical indicators' },
  { id: 'thermal', name: 'Thermal history', weight: 7, score: 2, description: 'Hot-spot and loading history' },
  { id: 'bushing', name: 'Bushing diagnostics', weight: 5, score: 3, description: 'Capacitance and PF stability' },
  { id: 'test', name: 'Offline testing', weight: 6, score: 3, description: 'TTR, winding resistance and SFRA' },
];

export const ReliabilityModule = () => {
  const [tab, setTab] = useState('MTBF');
  const [operatingHours, setOperatingHours] = useState(87600);
  const [failures, setFailures] = useState(1);
  const [componentReliability, setComponentReliability] = useState(98);
  const [componentCount, setComponentCount] = useState(2);
  const [arrangement, setArrangement] = useState<'series' | 'parallel'>('parallel');
  const [healthParameters, setHealthParameters] = useState(defaultHealthParameters);

  const mtbfResult = useMemo(() => calculateMtbf(operatingHours, failures), [operatingHours, failures]);
  const systemReliability = useMemo(
    () => calculateSystemReliabilityDetailed(componentReliability, componentCount, arrangement),
    [componentReliability, componentCount, arrangement]
  );
  const healthIndex = useMemo(() => calculateHealthIndexDetailed(healthParameters), [healthParameters]);
  const failureCurve = useMemo(() => generateFailureCurveDeterministic(), []);

  const updateScore = (id: string, score: number) => {
    setHealthParameters((prev) => prev.map((item) => (item.id === id ? { ...item, score } : item)));
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Condition & Risk Workflow"
        subtitle="Reliability metrics and asset-health prioritization with deterministic calculations."
        breadcrumbs={['Condition & Risk']}
        badge={<GovernanceBadge status="review-pending" />}
      />

      <Tabs tabs={['MTBF', 'System Reliability', 'Health Index']} activeTab={tab} onChange={setTab} />

      {tab === 'MTBF' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Fleet MTBF calculator">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                id="mtbf-hours"
                label="Operating hours"
                value={operatingHours}
                onChange={setOperatingHours}
              />
              <InputField id="mtbf-failures" label="Failures" value={failures} onChange={setFailures} />
            </div>
            <div className="mt-4 rounded border border-slate-200 bg-slate-50 p-4 text-sm">
              <p>
                MTBF: <strong>{mtbfResult.mtbf.toFixed(0)} hours</strong>
              </p>
              <p>
                Failure rate λ: <strong>{mtbfResult.failureRate.toExponential(3)} failures/hour</strong>
              </p>
            </div>
          </Card>

          <Card title="Failure probability reference curve">
            <div className="h-60 w-full">
              <ResponsiveContainer>
                <AreaChart data={failureCurve}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hi" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="prob" stroke="#ef4444" fill="#fecaca" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {tab === 'System Reliability' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Series vs parallel model">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                id="sys-rel"
                label="Component reliability"
                value={componentReliability}
                unit="%"
                onChange={setComponentReliability}
              />
              <InputField
                id="sys-count"
                label="Component count"
                value={componentCount}
                onChange={setComponentCount}
              />
            </div>
            <div className="mt-4 flex gap-3">
              <Button
                variant={arrangement === 'parallel' ? 'primary' : 'outline'}
                onClick={() => setArrangement('parallel')}
              >
                Parallel
              </Button>
              <Button
                variant={arrangement === 'series' ? 'primary' : 'outline'}
                onClick={() => setArrangement('series')}
              >
                Series
              </Button>
            </div>
            <div className="mt-4 rounded border border-slate-200 bg-slate-50 p-4 text-sm">
              <p>
                System reliability: <strong>{systemReliability.toFixed(4)}%</strong>
              </p>
            </div>
          </Card>

          <Card title="Model assumptions">
            <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
              <li>Components are assumed independent.</li>
              <li>Constant failure-rate assumption applies within the modeled window.</li>
              <li>Common-cause failures are not included in this first-order estimate.</li>
              <li>Use for screening and ranking, not for safety-case approval.</li>
            </ul>
          </Card>
        </div>
      )}

      {tab === 'Health Index' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Weighted health parameters">
            <div className="space-y-5">
              {healthParameters.map((parameter) => (
                <div key={parameter.id}>
                  <div className="mb-1 flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-800">{parameter.name}</p>
                    <span className="text-xs text-slate-500">Score {parameter.score}/4</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={parameter.score}
                    onChange={(event) => updateScore(parameter.id, Number(event.target.value))}
                    className="w-full"
                  />
                  <p className="text-xs text-slate-500">Weight: {parameter.weight}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Health index output">
            <div className="rounded border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Health index</p>
              <p className="text-4xl font-bold text-slate-900">{healthIndex.score}</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">{healthIndex.condition}</p>
              <p className="mt-2 text-sm text-slate-600">Expected life: {healthIndex.expectedLife}</p>
              <p className="mt-1 text-sm text-slate-600">Action: {healthIndex.action}</p>
              <p className="mt-1 text-sm text-slate-600">Estimated failure probability: {healthIndex.failureProb}%</p>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
