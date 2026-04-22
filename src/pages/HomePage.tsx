import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calculator, FlaskConical, Shield, Wrench } from 'lucide-react';
import { Card, GovernanceBadge, SectionHeader, StructuredData } from '../components/SharedUI';
import { contentRegistry } from '../lib/content-governance/contentRegistry';
import { featureFlags } from '../lib/content-governance/featureFlags';

const workflows = [
  {
    title: 'Design',
    description: 'Ratings, losses, thermal aging and short-circuit screening with traceable references.',
    path: '/design-lab',
    icon: Calculator,
  },
  {
    title: 'Diagnostics',
    description: 'DGA, oil quality, moisture and paper-aging indicators with explicit assumptions.',
    path: '/oil-lab',
    icon: FlaskConical,
  },
  {
    title: 'Condition & Risk',
    description: 'Health index, MTBF, reliability and risk prioritization workflows.',
    path: '/reliability',
    icon: Shield,
  },
  {
    title: 'Testing & Commissioning',
    description: 'Acceptance checks with pass/fail rules and unresolved issue reporting.',
    path: '/testing',
    icon: Wrench,
  },
  {
    title: 'Standards & Learning',
    description: 'Searchable standards metadata and curated technical learning modules.',
    path: '/standards',
    icon: BookOpen,
  },
];

export const HomePage = () => (
  <div className="space-y-8">
    <StructuredData
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Power Transformer Engineering Platform',
        applicationCategory: 'EngineeringApplication',
      }}
    />

    <SectionHeader
      title="Production-Grade Transformer Engineering Platform"
      subtitle="Standards-traceable calculators, governed content, and confidence-focused workflows for utility and OEM engineering teams."
      badge={<GovernanceBadge status="verified" />}
    />

    <Card title="Platform acceptance criteria (as of April 22, 2026)">
      <div className="grid gap-4 md:grid-cols-2 text-sm text-slate-700">
        <ul className="list-disc space-y-2 pl-5">
          <li>Every engineering threshold must map to a standards reference.</li>
          <li>Calculators return assumptions, validity ranges, warnings, and source links.</li>
          <li>Deterministic output behavior: no random values in production diagnostics.</li>
          <li>Golden-vector regression checks protect critical formula behavior.</li>
        </ul>
        <ul className="list-disc space-y-2 pl-5">
          <li>Content is tagged as Verified, Review Pending, or Informational.</li>
          <li>Legal pages state intended-use boundaries and review timestamps.</li>
          <li>Navigation follows core engineering workflows, not marketing sections.</li>
          <li>Phase-based rollout controlled by feature flags and governance review.</li>
        </ul>
      </div>
    </Card>

    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {workflows.map((workflow) => (
        <Link key={workflow.path} to={workflow.path} className="group">
          <div className="h-full rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <workflow.icon className="mb-3 text-secondary" size={22} />
            <h3 className="text-lg font-semibold text-slate-900">{workflow.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{workflow.description}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-secondary">Open workflow →</p>
          </div>
        </Link>
      ))}
    </div>

    <Card title="Governance status by domain">
      <div className="space-y-3">
        {contentRegistry.map((record) => (
          <div key={record.id} className="rounded-md border border-slate-200 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-medium text-slate-800">{record.title}</p>
              <GovernanceBadge status={record.status} />
            </div>
            <p className="mt-1 text-xs text-slate-500">{record.scope}</p>
            <p className="mt-1 text-xs text-slate-400">
              Last reviewed on {record.lastReviewedOn} by {record.reviewer}
            </p>
          </div>
        ))}
      </div>
    </Card>

    <Card title="Feature-flag rollout plan">
      <div className="grid gap-3 text-sm md:grid-cols-3">
        <div className="rounded border border-slate-200 p-3">
          <p className="font-semibold text-slate-800">Phase 1</p>
          <p className="text-slate-600">Engine + validation + design/oil modules.</p>
          <p className="mt-2 text-xs text-slate-500">Enabled: {featureFlags.useNewEngineeringEngine ? 'Yes' : 'No'}</p>
        </div>
        <div className="rounded border border-slate-200 p-3">
          <p className="font-semibold text-slate-800">Phase 2</p>
          <p className="text-slate-600">Reliability/testing refresh + standards knowledge graph.</p>
          <p className="mt-2 text-xs text-slate-500">In progress: {featureFlags.phase2InProgress ? 'Yes' : 'No'}</p>
        </div>
        <div className="rounded border border-slate-200 p-3">
          <p className="font-semibold text-slate-800">Phase 3</p>
          <p className="text-slate-600">Learning/tech/legal hardening and trust UX completion.</p>
          <p className="mt-2 text-xs text-slate-500">Planned: {featureFlags.phase3Planned ? 'Yes' : 'No'}</p>
        </div>
      </div>
    </Card>
  </div>
);
