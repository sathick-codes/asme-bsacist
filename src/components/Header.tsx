import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { OptimizedPicture } from './OptimizedPicture';

const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/team', label: 'Leadership' },
  { to: '/events', label: 'Events' },
  { to: '/projects', label: 'Projects' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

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
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
          aria-label="ASME BSACIST Student Section — Home"
        >
          <OptimizedPicture
            avifSrc="/assets/optimized/asme-bsacist-logo.avif"
            webpSrc="/assets/optimized/asme-bsacist-logo.webp"
            fallbackSrc="/assets/events/industrix/industrix poster (2).png"
            alt="ASME BSACIST Student Section logo"
            width={318}
            height={231}
            loading="eager"
            decoding="sync"
            imgClassName="h-11 w-auto object-contain"
          />
          <div className="hidden sm:block border-l border-slate-200 pl-3">
            <span className="block font-display text-sm font-bold tracking-tight text-[#0B192C]">
              ASME BSACIST
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Student Section
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-100 text-[#0B192C] font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B192C]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Primary header CTAs */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link
            to="/events"
            className="rounded-sm border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B192C] hover:border-[#0B192C] hover:bg-slate-50 transition-colors"
          >
            Explore Events
          </Link>
          <Link
            to="/join"
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#0B192C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#10243E] transition-colors"
          >
            Join the Section
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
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

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-4 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-sm px-3 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-slate-100 text-[#0B192C] font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              Home
            </NavLink>
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-sm px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-slate-100 text-[#0B192C] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
            <Link
              to="/events"
              className="flex items-center justify-center rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-[#0B192C]"
            >
              Explore Events
            </Link>
            <Link
              to="/join"
              className="flex items-center justify-center gap-1 rounded-sm bg-[#0B192C] px-3 py-2.5 text-xs font-semibold text-white"
            >
              Join the Section
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
};
