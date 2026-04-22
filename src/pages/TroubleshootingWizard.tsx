import React, { useMemo, useState } from 'react';
import { AlertTriangle, ChevronRight, RotateCcw } from 'lucide-react';
import { Button, Card, GovernanceBadge, SectionHeader } from '../components/SharedUI';

interface DecisionNode {
  id: string;
  question?: string;
  options?: { label: string; next: string }[];
  result?: {
    title: string;
    severity: 'info' | 'warning' | 'error';
    actions: string[];
    references: string[];
  };
}

const tree: Record<string, DecisionNode> = {
  root: {
    id: 'root',
    question: 'What is the dominant symptom?',
    options: [
      { label: 'Gas alarm / Buchholz event', next: 'gas' },
      { label: 'High temperature', next: 'thermal' },
      { label: 'Abnormal noise / vibration', next: 'noise' },
      { label: 'Visible oil leak', next: 'leak' },
    ],
  },
  gas: {
    id: 'gas',
    question: 'Is acetylene (C2H2) above typical baseline?',
    options: [
      { label: 'Yes, elevated C2H2', next: 'arc' },
      { label: 'No, mostly H2/CH4 shift', next: 'pd' },
    ],
  },
  thermal: {
    id: 'thermal',
    question: 'Is loading above nameplate for extended period?',
    options: [
      { label: 'Yes, sustained overload', next: 'overload' },
      { label: 'No, loading normal', next: 'cooling' },
    ],
  },
  noise: {
    id: 'noise',
    result: {
      title: 'Mechanical looseness or resonance likely',
      severity: 'warning',
      actions: [
        'Check core and winding clamping tightness.',
        'Perform vibration spectrum and SFRA comparison.',
        'Confirm no DC bias or harmonic distortion issues on supply side.',
      ],
      references: ['IEC 60076-18'],
    },
  },
  leak: {
    id: 'leak',
    result: {
      title: 'Sealing system integrity issue',
      severity: 'warning',
      actions: [
        'Locate gasket or weld source and estimate oil-loss rate.',
        'Check conservator level alarms and moisture ingress risk.',
        'Schedule corrective maintenance and post-repair dielectric checks.',
      ],
      references: ['IEC 60076-1'],
    },
  },
  arc: {
    id: 'arc',
    result: {
      title: 'Potential high-energy arcing',
      severity: 'error',
      actions: [
        'Initiate immediate engineering review and risk assessment.',
        'Repeat DGA quickly to confirm trend and run complementary electrical tests.',
        'Prepare outage strategy before re-energization decision.',
      ],
      references: ['IEC 60599', 'IEEE C57.104'],
    },
  },
  pd: {
    id: 'pd',
    result: {
      title: 'Partial discharge or low-energy discharge pattern',
      severity: 'warning',
      actions: [
        'Increase sampling frequency and trend gases.',
        'Check moisture and dielectric losses.',
        'Plan targeted PD diagnostics.',
      ],
      references: ['IEC 60599', 'IEEE C57.104'],
    },
  },
  overload: {
    id: 'overload',
    result: {
      title: 'Thermal stress due to loading',
      severity: 'warning',
      actions: [
        'Correlate thermal profile with loading and ambient conditions.',
        'Apply loading guide constraints before next dispatch cycle.',
        'Evaluate accelerated life consumption impact.',
      ],
      references: ['IEEE C57.91', 'IEC 60076-7'],
    },
  },
  cooling: {
    id: 'cooling',
    result: {
      title: 'Cooling system performance degradation',
      severity: 'warning',
      actions: [
        'Check fan/pump operation and control logic.',
        'Inspect radiators for blockage and valve position mismatch.',
        'Validate temperature instrument calibration.',
      ],
      references: ['IEC 60076-2'],
    },
  },
};

export const TroubleshootingWizard = () => {
  const [currentNodeId, setCurrentNodeId] = useState('root');
  const [path, setPath] = useState<string[]>([]);

  const currentNode = useMemo(() => tree[currentNodeId], [currentNodeId]);

  const choose = (label: string, next: string) => {
    setPath((prev) => [...prev, label]);
    setCurrentNodeId(next);
  };

  const restart = () => {
    setCurrentNodeId('root');
    setPath([]);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Troubleshooting Workflow"
        subtitle="Structured decision support to narrow likely fault families and next diagnostic actions."
        breadcrumbs={['Troubleshooting']}
        badge={<GovernanceBadge status="informational" />}
      />

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card title="Diagnostic decision tree">
          {currentNode.question && (
            <div className="space-y-4">
              <p className="text-lg font-medium text-slate-800">{currentNode.question}</p>
              <div className="space-y-2">
                {currentNode.options?.map((option) => (
                  <button
                    key={option.label}
                    onClick={() => choose(option.label, option.next)}
                    className="flex w-full items-center justify-between rounded border border-slate-200 px-4 py-3 text-left text-sm text-slate-700 transition hover:border-secondary hover:bg-blue-50"
                  >
                    <span>{option.label}</span>
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentNode.result && (
            <div className="space-y-4">
              <div
                className={`rounded border p-4 text-sm ${
                  currentNode.result.severity === 'error'
                    ? 'border-red-200 bg-red-50 text-red-900'
                    : currentNode.result.severity === 'warning'
                    ? 'border-amber-200 bg-amber-50 text-amber-900'
                    : 'border-blue-200 bg-blue-50 text-blue-900'
                }`}
              >
                <p className="font-semibold">{currentNode.result.title}</p>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-slate-800">Recommended actions</p>
                <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
                  {currentNode.result.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Reference standards</p>
                <p className="text-sm text-slate-700">{currentNode.result.references.join(' · ')}</p>
              </div>

              <Button variant="outline" onClick={restart}>
                <RotateCcw size={14} /> Restart diagnosis
              </Button>
            </div>
          )}
        </Card>

        <Card title="Session path">
          {path.length === 0 ? (
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <AlertTriangle size={14} /> No selections yet.
            </div>
          ) : (
            <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
              {path.map((step, index) => (
                <li key={`${step}-${index}`}>{step}</li>
              ))}
            </ol>
          )}
        </Card>
      </div>
    </div>
  );
};
