import React from 'react';
import { AlertTriangle, FileText, Lock, Scale } from 'lucide-react';
import { Card, GovernanceBadge, SectionHeader } from '../components/SharedUI';

type LegalType = 'Privacy' | 'Terms' | 'Disclaimer' | 'Cookies';

const legalContent: Record<LegalType, { title: string; summary: string; bullets: string[]; reviewedOn: string }> = {
  Privacy: {
    title: 'Privacy Policy',
    summary:
      'Engineering calculations run in-browser. Platform-level telemetry is limited to operational analytics and does not include user-entered technical datasets unless explicitly submitted.',
    bullets: [
      'No personal engineering datasets are sold or shared for advertising purposes.',
      'Session and preference data may be stored locally to preserve workflow state.',
      'Users are responsible for removing sensitive identifiers before exporting reports.',
    ],
    reviewedOn: '2026-04-12',
  },
  Terms: {
    title: 'Terms of Use',
    summary:
      'The platform provides engineering screening tools and educational summaries. It is not a replacement for project-specific design verification, utility procedures, or professional sign-off.',
    bullets: [
      'Users must validate outputs against official standards, OEM data, and site conditions.',
      'No warranty is made that calculations alone are sufficient for energization or risk acceptance.',
      'Use of this platform does not create an engineering-services contract.',
    ],
    reviewedOn: '2026-04-12',
  },
  Disclaimer: {
    title: 'Engineering Disclaimer',
    summary:
      'Outputs include assumptions and validity ranges, but real assets may exhibit conditions outside modeled bounds. Final decisions require qualified engineering judgment and applicable legal compliance.',
    bullets: [
      'Do not use this tool as the sole basis for safety-critical operational actions.',
      'High-consequence actions require independent review and documented authorization.',
      'Standards references are provided as metadata summaries only and do not reproduce full normative text.',
    ],
    reviewedOn: '2026-04-12',
  },
  Cookies: {
    title: 'Cookie and Local Storage Policy',
    summary:
      'The application uses essential browser storage for workflow continuity and optional analytics controls for product quality monitoring.',
    bullets: [
      'Essential storage preserves form state and user interface preferences.',
      'Analytics events are aggregated for product performance and reliability improvements.',
      'You may clear browser storage at any time to remove local session artifacts.',
    ],
    reviewedOn: '2026-04-12',
  },
};

const legalIcon: Record<LegalType, React.ReactNode> = {
  Privacy: <Lock size={18} />,
  Terms: <Scale size={18} />,
  Disclaimer: <AlertTriangle size={18} />,
  Cookies: <FileText size={18} />,
};

export const LegalPage = ({ type }: { type: LegalType }) => {
  const content = legalContent[type];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SectionHeader
        title={content.title}
        subtitle="Policy summary for responsible and compliant platform usage."
        breadcrumbs={['Legal']}
        badge={<GovernanceBadge status="verified" />}
      />

      <Card title="Policy summary" action={legalIcon[type]}>
        <p className="text-sm text-slate-700">{content.summary}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700">
          {content.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <Card title="Intended-use boundary">
        <p className="text-sm text-slate-700">
          This platform is intended for preliminary engineering analysis, training, and workflow planning. It is not a
          substitute for utility-approved procedures, certified test reports, or professional engineering approval.
        </p>
        <p className="mt-3 text-xs text-slate-500">Last legal review date: {content.reviewedOn} (absolute date).</p>
      </Card>
    </div>
  );
};
