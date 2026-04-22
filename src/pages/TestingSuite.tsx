import React, { useMemo, useState } from 'react';
import { Alert, Button, Card, GovernanceBadge, SectionHeader, Tabs } from '../components/SharedUI';
import { InputField } from '../components/forms/InputField';

interface CommissioningInput {
  insulationResistance: number;
  ratioError: number;
  oilBdv: number;
}

const testMethods = [
  {
    name: 'Insulation Resistance (IR)',
    standard: 'IEEE C57.12.90 / IEC 60076-1',
    purpose: 'Checks insulation dryness and contamination pathways.',
    output: 'MΩ or GΩ',
  },
  {
    name: 'Turns Ratio (TTR)',
    standard: 'IEC 60076-1',
    purpose: 'Confirms ratio and tap-position correctness.',
    output: '% error',
  },
  {
    name: 'Winding Resistance',
    standard: 'IEC 60076-1',
    purpose: 'Detects loose joints, damaged conductors and tap changer issues.',
    output: 'mΩ',
  },
  {
    name: 'SFRA',
    standard: 'IEC 60076-18',
    purpose: 'Screens for transport or fault-induced mechanical displacement.',
    output: 'dB vs Hz trace',
  },
  {
    name: 'Power Factor / Tan Delta',
    standard: 'IEEE C57.152',
    purpose: 'Assesses insulation dielectric loss and moisture impact.',
    output: '% PF',
  },
];

const evaluateCommissioning = (input: CommissioningInput) => {
  const issues: string[] = [];

  if (input.insulationResistance < 1000) {
    issues.push('Insulation resistance is below 1000 MΩ screening limit.');
  }

  if (Math.abs(input.ratioError) > 0.5) {
    issues.push('Ratio error exceeds ±0.5% acceptance threshold.');
  }

  if (input.oilBdv < 50) {
    issues.push('Oil BDV is below 50 kV screening limit.');
  }

  return {
    passed: issues.length === 0,
    issues,
  };
};

export const TestingSuite = () => {
  const [tab, setTab] = useState('Methods');
  const [input, setInput] = useState<CommissioningInput>({
    insulationResistance: 2000,
    ratioError: 0.1,
    oilBdv: 60,
  });
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => evaluateCommissioning(input), [input, submitted]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Testing & Commissioning Workflow"
        subtitle="Method guidance and deterministic pre-energization checks aligned with international practice."
        breadcrumbs={['Testing & Commissioning']}
        badge={<GovernanceBadge status="verified" />}
      />

      <Tabs tabs={['Methods', 'Commissioning Gate']} activeTab={tab} onChange={setTab} />

      {tab === 'Methods' && (
        <div className="space-y-6">
          <Card title="Core test methods">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-3 py-2 text-left">Method</th>
                    <th className="px-3 py-2 text-left">Reference</th>
                    <th className="px-3 py-2 text-left">Purpose</th>
                    <th className="px-3 py-2 text-left">Output</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {testMethods.map((method) => (
                    <tr key={method.name}>
                      <td className="px-3 py-3 font-medium text-slate-800">{method.name}</td>
                      <td className="px-3 py-3 text-slate-600">{method.standard}</td>
                      <td className="px-3 py-3 text-slate-600">{method.purpose}</td>
                      <td className="px-3 py-3 text-slate-600">{method.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Alert
            type="info"
            title="Safety baseline"
            message="All offline tests require isolation, lockout/tagout, grounding verification, and site-specific permit controls before execution."
          />
        </div>
      )}

      {tab === 'Commissioning Gate' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Pre-energization inputs">
            <div className="space-y-4">
              <InputField
                id="ir"
                label="Insulation resistance"
                value={input.insulationResistance}
                unit="MΩ"
                onChange={(value) => setInput((prev) => ({ ...prev, insulationResistance: value }))}
              />
              <InputField
                id="ratio-error"
                label="Ratio error"
                value={input.ratioError}
                unit="%"
                step={0.01}
                onChange={(value) => setInput((prev) => ({ ...prev, ratioError: value }))}
              />
              <InputField
                id="bdv"
                label="Oil BDV"
                value={input.oilBdv}
                unit="kV"
                onChange={(value) => setInput((prev) => ({ ...prev, oilBdv: value }))}
              />
              <Button onClick={() => setSubmitted(true)} className="w-full">
                Evaluate commissioning gate
              </Button>
            </div>
          </Card>

          <Card title="Decision output">
            {!submitted && <p className="text-sm text-slate-500">Submit measured values to evaluate readiness.</p>}

            {submitted && result.passed && (
              <Alert
                type="success"
                title="Ready for controlled energization"
                message="All configured screening checks passed. Proceed only after final safety and protection checks."
              />
            )}

            {submitted && !result.passed && (
              <div className="space-y-3">
                <Alert
                  type="error"
                  title="Lockout maintained"
                  message="One or more acceptance checks failed. Correct findings before energization."
                />
                <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
                  {result.issues.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};
