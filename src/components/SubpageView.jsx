import React, { useState, useMemo, useEffect } from 'react';
import { 
  ArrowLeft, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Search,
  X,
  RotateCcw,
  MapPin,
  Check,
  SlidersHorizontal,
  LayoutGrid,
  List,
  GraduationCap,
  IndianRupee,
  TrendingUp,
  Award,
  Filter,
  PhoneCall
} from 'lucide-react';
import YoutubeIcon from './icons/YoutubeIcon';
import CollegeCompareModal from './CollegeCompareModal';
import { useSiteData } from '../context/SiteDataContext';

function parsePackageValue(val) {
  if (!val) return 0;
  const lakhMatch = val.match(/([0-9.]+)\s*(?:lakh|lpa)/i);
  if (lakhMatch) return parseFloat(lakhMatch[1]) * 100000;
  const clean = val.replace(/[^0-9.]/g, '');
  return parseFloat(clean) || 0;
}

function parseFeeValue(val) {
  if (!val) return 0;
  const lakhMatch = val.match(/([0-9.]+)\s*lakh/i);
  if (lakhMatch) return parseFloat(lakhMatch[1]);
  const clean = val.replace(/[^0-9.]/g, '');
  return parseFloat(clean) || 0;
}

function getInitials(name) {
  if (!name) return 'MBA';
  const match = name.match(/\(([A-Za-z0-9]+)\)/);
  if (match) return match[1];
  const words = name.replace(/[^a-zA-Z\s]/g, '').trim().split(/\s+/);
  return words.slice(0, 3).map(w => w[0]).join('').toUpperCase() || 'MBA';
}

function CollegesDirectorySubpage({ onSelectCollege, onOpenCounseling, onOpenVideo }) {
  const { colleges: collegesData } = useSiteData();
  // Search & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'ledger'

  // Comprehensive Filters
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState('All');
  const [selectedFeeBudget, setSelectedFeeBudget] = useState('All');
  const [selectedAvgPackage, setSelectedAvgPackage] = useState('All');
  const [selectedApproval, setSelectedApproval] = useState('All');

  // Comparison State
  const [compareList, setCompareList] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  // Toggle compare handler
  const toggleCompare = (college) => {
    const isAlreadySelected = compareList.some((c) => c.name === college.name);
    if (isAlreadySelected) {
      setCompareList(compareList.filter((c) => c.name !== college.name));
    } else {
      if (compareList.length >= 4) {
        alert('You can compare up to 4 business schools simultaneously.');
        return;
      }
      setCompareList([...compareList, college]);
    }
  };

  const removeCompareCollege = (collegeName) => {
    setCompareList(compareList.filter((c) => c.name !== collegeName));
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedLocation('All');
    setSelectedProgram('All');
    setSelectedFeeBudget('All');
    setSelectedAvgPackage('All');
    setSelectedApproval('All');
    setSortBy('recommended');
    setCurrentPage(1);
  };

  // Filter & Sort Pipeline
  const filteredColleges = useMemo(() => {
    let list = collegesData.filter((c) => {
      // 1. Search Query
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q ||
        c.name.toLowerCase().includes(q) ||
        (c.location && c.location.toLowerCase().includes(q)) ||
        (c.programs && c.programs.toLowerCase().includes(q));

      // 2. Location Filter
      let matchesLocation = true;
      if (selectedLocation !== 'All') {
        if (selectedLocation === 'New Delhi') {
          matchesLocation = c.location && c.location.toLowerCase().includes('delhi');
        } else if (selectedLocation === 'Mumbai') {
          matchesLocation = c.location && c.location.toLowerCase().includes('mumbai');
        } else {
          matchesLocation = c.location && c.location.toLowerCase().includes(selectedLocation.toLowerCase());
        }
      }

      // 3. Program Filter
      let matchesProgram = true;
      if (selectedProgram !== 'All') {
        matchesProgram = c.programs && c.programs.toLowerCase().includes(selectedProgram.toLowerCase());
      }

      // 4. Course Fee (Budget) Filter
      let matchesFee = true;
      if (selectedFeeBudget !== 'All') {
        const fee = parseFeeValue(c.fee);
        if (selectedFeeBudget === 'under-8') {
          matchesFee = fee > 0 && fee < 8;
        } else if (selectedFeeBudget === '8-12') {
          matchesFee = fee >= 8 && fee <= 12;
        } else if (selectedFeeBudget === '12-16') {
          matchesFee = fee > 12 && fee <= 16;
        } else if (selectedFeeBudget === 'above-16') {
          matchesFee = fee > 16;
        }
      }

      // 5. Average Package Filter
      let matchesPackage = true;
      if (selectedAvgPackage !== 'All') {
        const pkgLpa = parsePackageValue(c.avgPackage) / 100000;
        if (selectedAvgPackage === '12-plus') {
          matchesPackage = pkgLpa >= 12;
        } else if (selectedAvgPackage === '9-plus') {
          matchesPackage = pkgLpa >= 9;
        } else if (selectedAvgPackage === '7-plus') {
          matchesPackage = pkgLpa >= 7;
        } else if (selectedAvgPackage === '5-plus') {
          matchesPackage = pkgLpa >= 5;
        }
      }

      // 6. Approvals Filter
      let matchesApproval = true;
      if (selectedApproval !== 'All') {
        matchesApproval = c.affiliations && c.affiliations.some((aff) =>
          aff.toLowerCase().includes(selectedApproval.toLowerCase())
        );
      }

      return matchesSearch && matchesLocation && matchesProgram && matchesFee && matchesPackage && matchesApproval;
    });

    // Sorting
    if (sortBy === 'highest-pkg') {
      return [...list].sort((a, b) => parsePackageValue(b.highestPackage) - parsePackageValue(a.highestPackage));
    }
    if (sortBy === 'avg-pkg') {
      return [...list].sort((a, b) => parsePackageValue(b.avgPackage) - parsePackageValue(a.avgPackage));
    }
    if (sortBy === 'fee-low') {
      return [...list].sort((a, b) => parseFeeValue(a.fee) - parseFeeValue(b.fee));
    }
    if (sortBy === 'fee-high') {
      return [...list].sort((a, b) => parseFeeValue(b.fee) - parseFeeValue(a.fee));
    }
    if (sortBy === 'name-az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [searchQuery, selectedLocation, selectedProgram, selectedFeeBudget, selectedAvgPackage, selectedApproval, sortBy]);

  // Pagination Configuration (10 colleges per page)
  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 whenever filters, search, or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedLocation, selectedProgram, selectedFeeBudget, selectedAvgPackage, selectedApproval, sortBy]);

  const totalPages = Math.ceil(filteredColleges.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedColleges = filteredColleges.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const activeFiltersCount = [
    selectedLocation !== 'All',
    selectedProgram !== 'All',
    selectedFeeBudget !== 'All',
    selectedAvgPackage !== 'All',
    selectedApproval !== 'All',
    searchQuery.trim().length > 0
  ].filter(Boolean).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* 1. ATRIUM HERO & LIVE KPI RIBBON */}
      <div className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-8 border border-slate-300 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FDCE45]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDCE45]/20 border border-[#D49520]/40 text-[#8A570A] text-xs font-sans font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#D49520] animate-ping" />
              EXECUTIVE REPOSITORY • 64 PREMIER INSTITUTIONS
            </div>
            <h1 className="font-vintage text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
              All 64 Verified Indian Business Schools Directory
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore verified fee schedules, certified placement CTC statistics, interactive multi-college comparisons, and direct admissions counseling.
            </p>
          </div>

          {/* Quick KPI Stat Pods */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-xs">
              <div className="font-vintage text-2xl font-bold text-slate-950">{filteredColleges.length}</div>
              <div className="text-[10px] font-sans text-slate-500 uppercase font-semibold">Institutes Found</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-xs">
              <div className="font-vintage text-2xl font-bold text-[#B87A14]">₹34.0 LPA</div>
              <div className="text-[10px] font-sans text-slate-500 uppercase font-semibold">Peak Package</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-xs">
              <div className="font-vintage text-2xl font-bold text-emerald-600">100%</div>
              <div className="text-[10px] font-sans text-slate-500 uppercase font-semibold">Verified Convert</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-xs">
              <div className="font-vintage text-2xl font-bold text-[#8A570A]">BATCH</div>
              <div className="text-[10px] font-sans text-slate-500 uppercase font-semibold">2027-28 Active</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. HORIZONTAL MODULAR CONTROL HUB (INTERACTIVE COMMAND CENTER) */}
      <div className="rounded-3xl bg-white border border-slate-300 p-5 shadow-xl space-y-4">
        
        {/* Tier 1: Search, Sort & View Mode */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          
          {/* Search box with focus highlight */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by college name, city (e.g. Pune, Bangalore), or program..."
              className="w-full bg-slate-50 border border-slate-300 focus:border-[#D49520] focus:ring-2 focus:ring-[#FDCE45]/30 rounded-2xl pl-11 pr-10 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 focus:border-[#D49520] rounded-2xl px-4 py-3 text-xs text-slate-800 focus:outline-none cursor-pointer transition-colors shadow-inner"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="highest-pkg">Highest Package (High to Low)</option>
              <option value="avg-pkg">Average Package (High to Low)</option>
              <option value="fee-low">Course Fee (Low to High)</option>
              <option value="fee-high">Course Fee (High to Low)</option>
              <option value="name-az">College Name (A to Z)</option>
            </select>
          </div>

          {/* View Mode & Reset Controls */}
          <div className="md:col-span-3 flex flex-wrap items-center justify-between md:justify-end gap-2">
            <div className="flex items-center p-1 rounded-2xl bg-slate-100 border border-slate-300">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-xl text-xs font-sans font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#FDCE45] text-slate-950 font-bold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Deck</span>
              </button>
              <button
                onClick={() => setViewMode('ledger')}
                className={`px-3 py-1.5 rounded-xl text-xs font-sans font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'ledger'
                    ? 'bg-[#FDCE45] text-slate-950 font-bold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Ledger</span>
              </button>
            </div>

            {activeFiltersCount > 0 && (
              <button
                onClick={resetAllFilters}
                className="px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 text-xs font-sans flex items-center gap-1.5 transition-colors cursor-pointer group"
                title="Reset all filters"
              >
                <RotateCcw className="w-3.5 h-3.5 group-hover:-rotate-90 transition-transform text-slate-500" />
                <span>Reset</span>
              </button>
            )}
          </div>

        </div>

        {/* Tier 2: Interactive Filter Clusters */}
        <div className="pt-3 border-t border-slate-200 space-y-3 text-xs">
          
          {/* Location Hub Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <span className="text-[11px] font-sans text-slate-500 font-bold uppercase tracking-wider shrink-0 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#D49520]" />
              Hub:
            </span>
            {[
              { label: 'All Hubs', value: 'All' },
              { label: 'Bangalore', value: 'Bangalore' },
              { label: 'Pune', value: 'Pune' },
              { label: 'Kolkata', value: 'Kolkata' },
              { label: 'New Delhi / NCR', value: 'New Delhi' },
              { label: 'Mumbai', value: 'Mumbai' },
              { label: 'Greater Noida', value: 'Greater Noida' },
              { label: 'Hyderabad', value: 'Hyderabad' },
              { label: 'Ahmedabad', value: 'Ahmedabad' },
              { label: 'Dehradun', value: 'Dehradun' }
            ].map((loc) => (
              <button
                key={loc.value}
                onClick={() => setSelectedLocation(loc.value)}
                className={`px-3 py-1.5 rounded-xl font-sans text-xs whitespace-nowrap transition-all cursor-pointer border ${
                  selectedLocation === loc.value
                    ? 'bg-[#FDCE45] text-slate-950 font-bold border-[#D49520] shadow-sm'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {loc.label}
              </button>
            ))}
          </div>

          {/* Secondary Filter Chips Row: Program, Budget, CTC, Approvals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
            
            {/* Program Dropdown Pill */}
            <div className="flex items-center justify-between sm:justify-start gap-1.5 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 lg:px-2.5 lg:py-1">
              <div className="flex items-center gap-1.5 shrink-0">
                <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-[11px] font-sans text-slate-500 uppercase">Degree:</span>
              </div>
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="bg-transparent text-xs text-slate-800 focus:outline-none cursor-pointer font-semibold min-w-0 flex-1 lg:flex-none text-right lg:text-left"
              >
                <option value="All">All Degrees</option>
                <option value="PGDM">PGDM Track</option>
                <option value="MBA">MBA Flagship</option>
              </select>
            </div>

            {/* Course Fee Budget Dropdown Pill */}
            <div className="flex items-center justify-between sm:justify-start gap-1.5 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 lg:px-2.5 lg:py-1">
              <div className="flex items-center gap-1.5 shrink-0">
                <IndianRupee className="w-3.5 h-3.5 text-[#D49520]" />
                <span className="text-[11px] font-sans text-slate-500 uppercase">Budget:</span>
              </div>
              <select
                value={selectedFeeBudget}
                onChange={(e) => setSelectedFeeBudget(e.target.value)}
                className="bg-transparent text-xs text-slate-800 focus:outline-none cursor-pointer font-semibold min-w-0 flex-1 lg:flex-none text-right lg:text-left"
              >
                <option value="All">All Budgets</option>
                <option value="under-8">Under ₹8 Lakh</option>
                <option value="8-12">₹8 - ₹12 Lakh</option>
                <option value="12-16">₹12 - ₹16 Lakh</option>
                <option value="above-16">Above ₹16 Lakh</option>
              </select>
            </div>

            {/* Average Package Dropdown Pill */}
            <div className="flex items-center justify-between sm:justify-start gap-1.5 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 lg:px-2.5 lg:py-1">
              <div className="flex items-center gap-1.5 shrink-0">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-[11px] font-sans text-slate-500 uppercase">Placement:</span>
              </div>
              <select
                value={selectedAvgPackage}
                onChange={(e) => setSelectedAvgPackage(e.target.value)}
                className="bg-transparent text-xs text-slate-800 focus:outline-none cursor-pointer font-semibold min-w-0 flex-1 lg:flex-none text-right lg:text-left"
              >
                <option value="All">All Packages</option>
                <option value="12-plus">12+ LPA Avg</option>
                <option value="9-plus">9+ LPA Avg</option>
                <option value="7-plus">7+ LPA Avg</option>
                <option value="5-plus">5+ LPA Avg</option>
              </select>
            </div>

            {/* Approvals Dropdown Pill */}
            <div className="flex items-center justify-between sm:justify-start gap-1.5 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 lg:px-2.5 lg:py-1">
              <div className="flex items-center gap-1.5 shrink-0">
                <Award className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[11px] font-sans text-slate-500 uppercase">Approval:</span>
              </div>
              <select
                value={selectedApproval}
                onChange={(e) => setSelectedApproval(e.target.value)}
                className="bg-transparent text-xs text-slate-800 focus:outline-none cursor-pointer font-semibold min-w-0 flex-1 lg:flex-none text-right lg:text-left"
              >
                <option value="All">All Accreditations</option>
                <option value="AICTE">AICTE Approved</option>
                <option value="NBA">NBA Accredited</option>
                <option value="NAAC">NAAC Accredited</option>
                <option value="UGC">UGC Recognized</option>
              </select>
            </div>

            {/* Comparison Quick Badge */}
            {compareList.length > 0 && (
              <button
                onClick={() => setIsCompareModalOpen(true)}
                className="sm:col-span-2 lg:ml-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 lg:py-1 rounded-xl bg-[#FDCE45]/20 border border-[#D49520]/40 text-[#8A570A] text-xs font-sans font-bold hover:bg-[#FDCE45]/30 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-[#D49520]" />
                <span>{compareList.length} of 4 Compared (View Matrix →)</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* 3. DIRECTORY GRID / LEDGER CARDS */}
      {filteredColleges.length === 0 ? (
        <div className="rounded-3xl p-16 text-center border border-dashed border-slate-300 bg-white shadow-md space-y-4">
          <p className="text-slate-600 font-medium text-lg">
            No business schools match your current search and filter combination.
          </p>
          <button
            onClick={resetAllFilters}
            className="px-6 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider cursor-pointer inline-flex items-center gap-2 vintage-btn-primary shadow-lg"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* BESPOKE EXECUTIVE DECK GRID */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedColleges.map((c, idx) => {
            const initials = getInitials(c.name);
            const isCompared = compareList.some((col) => col.name === c.name);
            const isLastCard = idx === paginatedColleges.length - 1;
            const isSingleInLastRow = paginatedColleges.length % 3 === 1 && isLastCard;

            return (
              <div 
                key={c.id || `${c.name}-${idx}`} 
                className={`bg-white rounded-3xl border border-slate-300 hover:border-[#D49520] shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 group overflow-hidden flex flex-col justify-between relative ${
                  isSingleInLastRow ? 'lg:col-start-2' : ''
                }`}
              >
                <div>
                  {/* Top Campus Vista Window */}
                  <div className="h-48 w-full relative overflow-hidden bg-slate-100 border-b border-slate-200">
                    {c.campusImage && (
                      <img
                        src={c.campusImage}
                        alt={c.name}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

                    {/* Interactive Compare Pill pinned on top-left of photo */}
                    <button
                      type="button"
                      onClick={() => toggleCompare(c)}
                      className={`absolute top-3 left-3 z-20 px-3 py-1.5 rounded-xl text-[11px] font-bold font-sans tracking-wide flex items-center gap-1.5 cursor-pointer transition-all duration-300 shadow-md ${
                        isCompared 
                          ? 'bg-[#FDCE45] text-slate-950 ring-2 ring-[#FDCE45] font-extrabold shadow-lg' 
                          : 'bg-white/90 backdrop-blur-md text-slate-800 hover:text-black border border-slate-300 hover:border-[#D49520]'
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 rounded-md border flex items-center justify-center transition-colors ${
                        isCompared ? 'bg-slate-950 border-slate-950 text-white' : 'border-slate-400 bg-white'
                      }`}>
                        {isCompared && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                      <span>{isCompared ? 'IN COMPARE' : '+ COMPARE'}</span>
                    </button>

                    {/* Batch/Index Pill on top-right */}
                    <span className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur-md text-slate-800 border border-slate-300 text-[10px] font-sans font-bold px-2.5 py-1 rounded-xl shadow-xs">
                      #{startIndex + idx + 1}
                    </span>

                    {/* Floating Accreditation Seals at bottom-right of photo */}
                    <div className="absolute bottom-2.5 right-3 z-20 flex items-center gap-1">
                      {c.affiliations && c.affiliations.slice(0, 2).map((a, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-md text-slate-800 border border-slate-300 text-[10px] font-sans font-bold shadow-xs"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Overlapping Logo Medallion & Header */}
                  <div className="px-5 pb-2">
                    <div className="flex items-center justify-between -mt-7 mb-2 relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shadow-xl border-2 border-slate-200 flex items-center justify-center overflow-hidden shrink-0 group-hover:border-[#FDCE45] transition-colors">
                        {c.logoUrl && !c.logoUrl.endsWith('logo.png') ? (
                          <img
                            src={c.logoUrl}
                            alt={c.name}
                            className="max-h-full max-w-full object-contain"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div className={`${c.logoUrl && !c.logoUrl.endsWith('logo.png') ? 'hidden' : 'flex'} w-full h-full items-center justify-center font-sans text-xs font-bold text-slate-900`}>
                          {initials}
                        </div>
                      </div>

                      <span className="text-[10px] sm:text-[11px] font-sans font-bold text-[#8A570A] bg-[#FDCE45]/20 border border-[#D49520]/40 px-2.5 py-1 rounded-xl mt-6 truncate max-w-[165px] sm:max-w-[200px]">
                        {c.programs || 'MBA, PGDM'}
                      </span>
                    </div>

                    {/* College Title */}
                    <h3 
                      onClick={() => onSelectCollege && onSelectCollege(c)}
                      className="font-vintage text-lg font-bold text-slate-900 group-hover:text-[#B87A14] transition-colors leading-snug line-clamp-2 mt-1 cursor-pointer hover:underline"
                    >
                      {c.name}
                    </h3>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1 mb-3 font-sans">
                      <MapPin className="w-3.5 h-3.5 text-[#D49520]" />
                      <span>{c.location}</span>
                    </div>

                    {/* Placement & Fee Matrix */}
                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5 shadow-xs">
                      
                      {/* Placement Velocity Bar */}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] sm:text-xs font-sans">
                          <span className="text-slate-600">Avg CTC: <strong className="text-slate-900">{c.avgPackage || 'N/A'}</strong></span>
                          <span className="text-[#B87A14] font-bold">Peak: {c.highestPackage || 'N/A'}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-[#FDCE45] to-[#D49520] w-[75%]" />
                        </div>
                      </div>

                      {/* Course Fee Tier */}
                      <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-sans text-[11px]">Total Course Fee:</span>
                        <span className="font-sans font-bold text-slate-900 bg-white border border-slate-200 px-2.5 py-0.5 rounded-lg shadow-2xs">
                          {c.fee || 'N/A'}
                        </span>
                      </div>

                    </div>

                  </div>
                </div>

                {/* Card Action Suite */}
                <div className="p-4 sm:p-5 pt-2 border-t border-slate-100 flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <button
                    onClick={() => onSelectCollege ? onSelectCollege(c) : onOpenCounseling({ collegeName: c.name, source: 'Deck Card' })}
                    className="flex-1 min-w-[130px] py-2.5 px-2.5 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider vintage-btn-primary flex items-center justify-center gap-1.5 cursor-pointer shadow-md group/btn whitespace-nowrap"
                  >
                    <Sparkles className="w-3 h-3 text-[#FDCE45] group-hover/btn:rotate-12 transition-transform shrink-0" />
                    <span>Explore Details</span>
                  </button>
                  <button
                    onClick={() => onOpenCounseling({ collegeName: c.name, source: 'Deck Apply' })}
                    className="px-3 sm:px-3.5 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer transition-colors whitespace-nowrap"
                  >
                    Apply Now
                  </button>
                  {c.videoUrl && onOpenVideo && (
                    <button
                      onClick={() => onOpenVideo(c.videoUrl, c.name)}
                      className="p-2.5 rounded-xl text-xs font-medium bg-slate-100 border border-slate-200 hover:border-red-400 hover:bg-red-50 cursor-pointer transition-colors group/yt flex items-center justify-center"
                      title="Watch Campus Video Tour on YouTube"
                    >
                      <YoutubeIcon className="w-4 h-4 text-red-500 group-hover/yt:scale-110 transition-transform" />
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* EXECUTIVE LEDGER VIEW */
        <div className="space-y-4">
          {paginatedColleges.map((c, idx) => {
            const isCompared = compareList.some((col) => col.name === c.name);

            return (
              <div
                key={c.id || `${c.name}-${idx}`}
                className="bg-white rounded-3xl border border-slate-300 hover:border-[#D49520] p-5 flex flex-col md:flex-row gap-5 items-stretch md:items-center justify-between group shadow-sm hover:shadow-md transition-all"
              >
                {/* Thumbnail & Compare button */}
                <div className="w-full md:w-56 h-36 rounded-2xl overflow-hidden relative shrink-0 bg-slate-100 border border-slate-200">
                  {c.campusImage && (
                    <img 
                      src={c.campusImage} 
                      alt={c.name} 
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500" 
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => toggleCompare(c)}
                    className={`absolute top-2 left-2 z-20 px-2.5 py-1 rounded-lg text-[10px] font-bold font-sans tracking-wide flex items-center gap-1.5 cursor-pointer shadow-md ${
                      isCompared 
                        ? 'bg-[#FDCE45] text-slate-950 font-extrabold ring-1 ring-[#FDCE45]' 
                        : 'bg-white/90 backdrop-blur-md text-slate-800 border border-slate-300 hover:border-[#D49520]'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded border flex items-center justify-center ${
                      isCompared ? 'bg-slate-950 border-slate-950 text-white' : 'border-slate-400 bg-white'
                    }`}>
                      {isCompared && <Check className="w-2 h-2 stroke-[3]" />}
                    </div>
                    <span>{isCompared ? 'IN COMPARE' : '+ COMPARE'}</span>
                  </button>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-sans">
                    <span className="flex items-center gap-1 text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      <MapPin className="w-3 h-3 text-[#D49520]" />
                      {c.location}
                    </span>
                    <span className="text-[#8A570A] bg-[#FDCE45]/20 border border-[#D49520]/40 font-bold px-2 py-0.5 rounded text-[10px]">
                      {c.programs || 'MBA, PGDM'}
                    </span>
                    {c.affiliations && c.affiliations.slice(0, 3).map((a, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 text-[10px]">
                        {a}
                      </span>
                    ))}
                  </div>

                  <h3
                    onClick={() => onSelectCollege && onSelectCollege(c)}
                    className="font-vintage text-xl font-bold text-slate-900 hover:text-[#B87A14] hover:underline cursor-pointer transition-colors"
                  >
                    {c.name}
                  </h3>

                  <div className="grid grid-cols-3 gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-xl">
                    <div>
                      <div className="text-[10px] font-sans text-slate-500 uppercase">Avg CTC</div>
                      <div className="text-xs font-bold text-emerald-700 mt-0.5 font-sans">{c.avgPackage || 'N/A'}</div>
                    </div>
                    <div className="border-x border-slate-200">
                      <div className="text-[10px] font-sans text-slate-500 uppercase">Peak Package</div>
                      <div className="text-xs font-bold text-[#B87A14] mt-0.5 font-sans">{c.highestPackage || 'N/A'}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-sans text-slate-500 uppercase">Total Fee</div>
                      <div className="text-xs font-bold text-slate-900 mt-0.5 font-sans">{c.fee || 'N/A'}</div>
                    </div>
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex md:flex-col gap-2 shrink-0 md:w-36 justify-center">
                  <button
                    onClick={() => onSelectCollege ? onSelectCollege(c) : onOpenCounseling({ collegeName: c.name, source: 'Ledger' })}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-[#FDCE45]" />
                    <span>Details</span>
                  </button>
                  <button
                    onClick={() => onOpenCounseling({ collegeName: c.name, source: 'Ledger Apply' })}
                    className="flex-1 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer"
                  >
                    Apply Now
                  </button>
                  {c.videoUrl && onOpenVideo && (
                    <button
                      onClick={() => onOpenVideo(c.videoUrl, c.name)}
                      className="py-2 px-3 rounded-xl text-xs font-medium bg-slate-100 border border-slate-200 hover:border-red-400 hover:bg-red-50 flex items-center justify-center gap-1.5 cursor-pointer text-slate-700 hover:text-red-600"
                      title="Watch Campus Video"
                    >
                      <YoutubeIcon className="w-3.5 h-3.5 text-red-500" />
                      <span>Tour</span>
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* 3.5 PAGINATION CONTROLS (10 COLLEGES PER PAGE) */}
      {filteredColleges.length > 0 && totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-3xl bg-white border border-slate-300 shadow-md">
          <div className="text-xs font-sans font-medium text-slate-600 text-center sm:text-left">
            Showing <strong className="text-slate-900">{startIndex + 1}</strong> - <strong className="text-slate-900">{Math.min(startIndex + ITEMS_PER_PAGE, filteredColleges.length)}</strong> of <strong className="text-slate-900">{filteredColleges.length}</strong> Business Schools
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
            {/* Prev button */}
            <button
              onClick={() => {
                if (currentPage > 1) {
                  setCurrentPage(prev => prev - 1);
                  window.scrollTo({ top: 380, behavior: 'smooth' });
                }
              }}
              disabled={currentPage === 1}
              className={`px-2.5 sm:px-3 py-2 rounded-xl text-xs font-sans font-bold flex items-center gap-1 transition-all cursor-pointer border ${
                currentPage === 1
                  ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60'
                  : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-xs'
              }`}
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden xs:inline sm:inline">Prev</span>
            </button>

            {/* Page numbers */}
            <div className="flex flex-wrap items-center justify-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                if (
                  totalPages > 7 &&
                  page !== 1 &&
                  page !== totalPages &&
                  Math.abs(page - currentPage) > 1
                ) {
                  if (page === 2 || page === totalPages - 1) {
                    return <span key={page} className="px-1 text-slate-400 text-xs">...</span>;
                  }
                  return null;
                }

                return (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-xs font-sans font-bold transition-all cursor-pointer border ${
                      currentPage === page
                        ? 'bg-[#FDCE45] text-slate-950 font-extrabold border-[#D49520] shadow-sm'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            {/* Next button */}
            <button
              onClick={() => {
                if (currentPage < totalPages) {
                  setCurrentPage(prev => prev + 1);
                  window.scrollTo({ top: 380, behavior: 'smooth' });
                }
              }}
              disabled={currentPage === totalPages}
              className={`px-2.5 sm:px-3 py-2 rounded-xl text-xs font-sans font-bold flex items-center gap-1 transition-all cursor-pointer border ${
                currentPage === totalPages
                  ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60'
                  : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-xs'
              }`}
              aria-label="Next Page"
            >
              <span className="hidden xs:inline sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 4. FLOATING BOTTOM COMPARISON DOCK */}
      {compareList.length > 0 && (
        <div className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/95 backdrop-blur-2xl text-slate-900 px-3.5 sm:px-6 py-3 sm:py-4 rounded-2xl sm:rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] border border-slate-300 flex flex-wrap items-center gap-2.5 sm:gap-4 max-w-4xl w-[94vw] animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-2 sm:border-r border-slate-200 sm:pr-4">
            <span className="font-bold text-xs uppercase tracking-wider text-[#8A570A] font-sans">
              Compare ({compareList.length}/4)
            </span>
          </div>
          
          {/* Chips of selected colleges */}
          <div className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {compareList.map((col, i) => (
              <div key={i} className="flex items-center gap-1.5 bg-slate-100 border border-slate-300 px-2.5 py-1.5 rounded-xl text-xs font-medium shrink-0">
                <span className="truncate max-w-[120px] sm:max-w-[160px] font-semibold text-slate-800">{col.name}</span>
                <button 
                  onClick={() => toggleCompare(col)} 
                  className="text-slate-400 hover:text-slate-700 p-0.5 rounded cursor-pointer hover:bg-slate-200"
                  title="Remove from comparison"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="vintage-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FDCE45]" />
              <span>Launch Matrix →</span>
            </button>
            <button
              onClick={() => setCompareList([])}
              className="text-slate-500 hover:text-red-600 text-xs font-sans font-semibold px-2 cursor-pointer"
            >
              Clear All
            </button>
          </div>
        </div>
      )}

      {/* 5. SIDE-BY-SIDE COMPARISON MODAL */}
      <CollegeCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        colleges={compareList}
        onRemoveCollege={removeCompareCollege}
        onOpenCounseling={onOpenCounseling}
        onOpenVideo={onOpenVideo}
        onSelectCollege={onSelectCollege}
      />

    </div>
  );
}

export default function SubpageView({ subpageId, onBack, onOpenCounseling, onOpenVideo, onOpenMagazine, onSelectCollege }) {
  const {
    teachers: teachersOnBoard,
    magazines: managementTimesIssues,
    successStories: ourPrideSuccess,
    gdpiModules,
    globalMbaCountries,
    settings,
    primaryTelHref,
    secondaryTelHref
  } = useSiteData();
  const subpageDetails = {
    'colleges-directory': {
      title: "All 64 Indian Business Schools Directory",
      subtitle: "Complete institutional catalog with verified fee structures, average/highest placements, and direct application links.",
      category: "Admissions & Colleges",
      render: () => (
        <CollegesDirectorySubpage
          onSelectCollege={onSelectCollege}
          onOpenCounseling={onOpenCounseling}
          onOpenVideo={onOpenVideo}
        />
      )
    },
    'pgdm-executive': {
      title: "PGDM, Executive & Online MBA Specializations",
      subtitle: "Comprehensive curriculum guides, executive transitions, weekend formats, and corporate ROI metrics.",
      category: "Academic Programs",
      render: () => (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="vintage-card rounded-2xl p-6 border border-[#CBD5E1] space-y-4 shadow-sm">
              <span className="text-xs font-sans uppercase text-slate-500 font-bold">Format 01</span>
              <h3 className="font-vintage text-2xl font-bold text-slate-950">2-Year Flagship PGDM/MBA</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Autonomous industry-approved immersion designed for ambitious graduates aiming for Fortune 500 corporate management roles.
              </p>
              <ul className="text-xs text-slate-700 space-y-2 pt-2">
                <li>• AICTE Approved & Equivalence to MBA</li>
                <li>• 3-Month Summer Internship Immersions</li>
                <li>• Top Packages: ₹18 - ₹34 LPA</li>
              </ul>
              <button
                onClick={() => onOpenCounseling({ programInterest: '2-Year Flagship PGDM/MBA', source: 'PGDM Subpage' })}
                className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer mt-4"
              >
                Inquire Admissions
              </button>
            </div>

            <div className="vintage-card rounded-2xl p-6 border border-slate-400 bg-white space-y-4 shadow-md">
              <span className="text-xs font-sans uppercase text-white bg-slate-900 px-2 py-0.5 rounded font-bold">Format 02 • Recommended</span>
              <h3 className="font-vintage text-2xl font-bold text-slate-950">Executive PGDM/MBA</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Accelerated 12-15 month hybrid curriculum for working professionals with 2+ years of experience looking to jump into C-suite leadership.
              </p>
              <ul className="text-xs text-slate-700 space-y-2 pt-2">
                <li>• Alternate Weekend & Hybrid Schedules</li>
                <li>• 72% Average Post-Executive Salary Hike</li>
                <li>• CXO Masterclasses & Peer Networking</li>
              </ul>
              <button
                onClick={() => onOpenCounseling({ programInterest: 'Executive PGDM/MBA', source: 'PGDM Subpage' })}
                className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer mt-4"
              >
                Check Executive Eligibility
              </button>
            </div>

            <div className="vintage-card rounded-2xl p-6 border border-[#CBD5E1] space-y-4 shadow-sm">
              <span className="text-xs font-sans uppercase text-slate-500 font-bold">Format 03</span>
              <h3 className="font-vintage text-2xl font-bold text-slate-950">Online & Blended MBA</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                100% flexible digital LMS with live weekend seminars and UGC-DEB entitlements from top-ranked Indian universities.
              </p>
              <ul className="text-xs text-slate-700 space-y-2 pt-2">
                <li>• Learn at your own pace from anywhere</li>
                <li>• Starting ₹1.5 - ₹3.5 Lakhs Total Fee</li>
                <li>• Zero-cost EMI options available</li>
              </ul>
              <button
                onClick={() => onOpenCounseling({ programInterest: 'Online MBA', source: 'PGDM Subpage' })}
                className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer mt-4"
              >
                Inquire Online Programs
              </button>
            </div>
          </div>
        </div>
      )
    },
    'gd-pi-prep': {
      title: "GD/PI & Soft Communication Finishing School",
      subtitle: "Group Discussion strategies, 1-on-1 PI simulations, and executive corporate articulation.",
      category: "Finishing School",
      render: () => (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gdpiModules.map((m, i) => (
              <div key={i} className="vintage-card rounded-2xl p-6 border border-[#CBD5E1] flex flex-col justify-between shadow-xs">
                <div>
                  <span className="text-[10px] font-sans text-slate-600 uppercase tracking-wider font-bold bg-[#F1F5F9] px-2 py-0.5 rounded border border-[#CBD5E1]">{m.mode}</span>
                  <h3 className="font-vintage text-xl font-bold text-slate-950 mt-2 mb-2">{m.title}</h3>
                  <p className="text-xs text-slate-500 italic mb-4">"{m.tagline}"</p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {m.points.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-slate-400">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => onOpenCounseling({ interest: m.title, source: 'GD/PI Subpage' })}
                  className="w-full mt-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-secondary cursor-pointer"
                >
                  Join This Module
                </button>
              </div>
            ))}
          </div>
        </div>
      )
    },
    'interview-suite': {
      title: "1-on-1 Boardroom Mock Interview Suite",
      subtitle: "Personalized grilling sessions with ex-IIM professors and Fortune 500 HR directors.",
      category: "Executive Coaching",
      render: () => (
        <div className="vintage-card rounded-2xl p-8 border border-[#CBD5E1] max-w-3xl mx-auto space-y-6 shadow-md">
          <h3 className="font-vintage text-2xl font-bold text-slate-950">Personal Interview Simulation Protocol</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every candidate undergoes a structured 4-phase evaluation: profile and gap audit, 45-minute live stress interview, video replay critique, and a comprehensive 10-parameter rubric scorecard.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1]">
              <div className="text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">Online HD Rooms</div>
              <p className="text-xs text-slate-600">Available pan-India over secure Zoom with live screen recordings.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1]">
              <div className="text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">Physical Boardroom Centers</div>
              <p className="text-xs text-slate-600">Face-to-face mock rooms in Kolkata, Delhi NCR, Pune & Bangalore.</p>
            </div>
          </div>
          <button
            onClick={() => onOpenCounseling({ interest: '1-on-1 Mock Interview Slot', source: 'Interview Suite Subpage' })}
            className="w-full py-3 rounded-xl text-sm font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer"
          >
            Reserve Your 1-on-1 Slot Now
          </button>
        </div>
      )
    },
    'management-times': {
      title: "Management Times — Official E-Magazine & Research Journal",
      subtitle: "Authoritative monthly audits on B-school placements, macroeconomic shifts, and case study frameworks.",
      category: "Research Publication",
      render: () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {managementTimesIssues.map((issue) => (
            <div key={issue.id} className="vintage-card rounded-2xl overflow-hidden border border-[#CBD5E1] flex flex-col justify-between shadow-xs">
              <div className="h-48 overflow-hidden relative">
                <img src={issue.coverImage} alt={issue.title} className="w-full h-full object-cover vintage-image" />
                <span className="absolute top-3 left-3 bg-white text-black text-[10px] font-sans font-bold px-2.5 py-0.5 rounded shadow-xs">
                  {issue.edition}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-vintage text-lg font-bold text-slate-950 mb-2">{issue.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-3">{issue.description}</p>
                </div>
                <div className="pt-3 border-t border-[#E2E8F0] flex items-center gap-2">
                  <button
                    onClick={() => onOpenMagazine(issue)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer"
                  >
                    Read Online
                  </button>
                  <button
                    onClick={() => onOpenCounseling({ interest: `Download ${issue.title}`, source: 'E-Magazine Subpage' })}
                    className="px-3 py-2 rounded-xl text-xs font-medium vintage-btn-secondary cursor-pointer"
                  >
                    PDF
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )
    },
    'teachers-on-board': {
      title: "Teachers on Board — Chief Mentor Dossier",
      subtitle: "20 Years of Teaching Excellence | 15,000+ Students Mentored | Transforming Potential into Performance",
      category: "Chief Faculty Mentor",
      render: () => {
        const t = teachersOnBoard[0];
        if (!t) return null;
        return (
          <div className="space-y-8 animate-mentor-reveal">
            {/* Hero Profile Banner */}
            <div className="rounded-[2rem] bg-white border border-slate-300 shadow-xl overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-slate-900 via-[#FDCE45] to-slate-900 relative overflow-hidden">
                <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-mentor-shimmer" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Portrait Column */}
                <div className="lg:col-span-4 p-6 sm:p-8 bg-gradient-to-b from-[#F8FAFC] to-[#E9EEF5] border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col items-center justify-between gap-5">
                  <div className="relative w-full max-w-[280px]">
                    <div className="rounded-[1.75rem] p-2 bg-gradient-to-br from-[#FDCE45] via-[#D49520]/60 to-slate-800 animate-halo-breath">
                      <div className="rounded-[1.4rem] overflow-hidden aspect-[4/4.3] bg-slate-900">
                        <img
                          src={t.image}
                          alt={t.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 w-full">
                    <div className="p-3 rounded-2xl bg-white border border-slate-200 text-center shadow-2xs">
                      <div className="font-metric text-2xl font-extrabold text-slate-950">20+ Yrs</div>
                      <div className="text-[10px] font-sans text-slate-500 uppercase font-bold">Excellence</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-950 border border-[#FDCE45]/50 text-center shadow-2xs">
                      <div className="font-metric text-2xl font-extrabold text-[#FDCE45]">15,000+</div>
                      <div className="text-[10px] font-sans text-slate-300 uppercase font-bold">Mentored</div>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenCounseling({ teacherName: t.name, source: 'Faculty Subpage Dossier' })}
                    className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer shadow-md flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-[#FDCE45]" />
                    <span>Book 1-on-1 Guidance</span>
                  </button>
                </div>

                {/* About Me & Philosophy Column */}
                <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
                  <div className="space-y-3 border-b border-slate-200 pb-5">
                    <h2 className="font-vintage text-3xl sm:text-4xl font-extrabold text-slate-950 uppercase tracking-tight">
                      {t.name}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {t.roles?.map((role, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D49520]" />
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-xs font-sans uppercase tracking-[0.2em] font-bold text-[#8A570A]">
                      ABOUT ME
                    </div>
                    {t.aboutParagraphs?.map((para, i) => (
                      <p key={i} className="text-sm text-slate-700 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Philosophy Block */}
                  {t.philosophy && (
                    <div className="rounded-2xl p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-[#162033] text-white border border-[#D49520]/50 shadow-lg space-y-3">
                      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#FDCE45] font-bold">
                        MY TEACHING PHILOSOPHY
                      </div>
                      <blockquote className="font-editorial italic text-lg sm:text-xl text-[#FDCE45] leading-snug">
                        “{t.philosophy.quote}”
                      </blockquote>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {t.philosophy.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* All 5 Areas of Expertise Grid */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] font-bold text-[#8A570A]">
                <span className="w-6 h-0.5 bg-[#D49520]" />
                <span>AREAS OF EXPERTISE</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {t.areasOfExpertise?.map((area, idx) => (
                  <div
                    key={area.number}
                    className={`rounded-3xl p-6 bg-white border border-slate-300 hover:border-[#D49520] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-3 ${
                      idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-lg bg-[#FDCE45]/20 border border-[#D49520]/40 text-[#8A570A] font-sans text-xs font-bold">
                        {area.number} • {area.shortTag}
                      </span>
                    </div>
                    <h3 className="font-vintage text-xl font-bold text-slate-950">{area.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{area.description}</p>
                    {area.bullets && area.bullets.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                        {area.bullets.map((b, bi) => (
                          <li
                            key={bi}
                            className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                          >
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5 stroke-[3]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Why Learn With Sajal Mitra + Ultimate Objective */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white border border-slate-300 shadow-md space-y-4">
                <div className="text-xs font-sans uppercase tracking-[0.2em] font-bold text-[#8A570A]">
                  WHY LEARN WITH SAJAL MITRA?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {t.whyLearn?.map((point, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 ${
                        idx === t.whyLearn.length - 1 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#FDCE45]/25 border border-[#D49520]/40 text-[#8A570A] font-sans text-xs font-extrabold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-slate-800 leading-snug pt-0.5">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-[#141F33] text-white border border-[#D49520]/50 shadow-xl flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="text-xs font-sans uppercase tracking-[0.2em] text-[#FDCE45] font-bold">
                    THE ULTIMATE OBJECTIVE
                  </div>
                  <div className="space-y-1 font-vintage text-2xl sm:text-3xl font-extrabold tracking-tight">
                    <div className="text-white animate-kinetic-1">Think Better.</div>
                    <div className="text-[#FDCE45] animate-kinetic-2">Speak Better.</div>
                    <div className="text-white animate-kinetic-3">Perform Better.</div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t.ultimateObjective?.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <div className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold text-[#FDCE45]">
                    {t.closingSignature}
                  </div>
                  <button
                    onClick={() => onOpenCounseling({ teacherName: t.name, source: 'Faculty Objective CTA' })}
                    className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#FDCE45] hover:bg-[#ffe082] text-slate-950 cursor-pointer transition-colors shadow-lg"
                  >
                    Schedule Session with Sajal Mitra
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      }
    },
    'our-pride': {
      title: "Our Pride: Success Stories & B-School Converts",
      subtitle: "Verified convert narratives and admission milestones across premier business schools and universities.",
      category: "Success Stories",
      render: () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ourPrideSuccess.map((s) => (
            <div key={s.id} className="vintage-card rounded-2xl p-6 border border-[#CBD5E1] flex flex-col justify-between shadow-xs hover:border-[#D49520]/60 transition-all">
              <div>
                <div className="flex items-center justify-between text-xs font-sans text-slate-600 mb-4">
                  <span className="flex items-center gap-1 font-semibold text-slate-700 bg-[#F1F5F9] px-2.5 py-1 rounded border border-[#CBD5E1] text-[11px]">
                    <MapPin className="w-3 h-3 text-[#D49520]" />
                    {s.location}
                  </span>
                  <span className="font-bold text-[#8A570A] bg-[#FDCE45]/20 border border-[#D49520]/40 px-2 py-0.5 rounded text-[11px]">
                    {s.batch}
                  </span>
                </div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#D49520]/60 shrink-0 bg-slate-100 shadow-xs">
                    <img src={s.photo} alt={s.studentName} className="w-full h-full object-cover vintage-image" />
                  </div>
                  <div>
                    <h3 className="font-vintage text-lg font-bold text-slate-950">{s.studentName}</h3>
                    <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-snug">{s.specialization}</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-slate-600 mb-4">
                  <div className="text-[10px] font-sans text-slate-500 uppercase font-bold flex items-center justify-between">
                    <span>Admitted B-School:</span>
                    <span className="text-[9px] text-emerald-800 font-bold bg-emerald-100/70 px-1.5 py-0.5 rounded border border-emerald-300">
                      Verified Convert
                    </span>
                  </div>
                  <div className="font-bold text-slate-950 text-sm mt-1 truncate" title={s.college || s.convertedCollege}>
                    {s.college || s.convertedCollege}
                  </div>
                </div>
                <p className="text-xs text-slate-600 italic mb-4 leading-relaxed">
                  "{s.quote}"
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[10px] font-sans text-slate-500 uppercase font-bold">
                <span>MBA Vidya Mentee</span>
                <span className="text-slate-400 font-semibold">{s.location}</span>
              </div>
            </div>
          ))}
        </div>
      )
    },
    'global-mba': {
      title: "Global MBA & International Study Abroad Roadmap",
      subtitle: "Expanding horizons across United States, United Kingdom, Singapore, Canada, and UAE.",
      category: "International Admissions",
      render: () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {globalMbaCountries.map((c, i) => {
            const flagMap = {
              USA: '/assets/flags/usa.svg',
              UK: '/assets/flags/uk.svg',
              SGP: '/assets/flags/sgp.svg',
              CAN: '/assets/flags/can.svg',
              UAE: '/assets/flags/uae.svg'
            };
            const flagSrc = c.flagUrl || flagMap[(c.code || '').toUpperCase()] || '/assets/flags/usa.svg';
            return (
            <div key={i} className="vintage-card rounded-2xl p-6 border border-[#CBD5E1] flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center gap-2.5 bg-[#F8FAFC] border border-[#CBD5E1] pl-1.5 pr-3 py-1 rounded-xl shadow-2xs">
                    <span className="w-7 h-5 rounded-[4px] overflow-hidden border border-slate-300/80 shadow-2xs shrink-0 flex items-center justify-center bg-white">
                      <img
                        src={flagSrc}
                        alt={`${c.country} flag`}
                        className="w-full h-full object-cover block"
                        loading="eager"
                      />
                    </span>
                    <span className="font-sans text-xs font-bold tracking-wider text-slate-950">
                      {c.code}
                    </span>
                  </div>
                  <span className="text-[10px] font-sans text-slate-500 uppercase font-semibold">Opening 2027</span>
                </div>
                <h3 className="font-vintage text-xl font-bold text-slate-950 mb-1">{c.country}</h3>
                <p className="text-xs text-slate-600 mb-4 font-sans">{c.tag}</p>
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs space-y-1 mb-4">
                  <div><strong>Top Schools:</strong> {c.topUniversities}</div>
                  <div><strong>Avg CTC:</strong> {c.avgSalary}</div>
                </div>
              </div>
              <button
                onClick={() => onOpenCounseling({ countryInterest: c.country, source: 'Global MBA Subpage' })}
                className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-secondary cursor-pointer"
              >
                Pre-Register for Intake 2027
              </button>
            </div>
            );
          })}
        </div>
      )
    }
  };

  const current = subpageDetails[subpageId] || subpageDetails['colleges-directory'];

  return (
    <div className="min-h-screen pt-6 sm:pt-10 pb-24 sm:pb-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-300 bg-[#E2E8F0] text-slate-900">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Top Back Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-slate-300">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Return to MBA Vidya Homepage</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-300 text-[10.5px] sm:text-[11px] font-sans font-semibold text-slate-800 shadow-2xs">
              <PhoneCall className="w-3 h-3 text-[#D49520] shrink-0" />
              <span className="hidden sm:inline text-slate-500">HELPLINE:</span>
              <a href={primaryTelHref} className="hover:text-black hover:underline transition-colors whitespace-nowrap">
                {settings.primaryPhone}
              </a>
              <span className="text-slate-400">/</span>
              <a href={secondaryTelHref} className="hover:text-black hover:underline transition-colors whitespace-nowrap">
                {settings.secondaryPhone}
              </a>
            </div>

            <span className="text-[10px] sm:text-xs font-sans uppercase tracking-wider sm:tracking-widest font-semibold px-2.5 py-1 rounded-full text-[#8A570A] bg-[#FDCE45]/20 border border-[#D49520]/40">
              MBA VIDYA • {current.category}
            </span>
          </div>
        </div>

        {/* Subpage Header for non-directory pages */}
        {subpageId !== 'colleges-directory' && (
          <div className="max-w-4xl space-y-3">
            <span className="text-xs font-sans uppercase tracking-widest font-bold text-slate-600">
              {current.category}
            </span>
            <h1 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950">
              {current.title}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {current.subtitle}
            </p>
          </div>
        )}

        {/* Dynamic Render of Subpage Contents */}
        <div>
          {current.render()}
        </div>

        {/* Bottom Back Button & Helpline Bar */}
        <div className="pt-10 pb-6 text-center border-t border-slate-300 space-y-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-white border border-slate-300 text-xs font-sans text-slate-700 shadow-xs">
            <PhoneCall className="w-3.5 h-3.5 text-[#D49520] shrink-0" />
            <span className="font-bold text-slate-900">ADMISSIONS HELPLINE:</span>
            <a href={primaryTelHref} className="font-bold text-slate-900 hover:text-[#8A570A] hover:underline transition-colors">
              {settings.primaryPhone}
            </a>
            <span className="text-slate-400">/</span>
            <a href={secondaryTelHref} className="font-bold text-slate-900 hover:text-[#8A570A] hover:underline transition-colors">
              {settings.secondaryPhone}
            </a>
          </div>
          <div>
            <button
              onClick={onBack}
              className="px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer inline-flex items-center gap-2 shadow-xs vintage-btn-secondary"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Homepage Overview</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
