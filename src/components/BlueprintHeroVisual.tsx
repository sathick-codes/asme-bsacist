import React from 'react';

/**
 * Precision CAD/blueprint technical schematic SVG for the hero.
 * Serves as an authentic engineering visual when no approved team/event photo is active.
 */
export const BlueprintHeroVisual: React.FC = () => {
  return (
    <div
      className="relative overflow-hidden rounded-sm border border-slate-700/80 bg-[#081323] p-5 sm:p-6 shadow-xl"
      aria-label="Technical engineering CAD schematic illustration"
    >
      {/* Corner registration ticks */}
      <div className="flex items-center justify-between border-b border-slate-700/70 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-[#C8102E]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-slate-300">
            DWG // ASME-BSACIST-SEC-01
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400 tabular-nums">
          SCALE 1:1 • CHENNAI
        </span>
      </div>

      <svg
        viewBox="0 0 460 320"
        className="w-full h-auto text-slate-300"
        role="img"
        aria-labelledby="blueprint-title"
      >
        <title id="blueprint-title">
          Orthographic mechanical engineering turbine and gear assembly schematic
        </title>
        <defs>
          <pattern id="smallGrid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.10)" strokeWidth="0.6" />
          </pattern>
          <pattern id="majorGrid" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill="url(#smallGrid)" />
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(148,163,184,0.22)" strokeWidth="0.8" />
          </pattern>
        </defs>

        <rect width="460" height="320" fill="url(#majorGrid)" />

        {/* Centerlines */}
        <line x1="20" y1="160" x2="440" y2="160" stroke="#38BDF8" strokeWidth="0.7" strokeDasharray="8 4 2 4" opacity="0.55" />
        <line x1="210" y1="20" x2="210" y2="300" stroke="#38BDF8" strokeWidth="0.7" strokeDasharray="8 4 2 4" opacity="0.55" />

        {/* Primary concentric rotor assembly */}
        <circle cx="210" cy="160" r="108" fill="none" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 3" />
        <circle cx="210" cy="160" r="88" fill="none" stroke="#E2E8F0" strokeWidth="1.6" />
        <circle cx="210" cy="160" r="64" fill="none" stroke="#60A5FA" strokeWidth="1.1" />
        <circle cx="210" cy="160" r="34" fill="none" stroke="#E2E8F0" strokeWidth="1.5" />
        <circle cx="210" cy="160" r="12" fill="#0B192C" stroke="#C8102E" strokeWidth="1.8" />

        {/* Radial gear teeth / stator vanes */}
        {Array.from({ length: 16 }).map((_, idx) => {
          const angle = (idx * 360) / 16;
          return (
            <g key={idx} transform={`rotate(${angle} 210 160)`}>
              <line x1="210" y1="72" x2="210" y2="54" stroke="#E2E8F0" strokeWidth="1.4" />
              <line x1="205" y1="54" x2="215" y2="54" stroke="#E2E8F0" strokeWidth="1.2" />
              <line x1="210" y1="96" x2="210" y2="126" stroke="#64748B" strokeWidth="0.9" />
            </g>
          );
        })}

        {/* Bolt hole circle */}
        {Array.from({ length: 6 }).map((_, idx) => {
          const rad = ((idx * 60 + 30) * Math.PI) / 180;
          const cx = 210 + 49 * Math.cos(rad);
          const cy = 160 + 49 * Math.sin(rad);
          return <circle key={idx} cx={cx} cy={cy} r="5.5" fill="none" stroke="#94A3B8" strokeWidth="1.2" />;
        })}

        {/* Dimension callouts */}
        <line x1="335" y1="72" x2="395" y2="72" stroke="#94A3B8" strokeWidth="0.9" />
        <line x1="335" y1="248" x2="395" y2="248" stroke="#94A3B8" strokeWidth="0.9" />
        <line x1="382" y1="72" x2="382" y2="248" stroke="#C8102E" strokeWidth="1" />
        <polygon points="382,72 379,80 385,80" fill="#C8102E" />
        <polygon points="382,248 379,240 385,240" fill="#C8102E" />
        <rect x="352" y="148" width="60" height="22" fill="#081323" stroke="#334155" strokeWidth="0.8" />
        <text x="382" y="163" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Ø176.0
        </text>

        {/* Leader line */}
        <polyline points="210,160 120,66 56,66" fill="none" stroke="#38BDF8" strokeWidth="1" />
        <circle cx="210" cy="160" r="2.5" fill="#C8102E" />
        <text x="24" y="58" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          DATUM A • SHAFT
        </text>

        {/* Tolerance box bottom-left */}
        <g transform="translate(18, 266)">
          <rect width="142" height="34" fill="#0B192C" stroke="#475569" strokeWidth="0.9" />
          <line x1="48" y1="0" x2="48" y2="34" stroke="#475569" strokeWidth="0.9" />
          <text x="24" y="21" textAnchor="middle" fill="#C8102E" fontSize="10" fontFamily="JetBrains Mono, monospace">
            ASME
          </text>
          <text x="95" y="14" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            GD&amp;T Y14.5
          </text>
          <text x="95" y="26" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">
            ±0.02 mm
          </text>
        </g>
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-700/70 pt-3 text-[11px] font-mono text-slate-300">
        <div>
          <span className="block text-slate-500">SECTION</span>
          <span>BSACIST</span>
        </div>
        <div>
          <span className="block text-slate-500">DEPARTMENT</span>
          <span>MECH ENGG</span>
        </div>
        <div>
          <span className="block text-slate-500">STATUS</span>
          <span className="text-emerald-400">ACTIVE</span>
        </div>
      </div>
    </div>
  );
};
