import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Card, GovernanceBadge, SectionHeader } from '../components/SharedUI';
import { standardsCatalog } from '../domain/standards/catalog';

const lifecycleFilters = ['All', 'Design', 'Diagnostics', 'Condition', 'Testing', 'Governance'] as const;

const mapLifecycle = (applicability: string): (typeof lifecycleFilters)[number] => {
  const normalized = applicability.toLowerCase();
  if (normalized.includes('design') || normalized.includes('rating') || normalized.includes('short circuit')) return 'Design';
  if (normalized.includes('dga') || normalized.includes('oil')) return 'Diagnostics';
  if (normalized.includes('health') || normalized.includes('reliability') || normalized.includes('risk')) return 'Condition';
  if (normalized.includes('test')) return 'Testing';
  return 'Governance';
};

export const StandardsLibrary = () => {
  const [query, setQuery] = useState('');
  const [lifecycle, setLifecycle] = useState<(typeof lifecycleFilters)[number]>('All');

  const records = useMemo(() => {
    return standardsCatalog.filter((record) => {
      const searchableText = [
        record.organization,
        record.standard,
        record.part,
        record.title,
        record.applicability,
        record.clause,
      ]
        .join(' ')
        .toLowerCase();

      const matchesQuery = searchableText.includes(query.toLowerCase().trim());
      const matchesLifecycle = lifecycle === 'All' || mapLifecycle(record.applicability) === lifecycle;
      return matchesQuery && matchesLifecycle;
    });
  }, [query, lifecycle]);

  const compareRows = useMemo(() => {
    return [
      {
        topic: 'DGA interpretation',
        iec: 'IEC 60599 ratio patterns and Duval usage guidance.',
        ieee: 'IEEE C57.104 condition levels and trend-based interpretation.',
      },
      {
        topic: 'Thermal aging',
        iec: 'IEC loading guides focus on temperature rise constraints.',
        ieee: 'IEEE C57.91 uses aging acceleration (FAA) and loss-of-life concepts.',
      },
      {
        topic: 'Oil maintenance',
        iec: 'IEC 60422 service categories and maintenance actions.',
        ieee: 'IEEE utility practices often adapt C57 guidance with fleet-specific thresholds.',
      },
      {
        topic: 'Short-circuit withstand',
        iec: 'IEC 60076-5 mechanical and thermal withstand capability requirements.',
        ieee: 'IEEE transformer test framework cross-references short-circuit performance for design verification.',
      },
    ];
  }, []);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Standards Knowledge System"
        subtitle="Searchable metadata registry with edition, clause and review status. Summary content only—no copyrighted full-text reproduction."
        breadcrumbs={['Standards & Learning', 'Standards Library']}
        badge={<GovernanceBadge status="verified" />}
      />

      <Card title="Search and filter">
        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by standard, clause, title, applicability"
              className="w-full rounded-md border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-secondary focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {lifecycleFilters.map((option) => (
              <button
                key={option}
                onClick={() => setLifecycle(option)}
                className={`rounded border px-3 py-2 text-xs font-semibold uppercase tracking-wide ${
                  lifecycle === option
                    ? 'border-secondary bg-blue-50 text-secondary'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card title={`Standards records (${records.length})`}>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-2 text-left">Standard</th>
                <th className="px-3 py-2 text-left">Edition / Clause</th>
                <th className="px-3 py-2 text-left">Applicability</th>
                <th className="px-3 py-2 text-left">Status</th>
                <th className="px-3 py-2 text-left">Last review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((record) => (
                <tr key={record.id}>
                  <td className="px-3 py-3">
                    <p className="font-medium text-slate-800">
                      {record.organization} {record.standard}
                      {record.part ? `-${record.part}` : ''}
                    </p>
                    <p className="text-xs text-slate-500">{record.title}</p>
                  </td>
                  <td className="px-3 py-3 text-slate-600">
                    {record.edition} · {record.clause}
                  </td>
                  <td className="px-3 py-3 text-slate-600">{record.applicability}</td>
                  <td className="px-3 py-3">
                    <GovernanceBadge status={record.confidence} />
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-500">
                    {record.review.reviewedOn}
                    <br />
                    {record.review.reviewer}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="IEC vs IEEE topic comparison (summary)">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-2 text-left">Topic</th>
                <th className="px-3 py-2 text-left">IEC emphasis</th>
                <th className="px-3 py-2 text-left">IEEE emphasis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {compareRows.map((row) => (
                <tr key={row.topic}>
                  <td className="px-3 py-3 font-medium text-slate-800">{row.topic}</td>
                  <td className="px-3 py-3 text-slate-600">{row.iec}</td>
                  <td className="px-3 py-3 text-slate-600">{row.ieee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
