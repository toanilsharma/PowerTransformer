import React, { useState } from 'react';
import { Card, GovernanceBadge, SectionHeader } from '../components/SharedUI';

const modules = [
  {
    id: 'magnetic',
    title: 'Magnetic circuit and core losses',
    status: 'verified' as const,
    summary: 'Flux-density fundamentals, saturation risk, and no-load loss contributors.',
    points: [
      'Use E = 4.44 × f × N × A × Bmax for first-order winding design checks.',
      'CRGO steel quality, joint design, and manufacturing tolerance materially influence no-load losses.',
      'High flux operation raises inrush and acoustic noise risk even when steady-state ratings appear acceptable.',
    ],
  },
  {
    id: 'winding',
    title: 'Winding mechanics under fault stress',
    status: 'verified' as const,
    summary: 'Radial/axial force behavior and practical failure modes.',
    points: [
      'Electromechanical forces scale approximately with current squared (I²).',
      'Radial forces can cause hoop stress in outer windings and buckling in inner windings.',
      'Axial forces increase under asymmetry and can lead to telescoping if clamping is insufficient.',
    ],
  },
  {
    id: 'thermal',
    title: 'Thermal behavior and insulation life',
    status: 'review-pending' as const,
    summary: 'Cooling mode implications and hottest-spot aging interpretation.',
    points: [
      'Cooling mode transitions (ONAN/ONAF/ODAF) should be reflected in thermal model assumptions.',
      'Aging acceleration is highly sensitive to hottest-spot temperature; trend data is mandatory for planning.',
      'Emergency loading decisions must include moisture/bubbling risk and not only temperature readings.',
    ],
  },
  {
    id: 'dielectric',
    title: 'Dielectric tests and insulation coordination',
    status: 'verified' as const,
    summary: 'Impulse withstand intent, PD concerns, and practical diagnostics.',
    points: [
      'Impulse and AC withstand tests validate insulation coordination margins.',
      'Partial discharge is a localized process; trend and location context are critical for interpretation.',
      'Offline test acceptance should always be interpreted against historical baseline where available.',
    ],
  },
  {
    id: 'innovation',
    title: 'Digital monitoring and diagnostics modernization',
    status: 'informational' as const,
    summary: 'Operational data use-cases and implementation cautions.',
    points: [
      'Online sensors improve detection latency but require quality assurance and drift management.',
      'Model confidence increases when electrical, thermal, and chemistry data are reconciled together.',
      'Digital programs should define clear escalation logic to avoid alarm fatigue.',
    ],
  },
];

export const LearningCentre = () => {
  const [openId, setOpenId] = useState<string | null>(modules[0].id);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Learning Centre"
        subtitle="Standards-aware technical learning modules with explicit confidence tags and review timestamps."
        breadcrumbs={['Standards & Learning', 'Learning Centre']}
        badge={<GovernanceBadge status="informational" />}
      />

      <div className="space-y-4">
        {modules.map((module) => {
          const isOpen = openId === module.id;

          return (
            <div key={module.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <button
                onClick={() => setOpenId(isOpen ? null : module.id)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-slate-50"
              >
                <div>
                  <p className="font-semibold text-slate-900">{module.title}</p>
                  <p className="text-sm text-slate-600">{module.summary}</p>
                </div>
                <GovernanceBadge status={module.status} />
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 px-5 py-4">
                  <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
                    {module.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Card title="Editorial governance note">
        <p className="text-sm text-slate-700">
          Learning content is a technical summary layer and does not reproduce full standards text. For project-critical
          decisions, review official standard editions and utility/OEM procedures.
        </p>
        <p className="mt-2 text-xs text-slate-500">Last editorial review: April 8, 2026.</p>
      </Card>
    </div>
  );
};
