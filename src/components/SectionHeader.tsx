import React from 'react';

interface SectionHeaderProps {
  code: string;
  title: string;
  description?: string;
  dark?: boolean;
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  code,
  title,
  description,
  dark = false,
  action,
}) => {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-slate-200/80 pb-6 dark:border-slate-700/60">
      <div className="max-w-2xl">
        <div className="mb-2 flex items-center gap-2.5">
          <span className="inline-block h-1.5 w-1.5 bg-[#C8102E]" aria-hidden="true" />
          <span
            className={`font-mono text-xs font-medium uppercase tracking-widest ${
              dark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {code}
          </span>
        </div>
        <h2
          className={`text-2xl font-bold tracking-tight sm:text-3xl ${
            dark ? 'text-white' : 'text-[#0B192C]'
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p className={`mt-2.5 text-sm leading-relaxed sm:text-base ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
};
