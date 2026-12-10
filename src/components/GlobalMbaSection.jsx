import React from 'react';
import { 
  ArrowRight, 
  ArrowUpRight,
  Plane
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const FLAG_BY_CODE = {
  USA: '/assets/flags/usa.svg',
  UK: '/assets/flags/uk.svg',
  SGP: '/assets/flags/sgp.svg',
  CAN: '/assets/flags/can.svg',
  UAE: '/assets/flags/uae.svg'
};

export default function GlobalMbaSection({ onOpenCounseling, onNavigateSubpage }) {
  const { globalMbaCountries } = useSiteData();
  return (
    <section id="global-mba" className="py-16 md:py-24 border-b border-[#CBD5E1] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-slate-600 font-bold">
              INTERNATIONAL STUDY ABROAD ROADMAP • COMING SOON
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              Global MBA Programs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Expanding horizons with international university partnerships across United States, United Kingdom, Singapore, Canada, and UAE.
            </p>
          </div>

          <button
            onClick={() => onNavigateSubpage('global-mba')}
            className="vintage-btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start md:self-auto cursor-pointer shrink-0"
          >
            <span>Explore Global MBA Subpage</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {globalMbaCountries.map((c, i) => (
            <div
              key={i}
              className="vintage-card rounded-2xl p-6 border border-[#CBD5E1] flex flex-col justify-between group shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center gap-2.5 bg-[#F8FAFC] border border-[#CBD5E1] pl-1.5 pr-3 py-1 rounded-xl shadow-2xs">
                    <span className="w-7 h-5 rounded-[4px] overflow-hidden border border-slate-300/80 shadow-2xs shrink-0 flex items-center justify-center bg-white">
                      <img
                        src={c.flagUrl || FLAG_BY_CODE[(c.code || '').toUpperCase()] || '/assets/flags/usa.svg'}
                        alt={`${c.country} flag`}
                        className="w-full h-full object-cover block"
                        loading="eager"
                      />
                    </span>
                    <span className="font-sans text-xs font-bold tracking-wider text-slate-900">
                      {c.code}
                    </span>
                  </div>
                  <span className="text-[10px] font-sans uppercase text-slate-500 font-semibold">
                    Target 2027
                  </span>
                </div>

                <h3 className="font-vintage text-xl font-bold text-slate-950 mb-1 group-hover:text-black transition-colors">
                  {c.country}
                </h3>
                <p className="text-xs text-slate-600 mb-4 font-sans font-medium">{c.tag}</p>

                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs space-y-2 mb-4">
                  <div>
                    <span className="text-[10px] font-sans text-slate-500 uppercase font-bold block">Top B-Schools</span>
                    <span className="text-slate-800 font-medium truncate block mt-0.5">{c.topUniversities}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#E2E8F0] text-center">
                    <div>
                      <div className="text-[9px] font-sans text-slate-500 uppercase font-bold">Duration</div>
                      <div className="font-bold text-slate-900">{c.duration}</div>
                    </div>
                    <div>
                      <div className="text-[9px] font-sans text-slate-500 uppercase font-bold">Avg CTC</div>
                      <div className="font-bold text-slate-900">{c.avgSalary}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                <span className="text-slate-500 font-sans text-[11px]">{c.status}</span>
                <button
                  onClick={() => onOpenCounseling({ countryInterest: c.country, source: 'Global MBA Card' })}
                  className="font-bold uppercase tracking-wider text-slate-900 hover:text-black flex items-center gap-1 cursor-pointer"
                >
                  <span>Pre-Register</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}

          {/* Waitlist Callout Card */}
          <div className="vintage-card rounded-2xl p-6 border border-dashed border-slate-400 flex flex-col justify-between text-center bg-white/70 shadow-xs">
            <div>
              <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center mx-auto mb-3 text-slate-900">
                <Plane className="w-5 h-5" />
              </div>
              <h3 className="font-vintage text-lg font-bold text-slate-950 mb-2">
                Planning for GMAT / GRE 2027?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Get early bird access to our international admissions desk, visa assistance, and global SOP evaluation sessions.
              </p>
            </div>

            <button
              onClick={() => onOpenCounseling({ interest: 'Global MBA & GMAT Waitlist', source: 'Global MBA Waitlist Card' })}
              className="vintage-btn-primary py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider w-full cursor-pointer"
            >
              Join Priority Global Waitlist
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
