import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ExternalLink, ShieldCheck } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { OptimizedPicture } from './OptimizedPicture';

export const Footer: React.FC = () => {
  const { organization } = siteContent;

  return (
    <footer className="border-t border-slate-800 bg-[#0B192C] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Identity column — Crescent Institute logo with ® symbol in footer left corner */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center rounded-sm bg-white px-4 py-2.5 shadow-xs">
              <OptimizedPicture
                avifSrc="/assets/optimized/crescent-logo.avif"
                webpSrc="/assets/optimized/crescent-logo.webp"
                fallbackSrc="/assets/branding/crescent-logo.png"
                alt="B.S. Abdur Rahman Crescent Institute of Science and Technology"
                width={352}
                height={96}
                loading="lazy"
                imgClassName="h-11 w-auto object-contain"
              />
            </div>

            <div>
              <p className="font-display text-base font-semibold text-white">{organization.name}</p>
              <p className="mt-1 text-sm text-slate-300">{organization.department}</p>
              <p className="text-sm text-slate-400">{organization.institution}</p>
              <p className="text-xs text-slate-400">{organization.location}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${organization.official_email}`}
                className="inline-flex items-center gap-2 rounded-sm border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-white hover:border-slate-500 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
                {organization.official_email}
              </a>
              <a
                href={organization.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
              >
                LinkedIn Group
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={organization.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
              >
                Instagram
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
              Section
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-white transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/join" className="hover:text-white transition-colors">
                  Join ASME
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
              Programs &amp; Archive
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/events" className="hover:text-white transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/events/industrix-2026" className="hover:text-white transition-colors">
                  INDUSTRIX 2026
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects &amp; Innovation
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="hover:text-white transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Privacy & Governance column */}
          <div className="lg:col-span-3">
            <div className="rounded-sm border border-slate-700/80 bg-[#081323] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white font-mono">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                Privacy &amp; Data Notice
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                Student member rosters, phone numbers, and personal academic details are kept private
                and are never published on this site. Only approved leadership contacts and verified
                event records appear publicly. This site uses no tracking cookies or analytics.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {organization.name} — {organization.institution}.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Department of Mechanical Engineering • Chennai
          </p>
        </div>
      </div>
    </footer>
  );
};
