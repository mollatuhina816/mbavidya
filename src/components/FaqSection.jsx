import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function FaqSection({ onOpenCounseling }) {
  const { faqs } = useSiteData();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-16 md:py-24 border-b border-[#CBD5E1] bg-[#E5E9EE] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-slate-600 font-bold">
            INQUIRIES & ADMISSIONS ADVISORY
          </span>
          <h2 className="font-vintage text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Answers regarding application fee subsidies, GD/PI cohorts, and teacher advisory sessions.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="vintage-card rounded-2xl border border-[#CBD5E1] overflow-hidden transition-all duration-200 shadow-xs"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-slate-950 hover:text-black transition-colors text-sm sm:text-base cursor-pointer"
                >
                  <span className="font-vintage">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-black' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[#E2E8F0] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
