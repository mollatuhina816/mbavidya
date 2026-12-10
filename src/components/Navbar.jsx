import React, { useState, useEffect } from 'react';
import { 
  PhoneCall, 
  Menu, 
  X, 
  ArrowRight,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Navbar({ onOpenCounseling, onNavigateSubpage }) {
  const { settings, primaryTelHref, secondaryTelHref } = useSiteData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Colleges', href: '#colleges', subpage: 'colleges-directory' },
    { name: 'PGDM & Executive', href: '#pgdm-section', subpage: 'pgdm-executive' },
    { name: 'GD/PI Finishing', href: '#gdpi-classes', subpage: 'gd-pi-prep' },
    { name: 'Management Times', href: '#management-times', subpage: 'management-times' },
    { name: 'Teachers On Board', href: '#teachers-on-board', subpage: 'teachers-on-board' },
    { name: 'Our Pride', href: '#our-pride', subpage: 'our-pride' },
    { name: 'Global MBA', href: '#global-mba', subpage: 'global-mba' },
  ];

  return (
    <>
      {/* Top Ticker Bar in Slate Silver with Logo Gold Accents */}
      <div className="bg-[#DFE3E8] border-b border-[#CBD5E1] text-xs py-1.5 px-3 sm:px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-slate-700">
          <div className="hidden md:flex items-center gap-2 text-[11px] font-sans">
            <span className="w-2 h-2 rounded-full bg-[#FDCE45] shadow-[0_0_8px_#FDCE45] animate-pulse"></span>
            <span className="text-slate-900 uppercase tracking-wider font-bold">ADMISSIONS 2026-27</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-700">
              Subsidized Indian B-School Applications & <strong className="text-slate-950 font-semibold">Free GD/PI Cohorts</strong>
            </span>
          </div>

          <div className="w-full md:w-auto flex flex-wrap items-center justify-center md:justify-end gap-x-2 gap-y-0.5 text-[10px] sm:text-[11px] font-sans">
            <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-slate-800 font-semibold">
              <PhoneCall className="w-3 h-3 text-[#D49520] shrink-0" />
              <span className="hidden xs:inline">HELPLINE:</span>
              <a 
                href={primaryTelHref} 
                className="hover:text-black hover:underline transition-colors whitespace-nowrap"
              >
                {settings.primaryPhone}
              </a>
              <span className="text-slate-400">/</span>
              <a 
                href={secondaryTelHref} 
                className="hover:text-black hover:underline transition-colors whitespace-nowrap"
              >
                {settings.secondaryPhone}
              </a>
            </div>
            <span className="hidden lg:inline text-slate-400">|</span>
            <span className="hidden lg:inline text-slate-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D49520]"></span>
              FACULTY GUIDANCE DESK
            </span>
          </div>
        </div>
      </div>

      {/* Main Vintage Sticky Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#ECEEF2]/95 backdrop-blur-md border-b border-[#CBD5E1] py-1.5 shadow-md' 
          : 'bg-[#ECEEF2]/85 backdrop-blur-sm border-b border-[#D8DFE8] py-2'
      }`}>
        <div className="gold-divider-line absolute bottom-0 left-0 right-0 opacity-60"></div>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 lg:gap-4 xl:gap-6">
            
            {/* Brand Logo Only - Prominent Big Size */}
            <a href="#" className="flex items-center group relative flex-shrink-0" title="MBA Vidya">
              {/* Subtle Ambient Gold Radiance on Hover */}
              <div className="absolute inset-0 bg-[#FDCE45]/15 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <img 
                src="/assets/mba-vidya-logo.png" 
                alt="MBA Vidya" 
                className="h-11 sm:h-14 lg:h-15 xl:h-16 2xl:h-18 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm relative z-10"
              />
            </a>

            {/* Desktop Navigation Links - Guaranteed Single Inline Line (No Text Wrapping) */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 2xl:gap-2 text-[11px] 2xl:text-xs font-semibold uppercase tracking-wider text-slate-700 flex-nowrap">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="whitespace-nowrap px-1.5 py-1.5 xl:px-2.5 xl:py-1.5 2xl:px-3 2xl:py-2 rounded-lg hover:text-black hover:bg-white/90 transition-all relative group flex-shrink-0"
                >
                  <span className="whitespace-nowrap inline-block">{link.name}</span>
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#FDCE45] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </a>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => onOpenCounseling({ source: 'Navbar Top CTA' })}
                className="hidden sm:inline-flex items-center gap-1.5 xl:gap-2 px-3 py-1.5 xl:px-3.5 xl:py-2 2xl:px-4 rounded-xl text-[11px] xl:text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer shadow-sm group whitespace-nowrap flex-shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
                <span>Free Guidance</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white text-slate-700 hover:text-black border border-[#CBD5E1]"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#ECEEF2] border-b border-[#CBD5E1] px-4 pt-3 pb-5 space-y-3 backdrop-blur-xl animate-in slide-in-from-top duration-200 max-h-[82dvh] overflow-y-auto shadow-xl">
            <div className="grid grid-cols-1 gap-1 text-xs font-semibold uppercase tracking-wider">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-700 hover:text-black hover:bg-white transition-colors"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-[#CBD5E1] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCounseling({ source: 'Mobile Menu CTA' });
                }}
                className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer"
              >
                Book 1-on-1 Guidance Session
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={primaryTelHref}
                  className="py-2.5 px-2 rounded-xl text-center text-[11px] font-sans font-semibold text-slate-800 bg-white border border-[#CBD5E1] hover:border-[#D49520]"
                >
                  {settings.primaryPhone}
                </a>
                <a
                  href={secondaryTelHref}
                  className="py-2.5 px-2 rounded-xl text-center text-[11px] font-sans font-semibold text-slate-800 bg-white border border-[#CBD5E1] hover:border-[#D49520]"
                >
                  {settings.secondaryPhone}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
