import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function RecruiterMarquee() {
  // Trusted Govt. Approved Indian Universities & Institutional Accreditation Logos from mbabhorti.in
  const trustedPartnerLogos = [
    {
      code: "AICTE",
      title: "AICTE Approved",
      fullName: "All India Council for Technical Education",
      logo: "/assets/govt-approved/aicte.jpg",
      tag: "Govt. Recognized"
    },
    {
      code: "NAAC A+",
      title: "NAAC A+ Accredited",
      fullName: "National Assessment & Accreditation Council",
      logo: "/assets/govt-approved/naac.jpg",
      tag: "A+ Quality Grade"
    },
    {
      code: "UGC",
      title: "UGC Entitled",
      fullName: "University Grants Commission of India",
      logo: "/assets/govt-approved/ugc.jpg",
      tag: "Apex Authority"
    },
    {
      code: "AIU",
      title: "AIU Member",
      fullName: "Association of Indian Universities",
      logo: "/assets/govt-approved/aiu.jpg",
      tag: "Equivalence Certified"
    },
    {
      code: "NIRF",
      title: "NIRF Ranked",
      fullName: "National Institutional Ranking Framework",
      logo: "/assets/govt-approved/nirf.jpg",
      tag: "MHRD Ranked"
    },
  ];

  // Quadruple the array for seamless, continuous infinite horizontal marquee scrolling
  const marqueeList = [
    ...trustedPartnerLogos,
    ...trustedPartnerLogos,
    ...trustedPartnerLogos,
    ...trustedPartnerLogos
  ];

  return (
    <section className="py-8 sm:py-10 border-b border-[#CBD5E1] bg-[#DFE3E8] relative overflow-hidden">
      
      {/* Section Header matching mbabhorti.in 'Only Choose The Best Govt. Approved' */}
      <div className="max-w-7xl mx-auto px-4 mb-5 text-center space-y-1.5">
        <div className="flex items-center justify-center gap-2 text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase font-bold text-[#8A570A]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FDCE45] shadow-[0_0_10px_#FDCE45] animate-pulse"></span>
          <span>ONLY CHOOSE THE BEST • TRUSTED PARTNERS</span>
        </div>
        
        <h3 className="font-vintage text-lg sm:text-xl md:text-2xl font-bold text-slate-950 tracking-tight">
          Govt. Approved Indian Universities for MBA
        </h3>
        
        <p className="text-xs sm:text-sm text-slate-600 font-sans tracking-wider">
          UGC | AICTE | NAAC A+ | AIU | NIRF — Curated & Verified Partner Accreditations
        </p>
      </div>

      {/* Marquee Infinite Glider */}
      <div className="relative w-full overflow-hidden flex items-center py-3">
        {/* Soft Left & Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[#DFE3E8] via-[#DFE3E8]/85 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[#DFE3E8] via-[#DFE3E8]/85 to-transparent z-10 pointer-events-none"></div>

        <div className="animate-marquee flex items-center gap-6 sm:gap-7">
          {marqueeList.map((partner, idx) => (
            <div
              key={`${partner.code}-${idx}`}
              className="flex items-center gap-4 sm:gap-5 px-5 sm:px-6 py-3.5 sm:py-4 rounded-2xl bg-white/95 border border-[#CBD5E1] hover:border-[#D49520] transition-all duration-300 shrink-0 shadow-sm hover:shadow-lg hover:-translate-y-1 group cursor-pointer"
              title={`${partner.title} - ${partner.fullName}`}
            >
              {/* Logo Frame - Substantially Bigger Size */}
              <div className="w-20 h-16 sm:w-24 sm:h-18 md:w-28 md:h-20 rounded-2xl bg-white p-2 sm:p-2.5 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 group-hover:border-[#D49520]/60 transition-colors shadow-xs">
                <img
                  src={partner.logo}
                  alt={partner.title}
                  className="h-full w-full object-contain filter group-hover:scale-108 transition-transform"
                  loading="lazy"
                />
              </div>

              {/* Text Info */}
              <div className="flex flex-col text-left space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-bold text-slate-950 group-hover:text-black transition-colors whitespace-nowrap tracking-tight font-heading">
                    {partner.title}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#D49520] shrink-0" />
                </div>
                
                <span className="text-[11px] sm:text-xs font-sans text-slate-500 whitespace-nowrap tracking-wider uppercase font-medium">
                  {partner.tag}
                </span>
                <span className="text-[10px] font-sans text-slate-400 whitespace-nowrap hidden sm:inline">
                  {partner.fullName}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
