import React from 'react';
import { ImageIcon } from 'lucide-react';

interface MediaPlaceholderProps {
  code: string;
  title: string;
  description: string;
  folderHint: string;
  aspectClass?: string;
}

export const MediaPlaceholder: React.FC<MediaPlaceholderProps> = ({
  code,
  title,
  description,
  folderHint,
  aspectClass = 'min-h-[220px]',
}) => {
  return (
    <div
      className={`bg-blueprint-light flex flex-col items-center justify-center rounded-sm border border-dashed border-slate-300 p-6 text-center ${aspectClass}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-slate-300 bg-white text-slate-500">
        <ImageIcon className="h-5 w-5" aria-hidden="true" />
      </div>
      <span className="mt-3 font-mono text-[11px] uppercase tracking-widest text-slate-500">
        {code}
      </span>
      <h3 className="mt-1 text-base font-semibold text-[#0B192C]">{title}</h3>
      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-600">{description}</p>
      <code className="mt-3 rounded-sm border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700">
        {folderHint}
      </code>
    </div>
  );
};
