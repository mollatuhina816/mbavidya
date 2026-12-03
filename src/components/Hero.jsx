import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  ArrowRight, 
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  PhoneCall,
  GraduationCap,
  Play,
  Pause
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

/**
 * Hero / Banner Component (.jsx)
 * Dynamic, high-visibility MBA course background with continuous horizontal sliding:
 * - 3 premier MBA course images (Boardroom, Amphitheater Lecture, Convocation) sliding continuously across the screen
 * - Background images are crystal clear, rich in color and contrast (no heavy opaque gray wash)
 * - Frosted glass vintage card containers ensure 100% readability for headline, search bar, and metrics
 * - Live search matching trigger: typing any college name or alphabet immediately opens the CollegeSearchModal
 */
export default function Hero({ 
  onOpenSearchModal,
  onOpenCounseling, 
  onNavigateSubpage 
}) {
  const { settings, primaryTelHref, secondaryTelHref, colleges } = useSiteData();
  const [localQuery, setLocalQuery] = useState('');
  const [isPaused, setIsPaused] = useState(false);

  // 3 Curated MBA Course Images (Repeated for Seamless Continuous Sliding)
  const mbaCourseImages = [
    {
      url: '/assets/banner/mba-course-boardroom.jpg',
      alt: 'MBA Executive Boardroom Strategy & Case Studies',
      title: 'Executive Boardroom Strategy & Corporate Case Studies',
      tag: 'BOARDROOM'
    },
    {
      url: '/assets/banner/mba-course-lecture.jpg',
      alt: 'Modern MBA Tiered Amphitheater & Global Analytics',
      title: 'Tiered Amphitheaters & World-Class Visiting Faculty',
      tag: 'AMPHITHEATER'
    },
    {
      url: '/assets/banner/mba-course-convocation.jpg',
      alt: 'Prestigious Indian B-School Convocation Ceremony',
      title: 'Prestigious Convocation & Leadership Milestones',
      tag: 'CONVOCATION'
    }
  ];

  const quickCities = ['Bangalore', 'Pune', 'Kolkata', 'Delhi NCR', 'Mumbai', 'PGDM', 'Executive'];

  const handleInputChange = (e) => {
    const val = e.target.value;
    setLocalQuery(val);
    if (onOpenSearchModal) {
      onOpenSearchModal(val);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onOpenSearchModal) {
      onOpenSearchModal(localQuery);
    }
  };

  const handleQuickTagClick = (tag) => {
    setLocalQuery(tag);
    if (onOpenSearchModal) {
      onOpenSearchModal(tag);
    }
  };

  return (
    <section 
      className="relative pt-5 pb-8 md:pt-8 md:pb-12 overflow-hidden border-b border-[#CBD5E1] select-none"
    >
      
      {/* ========================================================
          1. CONTINUOUS HORIZONTAL SLIDING BACKGROUND (3 IMAGES REPEATED)
             Clear, high-visibility MBA course photographs sliding smoothly!
         ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className={`h-full animate-continuous-slide ${isPaused ? 'animate-continuous-slide-paused' : ''}`}
        >
          {/* 3 Images repeated twice (6 panels total) for a mathematically seamless infinite loop */}
          {[...mbaCourseImages, ...mbaCourseImages].map((img, idx) => (
            <div 
              key={`${img.url}-${idx}`}
              className="h-full relative overflow-hidden shrink-0"
              style={{ width: '16.666667%' }}
            >
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{
                  backgroundImage: `url('${img.url}')`,
                  filter: 'brightness(0.92) contrast(1.06)'
                }}
              />
              {/* Subtle edge blend between slides */}
              <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent to-black/25 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Light Cinematic Veil (Gentle contrast without washing out the background images) */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-900/15 to-slate-950/50 pointer-events-none"></div>
      <div className="absolute inset-0 bg-slate-950/20 pointer-events-none"></div>
      <div className="absolute inset-0 vintage-grid opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
        
        {/* ========================================================
            2. TOP INSTITUTIONAL STATUS TICKER (TRANSLUCENT BADGE STRIP)
           ======================================================== */}
        <div className="px-4 py-2 rounded-2xl bg-white/92 backdrop-blur-md border border-white/70 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-700">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FDCE45] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D49520]"></span>
            </span>
            <span className="font-bold text-slate-950 tracking-wider uppercase text-[11px] flex items-center gap-1.5">
              <span>ADMISSION CYCLE 2026-2027 ACTIVE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FDCE45] hidden sm:inline-block"></span>
            </span>
            <span className="hidden sm:inline text-slate-400">•</span>
            <span className="hidden sm:inline text-slate-700">
              Direct institutional advisory for <strong className="text-slate-950">64+ verified Indian B-Schools</strong>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="hidden md:flex items-center gap-1.5 text-slate-800 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D49520]" /> 
              <span>AICTE & NBA Verified Portfolios</span>
            </span>
            <div className="text-slate-950 font-bold flex flex-wrap items-center gap-1.5">
              <PhoneCall className="w-3 h-3 text-[#D49520] shrink-0" />
              <span>Helpline:</span>
              <a
                href={primaryTelHref}
                className="hover:text-[#8A570A] hover:underline transition-colors cursor-pointer"
              >
                {settings.primaryPhone}
              </a>
              <span className="text-slate-400">/</span>
              <a
                href={secondaryTelHref}
                className="hover:text-[#8A570A] hover:underline transition-colors cursor-pointer"
              >
                {settings.secondaryPhone}
              </a>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. MAIN EDITORIAL HEADLINE & LIVE SEARCH TRIGGER CONSOLE
               (FROSTED VINTAGE GLASS CARD FOR 100% CONTRAST & LEGIBILITY)
           ======================================================== */}
        <div className="vintage-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-9 bg-white/92 backdrop-blur-md border border-white/80 shadow-2xl max-w-4xl mx-auto text-center space-y-3.5 sm:space-y-4">
          
          {/* Institutional Badge with Logo Gold Touch */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white border border-[#D49520]/45 text-slate-900 text-[9.5px] sm:text-[11px] font-mono tracking-wider sm:tracking-widest uppercase shadow-xs">
            <GraduationCap className="w-3.5 h-3.5 text-[#D49520] shrink-0" />
            <span>CENTRAL ACADEMIC ADVISORY COUNCIL • EST. 2026</span>
          </div>

          {/* Majestic Serif Headline with Gold Touch */}
          <h1 className="font-vintage text-2xl sm:text-4xl md:text-[3.25rem] font-bold text-slate-950 tracking-tight leading-[1.14]">
            Architecting India's <br className="hidden sm:inline" />
            <span className="italic text-gold-gradient font-normal">Next Generation</span> of Business Leaders.
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm md:text-base text-slate-700 max-w-2xl mx-auto font-normal leading-relaxed">
            Curated admissions for <strong className="text-slate-950 font-bold">64+ premier Indian MBA & PGDM colleges</strong> with transparent fee structures, top packages up to <strong className="text-slate-950 font-bold text-gold-gradient">₹34 LPA</strong>, 50% subsidized application vouchers, and 1-on-1 boardroom mentorship.
          </p>

          {/* Elevated Master Search Bar with Instant Live Modal Trigger */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto pt-1">
            <div 
              onClick={() => onOpenSearchModal(localQuery)}
              className="relative flex items-center bg-white border-2 border-[#CBD5E1] hover:border-[#D49520]/80 focus-within:border-[#D49520] focus-within:ring-2 focus-within:ring-[#FDCE45]/25 rounded-2xl p-1 sm:p-1.5 shadow-xl transition-all duration-300 cursor-text group"
            >
              <div className="pl-2.5 sm:pl-4 text-slate-400 group-hover:text-[#D49520] transition-colors shrink-0">
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <input
                type="text"
                value={localQuery}
                onChange={handleInputChange}
                onFocus={() => onOpenSearchModal(localQuery)}
                placeholder="Type college name or city (e.g. Praxis, Pune)..."
                className="w-full min-w-0 bg-transparent px-2.5 sm:px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm md:text-base text-slate-900 placeholder-slate-400 focus:outline-none font-sans font-medium cursor-text"
              />
              <button
                type="submit"
                className="vintage-btn-primary px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0 cursor-pointer shadow-md group"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
                <span className="hidden sm:inline">Search Colleges</span>
                <span className="sm:hidden">Search</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 hidden xs:inline sm:inline" />
              </button>
            </div>

            {/* Quick City Filters (Clicking any opens live match modal) */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3 text-[11px] font-mono text-slate-600">
              <span className="text-slate-500 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D49520]"></span>
                QUICK CITIES:
              </span>
              {quickCities.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  onClick={() => handleQuickTagClick(tag)}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-950 hover:text-white hover:border-[#D49520] text-slate-700 border border-[#CBD5E1] transition-all cursor-pointer shadow-2xs font-medium"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </form>

        </div>

        {/* ========================================================
            4. ACTION BUTTONS & MONOCHROME METRIC STRIP (FROSTED RIBBON)
           ======================================================== */}
        <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/92 backdrop-blur-md border border-white/80 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
            <button
              onClick={() => onNavigateSubpage('colleges-directory')}
              className="vintage-btn-primary px-5 sm:px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md group w-full sm:w-auto"
            >
              <Sparkles className="w-4 h-4 text-[#FDCE45] group-hover:rotate-12 transition-transform shrink-0" />
              <span>Explore All 64+ Indian Colleges</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
            </button>

            <button
              onClick={() => onOpenCounseling({ source: 'Banner Main Advisory' })}
              className="vintage-btn-secondary px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:border-[#D49520]/70 w-full sm:w-auto"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D49520] shrink-0" />
              <span>Book Free Dean Advisory</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-700 shrink-0" />
            </button>
          </div>

          {/* Live Metric Ribbon with Subtle Gold Touch */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center sm:text-left w-full lg:w-auto pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200/80">
            <div>
              <div className="text-xl sm:text-2xl font-metric font-extrabold text-slate-950 tracking-tight">64+</div>
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Indian B-Schools</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-metric font-extrabold text-gold-gradient tracking-tight">₹34 LPA</div>
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Highest CTC</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-metric font-extrabold text-gold-gradient tracking-tight">50%</div>
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Form Fee Subsidy</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-metric font-extrabold text-slate-950 tracking-tight">98.4%</div>
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Convert Ratio</div>
            </div>
          </div>

        </div>

        {/* ========================================================
            5. CONTINUOUS SLIDING BACKGROUND CONTROLLER & TOUR TICKER
           ======================================================== */}
        <div className="px-4 py-2 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/20 text-white flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono shadow-lg">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FDCE45] animate-pulse"></span>
            <span className="text-[#FDCE45] uppercase font-bold tracking-wider">
              CONTINUOUS LIVE TOUR:
            </span>
            <span className="text-slate-200">
              Boardroom Strategy • Tiered Amphitheaters • Convocation Celebration
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/30 text-white border border-white/20 flex items-center gap-1.5 cursor-pointer transition-all"
              title={isPaused ? 'Resume Background Motion' : 'Pause Background Motion'}
            >
              {isPaused ? <Play className="w-3 h-3 text-[#FDCE45]" /> : <Pause className="w-3 h-3 text-[#FDCE45]" />}
              <span>{isPaused ? 'Resume Motion' : 'Pause Motion'}</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
