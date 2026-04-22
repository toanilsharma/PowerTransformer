import { ContentRecord } from './model';

export const contentRegistry: ContentRecord[] = [
  {
    id: 'home-overview',
    title: 'Platform overview and workflow navigation',
    status: 'verified',
    lastReviewedOn: '2026-04-10',
    reviewer: 'Product Governance Board',
    scope: 'Information architecture and user guidance',
  },
  {
    id: 'design-calculators',
    title: 'Design calculators and assumptions',
    status: 'verified',
    lastReviewedOn: '2026-04-11',
    reviewer: 'Transformer Design Team',
    scope: 'IEC 60076 and IEEE C57.91 traceability',
  },
  {
    id: 'oil-diagnostics',
    title: 'DGA and oil quality interpretation content',
    status: 'review-pending',
    lastReviewedOn: '2026-04-14',
    reviewer: 'Diagnostic Chemistry Lead',
    scope: 'IEC 60599, IEEE C57.104 and IEC 60422 alignment',
  },
  {
    id: 'reliability',
    title: 'Reliability and health index content',
    status: 'review-pending',
    lastReviewedOn: '2026-04-09',
    reviewer: 'Reliability Engineering Team',
    scope: 'CIGRE and utility scoring model harmonization',
  },
  {
    id: 'learning-tech',
    title: 'Learning centre and technology articles',
    status: 'informational',
    lastReviewedOn: '2026-04-08',
    reviewer: 'Editorial Team',
    scope: 'Educational summaries only',
  },
  {
    id: 'legal',
    title: 'Legal and intended-use statements',
    status: 'verified',
    lastReviewedOn: '2026-04-12',
    reviewer: 'Legal Counsel',
    scope: 'Intended-use and liability boundaries',
  },
];

export const findContentRecord = (id: string) =>
  contentRegistry.find((record) => record.id === id);
