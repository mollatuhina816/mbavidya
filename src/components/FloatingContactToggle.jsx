import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PhoneCall, X, MessageSquare } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

/**
 * FloatingContactToggle Component (.jsx)
 * Global floating Call & WhatsApp toggle widget displayed across all pages.
 * Automatically uses IEM's dedicated number (+91 6292 252 486) on /iem and site primary number elsewhere.
 */
export default function FloatingContactToggle() {
  const location = useLocation();
  const { settings, iem, primaryTelHref, whatsappClean } = useSiteData();
  const [isOpen, setIsOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const isIemRoute = location.pathname.startsWith('/iem');
  const isBibsRoute = location.pathname.startsWith('/bibs');
  const isEiilmRoute = location.pathname.startsWith('/eiilm');
  const isCounsellorRoute = location.pathname.startsWith('/counsellor-application');
  const iemPhone = iem?.hero?.counselingPhone || '+91 6292 252 486';
  const iemWhatsapp = String(iem?.hero?.whatsappNumber || '916292252486').replace(/[^0-9]/g, '');

  const primaryNumberDisplay = isIemRoute
    ? iemPhone
    : isBibsRoute || isEiilmRoute
      ? '+91 6292 252 486'
      : isCounsellorRoute
        ? '+91 62922 52486'
        : (settings.primaryPhone || '+91 90517 72900');

  const callHref = isIemRoute
    ? `tel:${String(iemPhone).replace(/\s+/g, '')}`
    : isBibsRoute || isEiilmRoute || isCounsellorRoute
      ? 'tel:+916292252486'
      : (primaryTelHref || 'tel:+919051772900');

  const whatsappHref = isIemRoute
    ? `https://wa.me/${iemWhatsapp}?text=Hello%20MBA%20Vidya%20Desk,%20I%20want%20details%20for%20IEM%20Kolkata%20MBA%202026-27%20admission.`
    : isBibsRoute
      ? `https://wa.me/916292252486?text=Hello%20MBA%20Vidya%20Desk,%20I%20want%20details%20for%20BIBS%20Kolkata%20MBA%202026-27%20admission.`
      : isEiilmRoute
        ? `https://wa.me/916292252486?text=Hello%20MBA%20Vidya%20Desk,%20I%20want%20details%20for%20EIILM%20Kolkata%20MBA%202026-27%20admission.`
        : isCounsellorRoute
          ? `https://wa.me/916292252486?text=Hello%20MBA%20Vidya%20Global%20Desk,%20I%20need%20counselling%20for%20MBA%20Abroad%202026-27%20admissions.`
          : `https://wa.me/${whatsappClean || '919051772900'}?text=Hello%20MBA%20Vidya%20Desk,%20I%20need%20academic%20guidance%20for%20Indian%20B-School%20admissions.`;

  return (
    <div
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-[60] flex flex-col items-end gap-2 sm:gap-2.5"
      aria-label="Quick Call and WhatsApp Contact"
    >
      {/* Expandable Call & WhatsApp Action Buttons */}
      <div
        className={`flex flex-col items-end gap-2.5 transition-all duration-300 origin-bottom ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-4 scale-90 pointer-events-none h-0 overflow-hidden'
        }`}
      >
        {/* WhatsApp Action Button */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          title={`WhatsApp ${primaryNumberDisplay}`}
          aria-label={`Chat on WhatsApp at ${primaryNumberDisplay}`}
          className="group flex items-center gap-2.5 pl-3.5 pr-1.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-emerald-200 hover:border-[#25D366] shadow-lg hover:shadow-emerald-500/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="flex flex-col items-end leading-tight">
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-emerald-700">
              WhatsApp
            </span>
            <span className="text-[11px] font-sans font-bold text-slate-900">
              {primaryNumberDisplay}
            </span>
          </div>
          <span className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
            <svg
              viewBox="0 0 32 32"
              className="w-5 h-5 fill-current"
              aria-hidden="true"
            >
              <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.69a12.74 12.74 0 0 0 6.22 1.61h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.002 3.2zm0 23.36h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1 1.04-3.8-.25-.4a10.57 10.57 0 0 1-1.63-5.65c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.5 1.1 7.5 3.11a10.54 10.54 0 0 1 3.1 7.5c0 5.85-4.76 10.56-10.67 10.56zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
            </svg>
          </span>
        </a>

        {/* Direct Call Action Button */}
        <a
          href={callHref}
          title={`Call ${primaryNumberDisplay}`}
          aria-label={`Call ${primaryNumberDisplay}`}
          className="group flex items-center gap-2.5 pl-3.5 pr-1.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#D49520]/50 hover:border-[#D49520] shadow-lg hover:shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="flex flex-col items-end leading-tight">
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#8A570A]">
              Call Now
            </span>
            <span className="text-[11px] font-sans font-bold text-slate-900">
              {primaryNumberDisplay}
            </span>
          </div>
          <span className="w-10 h-10 rounded-full bg-slate-950 text-[#FDCE45] border border-[#FDCE45]/60 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
            <PhoneCall className="w-4 h-4" />
          </span>
        </a>
      </div>

      {/* Main Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Call and WhatsApp options' : 'Open Call and WhatsApp options'}
        title={isOpen ? 'Minimize Call & WhatsApp' : `Call / WhatsApp ${primaryNumberDisplay}`}
        className={`relative flex items-center justify-center gap-2 rounded-full shadow-2xl border-2 transition-all duration-300 cursor-pointer ${
          isOpen
            ? 'w-11 h-11 sm:w-12 sm:h-12 bg-slate-900 hover:bg-black text-white border-[#FDCE45]'
            : 'w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 bg-slate-950 hover:bg-black text-white border-[#FDCE45] hover:scale-105'
        }`}
      >
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#25D366] border-2 border-white"></span>
          </span>
        )}

        {isOpen ? (
          <X className="w-5 h-5 text-[#FDCE45]" />
        ) : (
          <>
            <PhoneCall className="w-4 h-4 text-[#FDCE45]" />
            <MessageSquare className="w-4 h-4 text-[#25D366] hidden sm:inline" />
            <span className="hidden sm:inline text-xs font-sans font-bold tracking-wider uppercase text-white">
              Call / WhatsApp
            </span>
          </>
        )}
      </button>
    </div>
  );
}
