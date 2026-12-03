import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  X, 
  Download, 
  Sparkles, 
  BookOpen, 
  Play, 
  Pause, 
  ArrowUpRight,
  FileText,
  RotateCcw
} from 'lucide-react';

export default function ManagementTimesSection({ onNavigateSubpage }) {
  const pages = [
    {
      pageNumber: 1,
      vol: 'Vol. 1 | Issue 1',
      edition: 'Kolkata Edition • Inaugural Issue',
      title: 'The Beginning: Entrance Exams, Top Alumni & Admission Calendar',
      image: '/assets/management-times/page_1.jpg',
      topics: [
        'CAT, NMAT, XAT, SNAP, MHT CET, MAT, GMAT Roadmaps',
        'Top Alumni Stories: Indra Nooyi, Gopal Vittal, Harsh Mariwala, Raghuram Rajan',
        'Why MBA is Still Demanding — Higher Earning & Leadership Potential',
        'Complete MBA Entrance Exams 2026-27 Schedule Calendar',
        'Our Pride: Student Success & Institutional Mentorship'
      ]
    },
    {
      pageNumber: 2,
      vol: 'Vol. 2 | Issue 2',
      edition: 'Real Stories | Smart Decisions',
      title: 'Management Decisions That Changed Companies & ROI Beyond Numbers',
      image: '/assets/management-times/page_2.jpg',
      topics: [
        'Corporate Case Studies: Deloitte, EY (Ernst & Young), KPMG Business Models',
        'Placement, ROI & Beyond — Why Placements Alone Are Not Enough',
        'MBA Across Metros: Delhi-NCR, Mumbai, Bengaluru, Kolkata & Pune Comparison',
        'Icons Who Shaped Indian Management: Late Ratan Tata, N.R. Narayana Murthy',
        'Trending Now: Make in India Manufacturing, Beyond CAT Scores, Global Strategy'
      ]
    },
    {
      pageNumber: 3,
      vol: 'Vol. 3 | Issue 3',
      edition: 'Beyond the Exam — Explore. Learn. Plan. Grow.',
      title: 'Top Destinations, AI in Management & B-School Accreditations',
      image: '/assets/management-times/page_3.jpg',
      topics: [
        'Top Destination for MBA Colleges in India & Beyond (IIMs & Private B-Schools)',
        'MBA in AI — The Next Big Leap in Analytics, Supply Chain & Finance',
        'MBA vs. PGDM After Work Experience — Executive MBA ROI Analysis',
        'Global Management Degrees: MBA, PGDM, EMBA, MIM, DBA, PGPX',
        'Accreditation Audit: NAAC, NBA, AICTE, AIU, AIMA & AACSB Approvals'
      ]
    },
    {
      pageNumber: 4,
      vol: 'Page 4',
      edition: 'International Education & Admissions Guide',
      title: 'MBA Abroad, Top Scholarships & Beyond Algorithms in the AI Era',
      image: '/assets/management-times/page_4.jpg',
      topics: [
        'MBA Abroad: USA, UK, Canada, Australia, Singapore, UAE & Europe Guide',
        'European B-School Matrix: Germany, Spain, France & Netherlands Comparison',
        'Top MBA Scholarships: SVMCM, IDFC FIRST, Aditya Birla, HDFC, Reliance, IIM/ISB',
        'Beyond Algorithms: Why Business Acumen Is the Real Power Behind AI',
        'International MBA Application Checklist: SOP, LOR, GMAT, Transcripts & Visas'
      ]
    }
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const [flipDirection, setFlipDirection] = useState(null); // 'next' | 'prev' | null
  const [isFlipping, setIsFlipping] = useState(false);
  const [autoFlip, setAutoFlip] = useState(true); // Automatically turns by default
  const [isHovered, setIsHovered] = useState(false);
  const [zoomModalOpen, setZoomModalOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const autoFlipTimerRef = useRef(null);

  // Handle Page Turn with 3D Book Flip Animation
  const goToPage = (newPageIndex, direction = null) => {
    if (isFlipping || newPageIndex === currentPage) return;
    if (newPageIndex < 0 || newPageIndex >= pages.length) return;

    const dir = direction || (newPageIndex > currentPage ? 'next' : 'prev');
    setFlipDirection(dir);
    setIsFlipping(true);

    setTimeout(() => {
      setCurrentPage(newPageIndex);
      setIsFlipping(false);
      setFlipDirection(null);
    }, 600);
  };

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      goToPage(currentPage + 1, 'next');
    } else {
      goToPage(0, 'next'); // loop back to page 1
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1, 'prev');
    } else {
      goToPage(pages.length - 1, 'prev'); // loop back to page 4
    }
  };

  // Continuous Automatic Page Turning Animation
  useEffect(() => {
    if (autoFlip && !isHovered && !zoomModalOpen) {
      autoFlipTimerRef.current = setInterval(() => {
        nextPage();
      }, 4800);
    } else if (autoFlipTimerRef.current) {
      clearInterval(autoFlipTimerRef.current);
    }
    return () => {
      if (autoFlipTimerRef.current) clearInterval(autoFlipTimerRef.current);
    };
  }, [autoFlip, isHovered, zoomModalOpen, currentPage]);

  const activePageData = pages[currentPage];

  return (
    <section id="management-times" className="py-16 md:py-24 border-b border-[#CBD5E1] relative overflow-hidden bg-[#ECEEF2]">
      
      {/* Decorative background grid and ambient lighting */}
      <div className="absolute inset-0 vintage-grid opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FDCE45]/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================
            1. SECTION TITLE & HEADER (PRESERVED RECENT TITLE)
           ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDCE45]/20 border border-[#D49520]/45 text-[#8A570A] text-[11px] font-mono uppercase tracking-[0.2em] font-bold shadow-2xs">
              <BookOpen className="w-3.5 h-3.5 text-[#D49520]" />
              OFFICIAL RESEARCH JOURNAL & E-MAGAZINE
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              Management Times
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Authoritative research articles, B-school placement audits, interview case breakdowns, and macroeconomic insights published monthly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
            <a
              href="/assets/management-times/management-times-edition.pdf"
              download="Management_Times_Edition_MBA_Vidya.pdf"
              className="vintage-btn-secondary px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-xs hover:border-[#D49520]/70"
            >
              <Download className="w-3.5 h-3.5 text-[#D49520]" />
              <span>Download PDF (4 Pages)</span>
            </a>

            <button
              onClick={() => onNavigateSubpage('management-times')}
              className="vintage-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md group"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
              <span>Explore Journal Subpage</span>
              <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* ========================================================
            2. INTERACTIVE 3D BOOK VIEWER (FLIP OPEN LIKE A REAL BOOK)
           ======================================================== */}
        <div className="vintage-card rounded-3xl p-4 sm:p-6 md:p-8 border border-white/80 shadow-2xl bg-white/90 backdrop-blur-md">
          
          {/* Reader Top Bar (Page Info & Controls) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 text-xs">
            
            {/* Active Page Indicator */}
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-slate-950 text-white font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-xs">
                <FileText className="w-3 h-3 text-[#FDCE45]" />
                PAGE {activePageData.pageNumber} OF 4
              </span>
              <span className="text-slate-500 font-mono hidden sm:inline">•</span>
              <span className="font-semibold text-slate-900 truncate max-w-xs sm:max-w-md">
                {activePageData.vol}: {activePageData.edition}
              </span>
            </div>

            {/* Quick Interactive Actions */}
            <div className="flex items-center gap-2">
              {/* Auto Flip Toggle */}
              <button
                onClick={() => setAutoFlip(!autoFlip)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
                  autoFlip 
                    ? 'bg-slate-950 text-white border-slate-950 shadow-xs' 
                    : 'bg-white text-slate-700 border-slate-300 hover:border-[#D49520]'
                }`}
                title="Toggle automatic continuous book page flip"
              >
                {autoFlip ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-[#FDCE45] animate-pulse"></span>
                    <span className="font-mono text-[11px] font-bold">Auto-Flip Active</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-[#D49520]" />
                    <span className="font-mono text-[11px]">Resume Auto-Flip</span>
                  </>
                )}
              </button>

              {/* Fullscreen High-Res Zoom */}
              <button
                onClick={() => {
                  setZoomLevel(1);
                  setZoomModalOpen(true);
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white text-slate-800 border border-slate-300 hover:border-[#D49520] hover:text-black flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                title="Open high-resolution fullscreen zoom"
              >
                <Maximize2 className="w-3 h-3 text-[#D49520]" />
                <span className="hidden sm:inline">Zoom Page</span>
              </button>
            </div>
          </div>

          {/* Live Automatic Page-Turning Progress Bar */}
          {autoFlip && !zoomModalOpen && (
            <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-3" title={isHovered ? 'Paused on Hover' : 'Auto-turning to next page'}>
              <div 
                key={currentPage}
                className={`h-full bg-gradient-to-r from-[#D49520] via-[#FDCE45] to-[#D49520] transition-opacity ${
                  isHovered ? 'w-full opacity-30' : 'animate-auto-flip-progress'
                }`}
              ></div>
            </div>
          )}

          {/* Book Stage with 3D Book Experience */}
          <div 
            className="relative py-6 sm:py-8 md:py-12 px-2 sm:px-14 flex items-center justify-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            
            {/* Previous Page Arrow Button */}
            <button
              onClick={prevPage}
              className="absolute left-0 sm:left-3 md:left-6 z-30 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/95 backdrop-blur-md border border-slate-300 hover:border-[#D49520] text-slate-800 hover:text-black flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all cursor-pointer group"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700 group-hover:text-[#8A570A] transition-colors" />
            </button>

            {/* Next Page Arrow Button */}
            <button
              onClick={nextPage}
              className="absolute right-0 sm:right-3 md:right-6 z-30 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/95 backdrop-blur-md border border-slate-300 hover:border-[#D49520] text-slate-800 hover:text-black flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all cursor-pointer group"
              aria-label="Next Page"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700 group-hover:text-[#8A570A] transition-colors" />
            </button>

            {/* 3D Book Container */}
            <div className="perspective-book w-full max-w-xl md:max-w-2xl flex items-center justify-center">
              
              <div 
                className={`relative w-full max-w-[540px] md:max-w-[620px] aspect-[1/1.54] rounded-2xl bg-white book-spine-effect book-page-depth overflow-hidden cursor-pointer select-none transition-transform duration-300 hover:scale-[1.01] ${
                  isFlipping && flipDirection === 'next' ? 'animate-book-flip-forward' : ''
                } ${
                  isFlipping && flipDirection === 'prev' ? 'animate-book-flip-backward' : ''
                }`}
                onClick={() => {
                  setZoomLevel(1);
                  setZoomModalOpen(true);
                }}
                title="Click to Zoom Fullscreen"
              >
                {/* Book Spine Texture Gradient on Left Edge */}
                <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-black/25 via-black/10 to-transparent z-20 pointer-events-none"></div>
                <div className="absolute top-0 bottom-0 left-1.5 w-0.5 bg-white/40 z-20 pointer-events-none"></div>

                {/* Subtle Paper Page Crease Reflection in Center */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-transparent to-white/10 z-10 pointer-events-none"></div>

                {/* The Full High-Res Page Image */}
                <img
                  src={activePageData.image}
                  alt={activePageData.title}
                  className="w-full h-full object-cover object-top block"
                  loading="eager"
                />

                {/* Interactive Click-to-Zoom Hint on Hover */}
                <div className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-mono flex items-center gap-1.5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                  <Maximize2 className="w-3 h-3 text-[#FDCE45]" />
                  <span>Click to Zoom & Read</span>
                </div>

                {/* Corner Fold Hint */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-slate-300 via-white to-transparent pointer-events-none z-20 shadow-xs"></div>
              </div>

            </div>

          </div>

          {/* ========================================================
              3. PAGE SUMMARY & TOPICS COVERED
             ======================================================== */}
          <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#8A570A] font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#D49520]" />
                TOPICS IN THIS EDITION
              </span>
              <h3 className="font-vintage text-base sm:text-lg font-bold text-slate-950">
                {activePageData.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-700">
              {activePageData.topics.slice(0, 3).map((topic, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-[11px] font-medium text-slate-800 shadow-2xs"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* ========================================================
              4. FOUR PAGE THUMBNAILS (CLICK ANY TO FLIP DIRECTLY)
             ======================================================== */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="text-center mb-4">
              <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                SELECT PAGE TO FLIP BOOK
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {pages.map((p, idx) => {
                const isActive = currentPage === idx;
                return (
                  <button
                    key={p.pageNumber}
                    onClick={() => goToPage(idx)}
                    className={`relative rounded-xl overflow-hidden p-2 text-left transition-all cursor-pointer group flex flex-col ${
                      isActive 
                        ? 'bg-white border-2 border-[#D49520] shadow-md ring-2 ring-[#FDCE45]/30 -translate-y-1' 
                        : 'bg-white/70 border border-slate-300 hover:border-slate-400 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    {/* Thumbnail Image */}
                    <div className="relative aspect-[1/1.4] w-full rounded-lg overflow-hidden bg-slate-100 mb-2 border border-slate-200">
                      <img
                        src={p.image}
                        alt={`Page ${p.pageNumber}`}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-slate-950/85 text-white font-mono text-[9px] font-bold">
                        P.{p.pageNumber}
                      </div>

                      {isActive && (
                        <div className="absolute inset-0 bg-[#FDCE45]/15 border-2 border-[#FDCE45] rounded-lg"></div>
                      )}
                    </div>

                    {/* Thumbnail Label */}
                    <div className="space-y-0.5 px-1">
                      <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                        {p.vol}
                      </div>
                      <div className="text-xs font-bold text-slate-900 truncate">
                        Page {p.pageNumber}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* ========================================================
          5. HIGH-RESOLUTION FULLSCREEN ZOOM MODAL
         ======================================================== */}
      {zoomModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
          
          {/* Modal Header */}
          <div className="px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="px-2 sm:px-2.5 py-0.5 rounded bg-[#FDCE45] text-slate-950 text-[11px] sm:text-xs font-mono font-bold whitespace-nowrap">
                PAGE {activePageData.pageNumber} / 4
              </span>
              <span className="font-semibold text-sm truncate max-w-md hidden sm:inline">
                {activePageData.title}
              </span>
            </div>

            {/* Modal Controls */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setZoomLevel(prev => Math.max(0.75, prev - 0.25))}
                className="p-1.5 sm:p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <span className="font-mono text-[11px] sm:text-xs px-1 sm:px-2 text-slate-300">
                {Math.round(zoomLevel * 100)}%
              </span>

              <button
                onClick={() => setZoomLevel(prev => Math.min(2.5, prev + 0.25))}
                className="p-1.5 sm:p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                onClick={() => setZoomLevel(1)}
                className="p-1.5 sm:p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer"
                title="Reset Zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <a
                href="/assets/management-times/management-times-edition.pdf"
                download="Management_Times_Edition_MBA_Vidya.pdf"
                className="p-1.5 sm:p-2 rounded-lg bg-[#FDCE45] text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer sm:ml-2"
                title="Download PDF"
              >
                <Download className="w-4 h-4" />
              </a>

              <button
                onClick={() => setZoomModalOpen(false)}
                className="p-1.5 sm:p-2 rounded-lg bg-red-600/80 hover:bg-red-600 text-white transition-colors cursor-pointer sm:ml-2"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modal Image Viewport */}
          <div className="flex-1 overflow-auto p-3 sm:p-8 flex items-center justify-center relative">
            
            {/* Modal Prev / Next buttons */}
            <button
              onClick={prevPage}
              className="fixed left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-slate-900/90 border border-slate-700 text-white hover:bg-slate-800 flex items-center justify-center shadow-xl cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={nextPage}
              className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-slate-900/90 border border-slate-700 text-white hover:bg-slate-800 flex items-center justify-center shadow-xl cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div 
              className="transition-transform duration-200 ease-out max-w-4xl shadow-2xl rounded-lg overflow-hidden bg-white"
              style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
            >
              <img
                src={activePageData.image}
                alt={activePageData.title}
                className="w-full h-auto object-contain block max-h-[85vh]"
              />
            </div>
          </div>

          {/* Modal Footer with Page Selector */}
          <div className="p-3 bg-slate-900/95 border-t border-slate-800 flex items-center justify-center gap-2">
            {pages.map((p, idx) => (
              <button
                key={p.pageNumber}
                onClick={() => goToPage(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  currentPage === idx 
                    ? 'bg-[#FDCE45] text-slate-950 shadow-xs' 
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Page {p.pageNumber}
              </button>
            ))}
          </div>

        </div>
      )}

    </section>
  );
}
