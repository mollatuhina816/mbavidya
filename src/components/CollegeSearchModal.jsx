import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  MapPin, 
  TrendingUp, 
  Award, 
  ArrowRight, 
  GraduationCap, 
  Building2,
  Sparkles
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

/**
 * CollegeSearchModal Component (.jsx)
 * Opens when the user types any college name or alphabet:
 * - Shows live matched colleges matching the alphabet/query across all dynamic Indian institutions
 * - Displays logos, locations, packages, fees, and subsidized vouchers
 * - Clicking any matched college immediately opens its full College Details Page
 */
export default function CollegeSearchModal({ 
  isOpen, 
  onClose, 
  searchTerm, 
  onSearchTermChange, 
  onSelectCollege 
}) {
  const { colleges: collegesData, settings, primaryTelHref, secondaryTelHref } = useSiteData();
  const [activeFilter, setActiveFilter] = useState('All');
  const inputRef = useRef(null);

  // Auto-focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 50);
    }
  }, [isOpen]);

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Filter colleges based on user query and active city filter
  const q = (searchTerm || '').toLowerCase().trim();
  const matchedColleges = collegesData.filter((c) => {
    // City filter match
    if (activeFilter !== 'All') {
      const cityMatch = c.location && c.location.toLowerCase().includes(activeFilter.toLowerCase());
      const programMatch = c.programs && c.programs.toLowerCase().includes(activeFilter.toLowerCase());
      if (!cityMatch && !programMatch) return false;
    }

    // Query match
    if (!q) return true;
    const nameMatch = c.name && c.name.toLowerCase().includes(q);
    const locMatch = c.location && c.location.toLowerCase().includes(q);
    const progMatch = c.programs && c.programs.toLowerCase().includes(q);
    const affMatch = c.affiliations && c.affiliations.some(a => a.toLowerCase().includes(q));

    return nameMatch || locMatch || progMatch || affMatch;
  });

  const filterTabs = ['All', 'Bangalore', 'Pune', 'Kolkata', 'Delhi NCR', 'Mumbai', 'PGDM'];

  const handleCollegeClick = (college) => {
    onClose();
    if (onSelectCollege) {
      onSelectCollege(college);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center p-2.5 sm:p-6 md:p-10 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl border-2 border-[#CBD5E1] shadow-2xl overflow-hidden my-auto animate-in zoom-in-95 duration-200 flex flex-col max-h-[90dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* ========================================================
            MODAL HEADER: SEARCH INPUT WITH LIVE MATCH FEEDBACK
           ======================================================== */}
        <div className="p-4 sm:p-6 border-b border-[#E2E8F0] bg-slate-50/80">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-slate-800">
                LIVE COLLEGE MATCH FINDER • 64+ INDIAN B-SCHOOLS
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-200 hover:bg-slate-900 hover:text-white text-slate-700 transition-colors cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search Input Bar */}
          <div className="relative flex items-center bg-white border-2 border-[#CBD5E1] hover:border-[#D49520]/70 focus-within:border-[#D49520] focus-within:ring-2 focus-within:ring-[#FDCE45]/25 rounded-2xl p-1.5 shadow-sm transition-all group">
            <div className="pl-3.5 text-slate-400 group-focus-within:text-[#D49520] transition-colors">
              <Search className="w-5 h-5 text-slate-700 group-focus-within:text-[#D49520]" />
            </div>
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchTermChange(e.target.value)}
              placeholder="Type any alphabet or college name (e.g. Praxis, BIMTECH, Pune, Amity)..."
              className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none font-sans font-medium"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => onSearchTermChange('')}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 mr-2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-3 text-[11px] font-sans no-scrollbar">
            <span className="text-slate-400 font-bold shrink-0 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D49520]"></span>
              FILTER:
            </span>
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer shrink-0 ${
                  activeFilter === tab
                    ? 'bg-slate-900 text-white font-bold border border-[#D49520]/60 shadow-xs'
                    : 'bg-white text-slate-700 border border-[#CBD5E1] hover:bg-slate-100 hover:border-[#D49520]/50'
                }`}
              >
                {tab === 'All' ? 'All (64)' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================
            MATCHED RESULTS COUNT STRIP
           ======================================================== */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-100 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-1.5 text-xs font-sans text-slate-600">
          <span>
            {matchedColleges.length > 0 ? (
              <>Showing <strong>{matchedColleges.length}</strong> institutions matching {searchTerm ? `"${searchTerm}"` : 'all'}</>
            ) : (
              <>No institutions matched your query</>
            )}
          </span>
          <span className="text-[11px] text-slate-500">
            Click any college to view full details page
          </span>
        </div>

        {/* ========================================================
            MATCHED COLLEGES LIST (SCROLLABLE)
           ======================================================== */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5 divide-y divide-slate-100">
          {matchedColleges.length > 0 ? (
            matchedColleges.map((college, idx) => (
              <div
                key={idx}
                onClick={() => handleCollegeClick(college)}
                className="pt-3.5 first:pt-0 group p-3.5 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer border border-transparent hover:border-[#D49520]/45 hover:shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                {/* College Info with Logo */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#CBD5E1] p-2 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 group-hover:border-[#D49520]/60 transition-all">
                    <img 
                      src={college.logoUrl || `/assets/colleges/${college.name.replace(/[,/]/g, '')}.jpg`}
                      alt={college.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => { e.target.src = '/assets/mba-vidya-logo.png'; }}
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-[10px] font-sans font-bold uppercase">
                        {college.location}
                      </span>
                      {college.affiliations && college.affiliations.map((aff, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-sans font-bold uppercase">
                          {aff}
                        </span>
                      ))}
                      <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-500/15 via-[#FDCE45]/20 to-amber-500/15 text-[#8A570A] border border-[#D49520]/45 text-[10px] font-sans font-bold uppercase flex items-center gap-1 shadow-2xs">
                        <Sparkles className="w-2.5 h-2.5 text-[#D49520]" />
                        50% Form Voucher
                      </span>
                    </div>

                    <h4 className="font-vintage text-base sm:text-lg font-bold text-slate-950 group-hover:text-black group-hover:underline decoration-1 underline-offset-2 transition-colors">
                      {college.name}
                    </h4>

                    <p className="text-xs text-slate-500">
                      Programs: {college.programs || 'PGDM / MBA (2-Year Flagship)'}
                    </p>
                  </div>
                </div>

                {/* Key CTC & Action Pill */}
                <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <div className="text-[10px] font-sans text-slate-500 uppercase">Highest CTC</div>
                    <div className="text-sm font-metric font-extrabold text-slate-950 tracking-tight">
                      {college.highestPackage || '₹17.60 LPA'}
                    </div>
                    <div className="text-[10px] text-emerald-700 font-bold">
                      Avg: {college.avgPackage || '₹9.08 LPA'}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-black group-hover:translate-x-1 transition-all pl-2">
                    <span className="hidden md:inline">Open Details</span>
                    <div className="w-8 h-8 rounded-full bg-slate-950 text-white flex items-center justify-center shadow-sm group-hover:bg-slate-800">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="font-vintage text-lg font-bold text-slate-800">No institutions matched "{searchTerm}"</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Try searching by metro city like <strong>Pune</strong>, <strong>Bangalore</strong>, <strong>Kolkata</strong>, or institution initials like <strong>Praxis</strong>, <strong>BIMTECH</strong>, <strong>Amity</strong>.
              </p>
              <button
                type="button"
                onClick={() => onSearchTermChange('')}
                className="vintage-btn-secondary px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* ========================================================
            MODAL FOOTER HELPLINE STRIP
           ======================================================== */}
        <div className="p-4 bg-slate-50 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Need help choosing? Connect with our Senior Deans for free 1-on-1 counseling.</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 font-bold font-sans text-[11px] text-slate-950">
            <span>HELPLINE:</span>
            <a href={primaryTelHref} className="hover:text-[#8A570A] hover:underline">
              {settings.primaryPhone}
            </a>
            <span className="text-slate-400">/</span>
            <a href={secondaryTelHref} className="hover:text-[#8A570A] hover:underline">
              {settings.secondaryPhone}
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
