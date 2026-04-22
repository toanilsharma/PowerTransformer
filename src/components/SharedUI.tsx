import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle, ChevronRight, Info, Menu, Search, Shield, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NavItem, ReviewStatus, CalculationMessage } from '../types';
import { statusClassName, statusLabel } from '../lib/content-governance/model';

export const Breadcrumb: React.FC<{ path: string[] }> = ({ path }) => (
  <nav aria-label="Breadcrumb" className="mb-6 flex items-center text-xs text-slate-500">
    <Link to="/" className="hover:text-secondary">
      Home
    </Link>
    {path.map((item, index) => (
      <React.Fragment key={item}>
        <ChevronRight size={12} className="mx-2" />
        <span className={index === path.length - 1 ? 'font-medium text-slate-800' : ''}>{item}</span>
      </React.Fragment>
    ))}
  </nav>
);

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  breadcrumbs?: string[];
  badge?: React.ReactNode;
}> = ({ title, subtitle, breadcrumbs, badge }) => (
  <div className="mb-8 border-b border-slate-200 pb-4">
    {breadcrumbs && <Breadcrumb path={breadcrumbs} />}
    <div className="flex flex-wrap items-center gap-3">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h2>
      {badge}
    </div>
    {subtitle && <p className="mt-2 max-w-3xl text-slate-600">{subtitle}</p>}
  </div>
);

export const GovernanceBadge: React.FC<{ status: ReviewStatus }> = ({ status }) => (
  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusClassName[status]}`}>
    {statusLabel[status]}
  </span>
);

export const Card: React.FC<{
  title: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}> = ({ title, children, className, action }) => (
  <section className={`overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm ${className ?? ''}`}>
    <header className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4">
      <h3 className="font-semibold text-slate-800">{title}</h3>
      {action}
    </header>
    <div className="p-6">{children}</div>
  </section>
);

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'secondary' | 'danger' }
> = ({ className, variant = 'primary', ...props }) => {
  const base = 'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition';
  const variants = {
    primary: 'bg-secondary text-white hover:bg-blue-600',
    secondary: 'bg-slate-800 text-white hover:bg-slate-900',
    outline: 'border border-slate-300 text-slate-700 hover:bg-slate-50',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };

  return <button className={`${base} ${variants[variant]} ${className ?? ''}`} {...props} />;
};

export const Tabs: React.FC<{
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
}> = ({ tabs, activeTab, onChange }) => (
  <div className="mb-6 flex overflow-x-auto border-b border-slate-200">
    {tabs.map((tab) => (
      <button
        key={tab}
        onClick={() => onChange(tab)}
        className={`whitespace-nowrap border-b-2 px-5 py-3 text-sm font-medium ${
          activeTab === tab
            ? 'border-secondary text-secondary'
            : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
        }`}
      >
        {tab}
      </button>
    ))}
  </div>
);

export const SocialShare: React.FC<{ url?: string; title?: string }> = ({
  url = typeof window !== 'undefined' ? window.location.href : '',
  title = 'Power Transformer Engineering Platform',
}) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { label: 'X', href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
  ];

  return (
    <div className="mt-8 border-t border-slate-100 pt-4 text-xs text-slate-500">
      <p className="mb-2 font-semibold uppercase tracking-wide">Share summary</p>
      <div className="flex gap-2">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-slate-200 px-3 py-1.5 hover:bg-slate-50"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export const StructuredData: React.FC<{ data: object }> = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export const AdUnit: React.FC<{ format?: 'horizontal' | 'vertical' | 'square' }> = () => null;

export const Alert: React.FC<{
  type: 'info' | 'warning' | 'success' | 'error';
  message: string;
  title?: string;
}> = ({ type, message, title }) => {
  const styles = {
    info: 'border-blue-200 bg-blue-50 text-blue-800',
    warning: 'border-amber-200 bg-amber-50 text-amber-800',
    success: 'border-green-200 bg-green-50 text-green-800',
    error: 'border-red-200 bg-red-50 text-red-800',
  };

  const icon = {
    info: <Info size={18} />,
    warning: <AlertCircle size={18} />,
    success: <CheckCircle size={18} />,
    error: <AlertCircle size={18} />,
  };

  return (
    <div className={`flex gap-3 rounded-md border p-4 ${styles[type]}`} role="alert">
      <div className="mt-0.5 shrink-0">{icon[type]}</div>
      <div>
        {title && <p className="text-sm font-semibold">{title}</p>}
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
};

export const ValidationSummary: React.FC<{ issues: CalculationMessage[] }> = ({ issues }) => {
  if (!issues.length) {
    return null;
  }

  return (
    <div className="space-y-2">
      {issues.map((issue) => (
        <Alert
          key={`${issue.code}-${issue.field ?? 'general'}-${issue.message}`}
          type={issue.severity === 'error' ? 'error' : issue.severity === 'warning' ? 'warning' : 'info'}
          title={issue.code}
          message={issue.message}
        />
      ))}
    </div>
  );
};

const workflowLinks = [
  { label: 'Design', path: '/design-lab' },
  { label: 'Diagnostics', path: '/oil-lab' },
  { label: 'Condition & Risk', path: '/reliability' },
  { label: 'Testing & Commissioning', path: '/testing' },
  { label: 'Standards & Learning', path: '/standards' },
];

export const Layout: React.FC<{ navItems: NavItem[]; children: React.ReactNode }> = ({ navItems, children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const onSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const normalized = query.trim().toLowerCase();
    const match = navItems.find((item) => item.label.toLowerCase().includes(normalized));
    if (match) {
      navigate(match.path);
      setQuery('');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-primary text-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-accent text-primary">⚡</div>
            <div>
              <p className="text-sm font-semibold tracking-wide">Power Transformer Platform</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-300">Standards Traceable</p>
            </div>
          </Link>

          <nav className="hidden gap-1 lg:flex">
            {workflowLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded px-3 py-2 text-sm ${
                  location.pathname === item.path ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className="rounded p-2 lg:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className="border-t border-slate-800/80 bg-slate-900/40">
          <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-2">
            <form onSubmit={onSearch} className="relative w-full max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search workflows or standards pages"
                className="w-full rounded-md border border-slate-700 bg-slate-900 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
              />
            </form>
            <Link to="/standards" className="whitespace-nowrap text-xs text-slate-300 hover:text-white">
              Standards quick jump →
            </Link>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-slate-200 bg-white lg:hidden"
          >
            <div className="container mx-auto space-y-1 px-4 py-3">
              {workflowLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="container mx-auto w-full flex-1 px-4 py-8">
        <div className="grid gap-8 xl:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden rounded-lg border border-slate-200 bg-white p-4 xl:block">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Workflows</p>
            <ul className="space-y-1">
              {workflowLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`block rounded px-2 py-1.5 text-sm ${
                      location.pathname === item.path
                        ? 'bg-blue-50 font-medium text-secondary'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded border border-blue-100 bg-blue-50 p-3 text-xs text-blue-900">
              <p className="mb-1 flex items-center gap-2 font-semibold">
                <Shield size={14} /> Governance
              </p>
              <p>All calculators expose assumptions, validity ranges, and standards references.</p>
            </div>
          </aside>

          <section>{children}</section>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 text-sm text-slate-500">
        <div className="container mx-auto px-4">
          <p className="font-medium text-slate-700">Power Transformer Engineering Platform</p>
          <p className="mt-1">
            Intended for engineering screening and educational use. Final operational decisions require qualified
            engineering review and site-specific procedures.
          </p>
          <p className="mt-2 text-xs text-slate-400">Last governance framework update: April 12, 2026.</p>
        </div>
      </footer>
    </div>
  );
};
