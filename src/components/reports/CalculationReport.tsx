import React from 'react';
import { CalculationMetadata } from '../../types';

interface CalculationReportProps {
  title: string;
  metadata: CalculationMetadata;
}

export const CalculationReport: React.FC<CalculationReportProps> = ({ title, metadata }) => (
  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
    <h4 className="mb-3 font-semibold text-slate-800">{title}</h4>

    <div className="mb-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Assumptions</p>
      <ul className="mt-1 list-disc pl-5 text-slate-700">
        {metadata.assumptions.map((assumption) => (
          <li key={assumption}>{assumption}</li>
        ))}
      </ul>
    </div>

    <div className="mb-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Validity range</p>
      <ul className="mt-1 list-disc pl-5 text-slate-700">
        {metadata.validityRanges.map((range) => (
          <li key={range}>{range}</li>
        ))}
      </ul>
    </div>

    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">References</p>
      <ul className="mt-1 space-y-1 text-slate-700">
        {metadata.references.map((reference) => (
          <li key={reference.id}>
            <span className="font-medium">{reference.organization} {reference.standard}{reference.part ? `-${reference.part}` : ''}</span>{' '}
            ({reference.edition}) clause {reference.clause}
          </li>
        ))}
      </ul>
    </div>
  </div>
);
