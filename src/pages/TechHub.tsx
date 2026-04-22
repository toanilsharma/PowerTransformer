import React from 'react';
import { Card, GovernanceBadge, SectionHeader } from '../components/SharedUI';

const articles = [
  {
    title: 'Digital twins for transformer fleet operations',
    status: 'informational' as const,
    summary:
      'Digital twins can improve operational visibility when fed by trusted thermal, electrical and chemistry measurements.',
    notes: [
      'Model quality depends on sensor calibration, data completeness, and validated boundary conditions.',
      'Operational decision support should include confidence scoring and fallback logic when data quality degrades.',
      'Pilot deployments should define measurable outcomes such as reduced outage risk or optimized loading margins.',
    ],
  },
  {
    title: 'Natural and synthetic ester fluid adoption',
    status: 'review-pending' as const,
    summary:
      'Ester fluids are often selected for higher fire-safety margin and biodegradability requirements.',
    notes: [
      'Retrofill feasibility depends on design compatibility, moisture behavior, and utility standards.',
      'Monitoring strategy should account for chemistry differences versus conventional mineral oil.',
      'Procurement decisions should include lifecycle service capability, not only fluid specification.',
    ],
  },
  {
    title: 'Online multi-gas monitoring programs',
    status: 'verified' as const,
    summary:
      'Continuous monitoring can reduce detection latency for fast-developing fault signatures.',
    notes: [
      'Alarm logic should combine absolute values, rates of change, and corroborating operating context.',
      'Laboratory confirmation remains important when online trends indicate abnormal behavior.',
      'ISO 17025-aligned lab correlation improves trust in intervention decisions.',
    ],
  },
];

export const TechHub = () => (
  <div className="space-y-6">
    <SectionHeader
      title="Technology Hub"
      subtitle="Implementation-focused briefs on emerging transformer technologies and digital practices."
      breadcrumbs={['Standards & Learning', 'Technology Hub']}
      badge={<GovernanceBadge status="informational" />}
    />

    <div className="grid gap-6 lg:grid-cols-3">
      {articles.map((article) => (
        <Card
          key={article.title}
          title={article.title}
          action={<GovernanceBadge status={article.status} />}
          className="h-full"
        >
          <p className="text-sm text-slate-700">{article.summary}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
            {article.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Card>
      ))}
    </div>

    <Card title="Publication policy">
      <p className="text-sm text-slate-700">
        Technology briefs are maintained as technical summaries. They may include implementation patterns and cautions,
        but they are not a substitute for project-specific engineering studies.
      </p>
      <p className="mt-2 text-xs text-slate-500">Last technology review cycle: April 8, 2026.</p>
    </Card>
  </div>
);
