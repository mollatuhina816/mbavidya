import React from 'react';
import { Check, X, Sparkles } from 'lucide-react';

export default function CompetitorComparisonSection({ onOpenCounseling, onNavigateSubpage }) {
  const comparisonData = [
    {
      feature: "Application Form Pricing",
      mbaVidya: "Up to 50% Subsidized / Zero Rate (Save ₹5,000+)",
      competitors: "Full price charged directly by portals (₹1,500 - ₹3,000/form)"
    },
    {
      feature: "GD/PI Finishing School",
      mbaVidya: "100% Free Online + Offline Classroom Training",
      competitors: "Expensive paid add-on coaching (₹15,000 - ₹35,000 extra)"
    },
    {
      feature: "Academic Faculty on Board",
      mbaVidya: "Direct 1-on-1 Guidance with Ex-IIM Deans & CFAs",
      competitors: "Telecallers or generic commission sales bots"
    },
    {
      feature: "Official Research Journal",
      mbaVidya: "Monthly 'Management Times' with verified audits",
      competitors: "Generic SEO blog articles"
    },
    {
      feature: "Verified Campus Video Tours",
      mbaVidya: "64+ Authentic HD campus walkthroughs embedded",
      competitors: "Static advertisements"
    }
  ];

  return (
    <section className="py-16 md:py-24 border-b border-[#CBD5E1] bg-[#E5E9EE] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-slate-600 font-bold">
            OBJECTIVE EVALUATION
          </span>
          <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
            Why MBA Aspirants Choose MBA Vidya
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Compare our student-first advisory against traditional test-prep centers and aggregator portals.
          </p>
        </div>

        {/* Comparison Table (Desktop/Tablet) + Stacked Cards (Mobile) */}
        <div className="vintage-card rounded-2xl sm:rounded-3xl border border-[#CBD5E1] overflow-hidden shadow-xl">
          {/* Mobile Stacked Cards */}
          <div className="md:hidden divide-y divide-[#E2E8F0] bg-white">
            {comparisonData.map((row, idx) => (
              <div key={idx} className="p-4 space-y-2.5">
                <div className="font-vintage text-sm font-bold text-slate-950">
                  {row.feature}
                </div>
                <div className="p-3 rounded-xl bg-[#FDCE45]/10 border border-[#D49520]/40 space-y-1">
                  <div className="text-[10px] font-sans uppercase font-bold text-[#8A570A] flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#D49520]" />
                    MBA Vidya (Accredited)
                  </div>
                  <div className="flex items-start gap-2 text-xs font-bold text-slate-950">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{row.mbaVidya}</span>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[10px] font-sans uppercase font-semibold text-slate-500">
                    Other Portals
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-500">
                    <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{row.competitors}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#CBD5E1] bg-[#F1F5F9]">
                  <th className="py-4 px-6 text-xs font-sans uppercase tracking-wider text-slate-600 font-bold w-1/3">
                    Feature & Advantage
                  </th>
                  <th className="py-4 px-6 text-xs font-sans uppercase tracking-wider text-slate-950 bg-gradient-to-b from-[#FDCE45]/15 via-white to-white border-x-2 border-[#D49520]/60 text-center w-1/3 font-bold">
                    <span className="inline-flex items-center gap-1.5 text-slate-950">
                      <Sparkles className="w-3.5 h-3.5 text-[#D49520]" />
                      MBA Vidya (Accredited)
                    </span>
                  </th>
                  <th className="py-4 px-6 text-xs font-sans uppercase tracking-wider text-slate-500 text-center w-1/3 font-semibold">
                  Other Portals
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-xs">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-slate-900">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 bg-[#FDCE45]/5 border-x-2 border-[#D49520]/35 text-center font-bold text-slate-950">
                      <div className="flex items-center justify-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{row.mbaVidya}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center text-slate-500">
                      <div className="flex items-center justify-center gap-2">
                        <X className="w-4 h-4 text-rose-500 shrink-0" />
                        <span>{row.competitors}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 bg-white border-t border-[#CBD5E1] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <div className="text-xs font-bold text-slate-950 uppercase tracking-wider">Ready to apply with verified subsidies?</div>
              <div className="text-xs text-slate-600">Save on every college application form and unlock free GD/PI finish batches.</div>
            </div>

            <button
              onClick={() => onOpenCounseling({ source: 'Comparison Table CTA' })}
              className="vintage-btn-primary px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shrink-0 cursor-pointer"
            >
              Get Free Admission Voucher
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
