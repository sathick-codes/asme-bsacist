import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  code: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; to?: string }[];
  badge?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  code,
  title,
  description,
  breadcrumbs,
  badge,
}) => {
  return (
    <section className="bg-blueprint-navy border-b border-slate-800 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label + idx}>
              <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-slate-200 font-medium" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-300">
            <span className="h-1.5 w-1.5 bg-[#C8102E]" aria-hidden="true" />
            {code}
          </span>
          {badge ? (
            <span className="rounded-sm border border-slate-600 bg-slate-800/80 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-200">
              {badge}
            </span>
          ) : null}
        </div>

        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] leading-tight">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
};
