import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { OptimizedPicture } from './OptimizedPicture';
import { navLinks } from '../data/navigation';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `relative px-3 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:transition-colors ${
    isActive
      ? 'text-[#0B192C] after:bg-[#C8102E]'
      : 'text-slate-600 after:bg-transparent hover:text-[#0B192C]'
  }`;

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center rounded-sm py-1"
          aria-label="ASME BSACIST Student Section, home"
        >
          <OptimizedPicture
            avifSrc="/assets/optimized/asme-nav-logo.avif"
            webpSrc="/assets/optimized/asme-nav-logo.webp"
            fallbackSrc="/assets/branding/ASME-BSACIST 1x1.jpg"
            alt="ASME BSACIST Student Section"
            width={219}
            height={160}
            loading="eager"
            decoding="sync"
            imgClassName="h-[58px] w-auto object-contain"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center">
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden items-center justify-center rounded-sm border border-slate-200 p-2 text-[#0B192C] hover:bg-slate-50"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen ? (
        <div id="mobile-nav-drawer" className="lg:hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `border-l-2 px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'border-[#C8102E] bg-slate-50 text-[#0B192C]'
                      : 'border-transparent text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
};
