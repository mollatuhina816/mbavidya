import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  MapPin, 
  Search, 
  SlidersHorizontal, 
  GraduationCap, 
  Video, 
  X, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import YoutubeIcon from './icons/YoutubeIcon';
import { useSiteData } from '../context/SiteDataContext';

export default function CollegeExplorer({ 
  searchQuery, 
  onSearchChange, 
  onOpenCounseling, 
  onOpenVideo,
  onNavigateSubpage,
  onSelectCollege
}) {
  const { colleges: collegesData } = useSiteData();
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');

  const getInitials = (name) => {
    if (!name) return 'MBA';
    const match = name.match(/\(([A-Za-z0-9]+)\)/);
    if (match) return match[1];
    const words = name.replace(/[^a-zA-Z\s]/g, '').trim().split(/\s+/);
    return words.slice(0, 3).map(w => w[0]).join('').toUpperCase() || 'MBA';
  };

  const filteredColleges = useMemo(() => {
    return collegesData.filter(college => {
      const q = (searchQuery || '').toLowerCase().trim();
      const matchesSearch = !q || 
        college.name.toLowerCase().includes(q) ||
        (college.location && college.location.toLowerCase().includes(q)) ||
        (college.programs && college.programs.toLowerCase().includes(q));

      const matchesLocation = selectedLocation === 'All' || college.location === selectedLocation;
      const matchesProgram = selectedProgram === 'All' || 
        (college.programs && college.programs.toLowerCase().includes(selectedProgram.toLowerCase()));

      return matchesSearch && matchesLocation && matchesProgram;
    }).sort((a, b) => {
      const parseLakh = (val) => {
        if (!val) return 0;
        const clean = val.replace(/[^0-9.]/g, '');
        return parseFloat(clean) || 0;
      };

      if (sortBy === 'highest-pkg') return parseLakh(b.highestPackage) - parseLakh(a.highestPackage);
      if (sortBy === 'avg-pkg') return parseLakh(b.avgPackage) - parseLakh(a.avgPackage);
      if (sortBy === 'fee-low') return parseLakh(a.fee) - parseLakh(b.fee);
      return 0;
    });
  }, [searchQuery, selectedLocation, selectedProgram, sortBy]);

  const previewColleges = filteredColleges.slice(0, 6);

  return (
    <section id="colleges" className="py-16 md:py-24 border-b border-[#CBD5E1] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDCE45]/15 border border-[#D49520]/45 text-[#8A570A] text-[11px] font-sans uppercase tracking-[0.2em] font-bold">
              <Sparkles className="w-3 h-3 text-[#D49520]" />
              ACADEMIC REPOSITORY • {collegesData.length}+ INSTITUTES
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              Curated Indian B-Schools
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Verified placement statistics, institutional accreditations, and subsidized admission rates across premier business schools.
            </p>
          </div>

          <button
            onClick={() => onNavigateSubpage('colleges-directory')}
            className="vintage-btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start md:self-auto cursor-pointer shrink-0 group"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
            <span>Explore All 64 Colleges Directory</span>
            <ArrowUpRight className="w-4 h-4 text-slate-300" />
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="vintage-card rounded-2xl p-4 mb-8 border border-[#CBD5E1] space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search college, city (e.g. Pune, Kolkata), or specialization..."
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] focus:border-slate-800 rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-black"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="md:col-span-4 flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] focus:border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="highest-pkg">Highest Package (High to Low)</option>
                <option value="avg-pkg">Average Package (High to Low)</option>
                <option value="fee-low">Total Fees (Low to High)</option>
              </select>
            </div>

          </div>

          {/* Quick City Pills */}
          <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0 font-sans text-[11px]">
              <span className="text-slate-500 uppercase mr-1 font-semibold">City:</span>
              {['All', 'Bangalore', 'Pune', 'Kolkata', 'New Delhi', 'Mumbai'].map((loc) => (
                <button
                  key={loc}
                  onClick={() => setSelectedLocation(loc)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedLocation === loc
                      ? 'bg-slate-900 text-white font-bold'
                      : 'bg-[#F1F5F9] text-slate-700 hover:text-black border border-[#CBD5E1]'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-sans text-slate-600">
              Showing {previewColleges.length} of {filteredColleges.length} Institutes
            </div>
          </div>
        </div>

        {/* Curated Colleges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewColleges.map((college, idx) => {
            const initials = getInitials(college.name);
            return (
              <div
                key={`${college.name}-${idx}`}
                className="vintage-card rounded-2xl p-5 border border-[#CBD5E1] flex flex-col justify-between group relative overflow-hidden shadow-xs hover:border-[#D49520]/60 transition-all"
              >
                {/* Real College Campus Background Image */}
                {college.campusImage && (
                  <div className="absolute inset-0 z-0 overflow-hidden rounded-2xl pointer-events-none">
                    <img
                      src={college.campusImage}
                      alt={college.name}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-white/82 backdrop-blur-[1px] transition-colors group-hover:bg-white/76" />
                  </div>
                )}

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between text-xs font-sans text-slate-500 mb-3">
                      <span className="flex items-center gap-1 text-slate-800 font-semibold bg-white/90 px-2 py-0.5 rounded border border-[#CBD5E1] shadow-xs">
                        <MapPin className="w-3 h-3 text-[#D49520]" /> {college.location || 'India'}
                      </span>
                      <div className="flex items-center gap-1">
                        {college.affiliations && college.affiliations.slice(0, 2).map((a, i) => (
                          <span key={i} className="px-1.5 py-0.5 rounded bg-white/90 text-[10px] text-slate-700 border border-[#CBD5E1] font-semibold shadow-xs">
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white border border-[#CBD5E1] p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                        {college.logoUrl && !college.logoUrl.endsWith('logo.png') ? (
                          <img
                            src={college.logoUrl}
                            alt={college.name}
                            className="max-h-full max-w-full object-contain vintage-image"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div className={`${college.logoUrl && !college.logoUrl.endsWith('logo.png') ? 'hidden' : 'flex'} w-full h-full items-center justify-center font-sans text-xs font-bold text-slate-800`}>
                          {initials}
                        </div>
                      </div>
                      <div>
                        <h3 
                          onClick={() => onSelectCollege && onSelectCollege(college)}
                          className="font-vintage text-base font-bold text-slate-950 group-hover:text-black hover:underline transition-colors line-clamp-2 cursor-pointer"
                        >
                          {college.name}
                        </h3>
                        <p className="text-xs text-slate-700 font-medium mt-0.5 truncate">
                          {college.programs || 'MBA / PGDM'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-white/90 backdrop-blur-xs border border-[#CBD5E1] text-center mb-3 shadow-xs">
                      <div>
                        <div className="text-[10px] font-sans text-slate-500 uppercase">Avg CTC</div>
                        <div className="text-xs font-bold text-slate-950">{college.avgPackage || 'N/A'}</div>
                      </div>
                      <div className="border-x border-slate-300">
                        <div className="text-[10px] font-sans text-slate-500 uppercase">Highest</div>
                        <div className="text-xs font-bold text-gold-gradient">{college.highestPackage || 'N/A'}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-sans text-slate-500 uppercase">Fees</div>
                        <div className="text-xs font-bold text-slate-950">{college.fee || 'N/A'}</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#CBD5E1]/80 flex items-center gap-2">
                    <button
                      onClick={() => onOpenCounseling({ collegeName: college.name, source: 'College Card' })}
                      className="flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary flex items-center justify-center gap-1.5 cursor-pointer shadow-xs group"
                    >
                      <Sparkles className="w-3 h-3 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
                      <span>Apply Now</span>
                    </button>
                    {college.videoUrl && (
                      <button
                        onClick={() => onOpenVideo(college.videoUrl, college.name)}
                        className="px-3 py-2 rounded-xl text-xs font-medium vintage-btn-secondary cursor-pointer hover:border-[#FF0000]/60 flex items-center justify-center gap-1 group/yt shadow-xs bg-white/90"
                        title="Watch Campus Video on YouTube"
                      >
                        <YoutubeIcon className="w-4 h-4 text-[#FF0000] group-hover/yt:scale-110 transition-transform" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Subpage Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl vintage-card border border-[#CBD5E1] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-lg">
          <div className="space-y-1">
            <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-slate-600 font-bold">
              EXPANDED INSTITUTIONAL REPOSITORY
            </span>
            <h3 className="font-vintage text-xl sm:text-2xl font-bold text-slate-950">
              Browse All 64 Verified Indian B-Schools on the Dedicated Directory Subpage
            </h3>
            <p className="text-xs text-slate-600">
              Access deep-dive cutoffs, syllabus breakdowns, hostel facilities, and direct zero/discounted application links.
            </p>
          </div>

          <button
            onClick={() => onNavigateSubpage('colleges-directory')}
            className="vintage-btn-primary px-8 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Open Colleges Subpage</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
