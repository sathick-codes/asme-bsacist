import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ExternalLink } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { OptimizedPicture } from './OptimizedPicture';
import { navLinks } from '../data/navigation';

export const Footer: React.FC = () => {
  const { organization } = siteContent;

  return (
    <footer className="border-t border-slate-800 bg-[#0B192C] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Crescent identity, bottom-left of the page */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="https://crescent.education/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-sm bg-white px-4 py-3"
              aria-label="B.S. Abdur Rahman Crescent Institute of Science and Technology"
            >
              <OptimizedPicture
                avifSrc="/assets/optimized/crescent-logo.avif"
                webpSrc="/assets/optimized/crescent-logo.webp"
                fallbackSrc="/assets/branding/crescent-logo.png"
                alt="B.S. Abdur Rahman Crescent Institute of Science and Technology"
                width={352}
                height={96}
                imgClassName="h-12 w-auto object-contain"
              />
            </a>
            <div>
              <p className="font-display text-base font-semibold text-white">{organization.name}</p>
              <p className="mt-1 text-sm text-slate-300">{organization.department}</p>
              <p className="text-sm text-slate-400">{organization.institution}</p>
              <p className="text-xs text-slate-400">{organization.location}</p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-white">Get in touch</h3>
            <div className="mt-4 flex flex-col items-start gap-2.5">
              <a
                href={`mailto:${organization.official_email}`}
                className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                {organization.official_email}
              </a>
              <a
                href={organization.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors"
              >
                LinkedIn group <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={organization.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors"
              >
                Instagram <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-slate-400">
              Member phone numbers, roll numbers and personal details are never published on this site. It uses no
              tracking cookies or analytics.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-400">
          &copy; 2026 {organization.name}, {organization.institution}.
        </div>
      </div>
    </footer>
  );
};
