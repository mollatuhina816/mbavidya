import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Play,
  ChevronUp,
  ChevronDown,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import YoutubeIcon from './icons/YoutubeIcon';
import { useSiteData } from '../context/SiteDataContext';

const CHANNEL_URL = 'https://www.youtube.com/@MBAVidya';

/**
 * FloatingShortsWidget Component (.jsx)
 * Bottom-left prominent "Explore Our YouTube Channel" button on the Homepage.
 * Clicking opens an interactive vertical Slide-Up Shorts Modal showcasing MBA Vidya Shorts:
 * - Zero autoplay: videos NEVER play automatically until the user explicitly clicks Play.
 * - Vertical Slide-Up navigation (touch swipe, mouse wheel, keyboard arrows, and Up/Down controls).
 * - Sliding to another Short stops the previous video and waits for user Play click.
 * - Modal footer features "Explore More Videos" linking to https://www.youtube.com/@MBAVidya.
 */
export default function FloatingShortsWidget() {
  const { youtubeShorts = [] } = useSiteData();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [slideDir, setSlideDir] = useState('up');

  const touchStartYRef = useRef(null);
  const wheelLockRef = useRef(false);

  const shorts = youtubeShorts.length > 0 ? youtubeShorts : [];
  const currentShort = shorts[activeIndex] || null;

  const goToShort = (nextIndex, direction = 'up') => {
    if (!shorts.length) return;
    const bounded = (nextIndex + shorts.length) % shorts.length;
    setSlideDir(direction);
    setIsPlaying(false); // Never auto-play when switching/sliding Shorts
    setActiveIndex(bounded);
  };

  const handleSlideUpNext = () => goToShort(activeIndex + 1, 'up');
  const handleSlideDownPrev = () => goToShort(activeIndex - 1, 'down');

  const openModal = () => {
    setIsPlaying(false);
    setModalOpen(true);
  };

  const closeModal = () => {
    setIsPlaying(false);
    setModalOpen(false);
  };

  // Lock body scroll & support Escape / ArrowUp / ArrowDown when modal is open
  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        goToShort(activeIndex + 1, 'up');
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        goToShort(activeIndex - 1, 'down');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen, activeIndex, shorts.length]);

  const handleTouchStart = (e) => {
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartYRef.current === null) return;
    const deltaY = touchStartYRef.current - e.changedTouches[0].clientY;
    if (deltaY > 45) {
      handleSlideUpNext(); // Swiped up -> Next Short
    } else if (deltaY < -45) {
      handleSlideDownPrev(); // Swiped down -> Previous Short
    }
    touchStartYRef.current = null;
  };

  const handleWheel = (e) => {
    if (wheelLockRef.current) return;
    if (Math.abs(e.deltaY) > 35) {
      wheelLockRef.current = true;
      if (e.deltaY > 0) {
        handleSlideUpNext();
      } else {
        handleSlideDownPrev();
      }
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 420);
    }
  };

  return (
    <>
      {/* ========================================================
          1. PROMINENT BOTTOM-LEFT BUTTON: "Explore Our YouTube Channel"
         ======================================================== */}
      <div className="fixed bottom-3 left-3 sm:bottom-5 sm:left-5 z-[60] max-w-[calc(100vw-88px)] sm:max-w-none">
        <button
          type="button"
          onClick={openModal}
          aria-label="Explore Our YouTube Channel Shorts"
          className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2.5 sm:py-4 rounded-xl sm:rounded-2xl bg-slate-950 hover:bg-black text-white border-2 border-[#FDCE45] shadow-[0_18px_45px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_50px_rgba(253,206,69,0.28)] hover:scale-[1.03] transition-all duration-300 cursor-pointer"
        >
          {/* Pulsing Red Live Dot */}
          <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3 sm:h-3.5 sm:w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 sm:h-3.5 sm:w-3.5 bg-red-600 border-2 border-white" />
          </span>

          <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-red-600/15 border border-red-500/40 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
            <YoutubeIcon className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
          </span>

          <div className="flex flex-col items-start text-left leading-tight min-w-0">
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#FDCE45] font-bold truncate max-w-full">
              @MBAVidya Shorts ({shorts.length})
            </span>
            <span className="text-[11px] sm:text-sm font-extrabold tracking-wide text-white mt-0.5 truncate max-w-full">
              Explore Our YouTube Channel
            </span>
          </div>
        </button>
      </div>

      {/* ========================================================
          2. INTERACTIVE SLIDE-UP YOUTUBE SHORTS MODAL (HOMEPAGE)
         ======================================================== */}
      {modalOpen && currentShort && (
        <div
          className="fixed inset-0 z-[90] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-200"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-5xl max-h-[92dvh] bg-[#0B0F19] border border-slate-700/80 rounded-2xl sm:rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-3.5 sm:px-5 py-3 sm:py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-600/15 border border-red-500/40 flex items-center justify-center shrink-0">
                  <YoutubeIcon className="w-5 h-5 text-red-500" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h2 className="font-vintage text-sm sm:text-lg font-extrabold text-white leading-tight truncate">
                      MBA Vidya Official Shorts
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#FDCE45]/15 border border-[#FDCE45]/40 text-[#FDCE45] text-[10px] font-mono font-bold shrink-0">
                      {activeIndex + 1} / {shorts.length}
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-mono text-slate-400 truncate">
                    Click Play to watch • Slide Up for Next Short
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close YouTube Shorts Modal"
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Main Content: Left Vertical Slide-Up Reel + Right All-Shorts Playlist */}
            <div className="flex-1 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT / CENTER: 9:16 VERTICAL SLIDE-UP SHORTS PLAYER */}
              <div
                className="lg:col-span-7 p-3 sm:p-6 flex items-center justify-center gap-2.5 sm:gap-4 bg-gradient-to-b from-[#0F1626] to-[#080C14] relative select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onWheel={handleWheel}
              >
                {/* 9:16 Vertical Short Stage */}
                <div
                  key={currentShort.videoId}
                  className={`relative w-full max-w-[235px] sm:max-w-[310px] lg:max-w-[330px] aspect-[9/16] rounded-2xl sm:rounded-3xl overflow-hidden bg-black border-2 border-[#FDCE45]/75 shadow-[0_20px_60px_rgba(0,0,0,0.75)] animate-in fade-in duration-300 ${
                    slideDir === 'up' ? 'slide-in-from-bottom-6' : 'slide-in-from-top-6'
                  }`}
                >
                  {isPlaying ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${currentShort.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                      title={currentShort.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    /* Click-to-Play Thumbnail Poster (NEVER autoplays!) */
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setIsPlaying(true)}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsPlaying(true)}
                      className="relative w-full h-full cursor-pointer group"
                      aria-label={`Play Short: ${currentShort.title}`}
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${currentShort.videoId}/hqdefault.jpg`}
                        alt={currentShort.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Dark cinematic vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/45" />

                      {/* Top Category Pill */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-[#FDCE45]">
                          {currentShort.category || 'MBA Vidya Short'}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-mono font-bold uppercase">
                          SHORTS
                        </span>
                      </div>

                      {/* Center Interactive Play Button */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                        <div className="w-20 h-20 rounded-full bg-red-600 group-hover:bg-red-500 text-white flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.65)] group-hover:scale-110 transition-all duration-300 border-4 border-white/90">
                          <Play className="w-9 h-9 fill-white ml-1" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-[11px] font-mono font-bold text-white border border-white/20">
                          Tap Play to Watch
                        </span>
                      </div>

                      {/* Bottom Title & Slide-Up Prompt */}
                      <div className="absolute bottom-0 inset-x-0 p-4 space-y-2">
                        <h3 className="text-sm font-bold text-white leading-snug line-clamp-3">
                          {currentShort.title}
                        </h3>
                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 pt-1 border-t border-white/15">
                          <span>@MBAVidya</span>
                          <span className="text-[#FDCE45] font-bold flex items-center gap-1">
                            Slide Up for Next ↑
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Vertical Slide-Up / Slide-Down Control Rail */}
                <div className="flex flex-col items-center gap-2.5 sm:gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleSlideDownPrev}
                    title="Previous Short"
                    aria-label="Previous Short"
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-[#FDCE45] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  >
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  <div className="px-1.5 sm:px-2 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-[10px] font-mono font-bold text-[#FDCE45] text-center">
                    {activeIndex + 1}/{shorts.length}
                  </div>

                  <button
                    type="button"
                    onClick={handleSlideUpNext}
                    title="Slide Up to Next Short"
                    aria-label="Slide Up to Next Short"
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FDCE45] hover:bg-[#ffe082] text-slate-950 border border-[#D49520] flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  >
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  </button>

                  <span className="text-[8.5px] sm:text-[9px] font-mono uppercase tracking-wider text-slate-400 text-center max-w-[48px] sm:max-w-[56px] leading-tight">
                    Slide Up
                  </span>
                </div>
              </div>

              {/* RIGHT PANEL: ALL MBA VIDYA SHORTS LIST */}
              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-800 bg-[#0D1320] flex flex-col max-h-[300px] lg:max-h-[620px]">
                <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FDCE45] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    All MBA Vidya Shorts ({shorts.length})
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Select to preview</span>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {shorts.map((s, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={s.videoId}
                        type="button"
                        onClick={() => goToShort(idx, idx >= activeIndex ? 'up' : 'down')}
                        className={`w-full text-left p-2.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                          isActive
                            ? 'bg-slate-800/95 border-[#FDCE45] shadow-md'
                            : 'bg-slate-900/60 hover:bg-slate-800/70 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="w-12 h-16 rounded-xl overflow-hidden bg-black shrink-0 relative border border-slate-700">
                          <img
                            src={`https://i.ytimg.com/vi/${s.videoId}/mqdefault.jpg`}
                            alt={s.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <Play className="w-3.5 h-3.5 text-white fill-white" />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono font-bold text-[#FDCE45]">
                              #{idx + 1}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400 truncate">
                              {s.category || 'MBA Vidya'}
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-white line-clamp-2 leading-snug">
                            {s.title}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Footer: "Explore More Videos" linking to https://www.youtube.com/@MBAVidya */}
            <div className="px-5 py-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <YoutubeIcon className="w-4 h-4 text-red-500 shrink-0" />
                <span>Subscribe to <strong className="text-white">@MBAVidya</strong> for B-School reviews, CAT & GD/PI guides</span>
              </div>

              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-red-600/30 transition-all cursor-pointer"
              >
                <YoutubeIcon className="w-4 h-4 text-white" />
                <span>Explore More Videos</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
