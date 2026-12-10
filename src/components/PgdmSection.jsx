import React, { useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Laptop, 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function PgdmSection({ onOpenCounseling, onNavigateSubpage }) {
  const [activeTab, setActiveTab] = useState('executive');

  const tabs = [
    { id: 'executive', label: 'Executive PGDM/MBA (Working Pros)', icon: Briefcase },
    { id: 'online', label: 'Online & Distance MBA', icon: Laptop },
    { id: 'fulltime', label: '2-Year Flagship PGDM/MBA', icon: GraduationCap },
  ];

  const pgdmPrograms = {
    executive: {
      title: "Executive PGDM/MBA for Working Professionals",
      tagline: "12-15 Month Fast-Track Leadership Transition",
      description: "Tailored specifically for working professionals with 2+ years of experience looking to scale into CXO and senior executive roles without pausing their active income.",
      image: "/assets/pgdm/executive_working_pros.jpg",
      badge: "CXO & STRATEGY IMMERSION",
      imageCaption: "Corporate Boardroom Strategy & Leadership Pedagogy",
      stats: [
        { label: "Duration", value: "12 - 15 Mos" },
        { label: "Format", value: "Hybrid / Weekends" },
        { label: "Salary Hike", value: "72% Avg Jump" },
        { label: "Eligibility", value: "Degree + 2+ Yrs Exp" }
      ],
      features: [
        "AICTE Approved & Globally Recognized Executive Post-Graduate Diplomas",
        "Harvard & INSEAD Case-Study Pedagogies by Visiting Faculty",
        "Executive Leadership & Strategic Financial Modeling Specializations",
        "Dedicated C-Suite Placements & Senior Leadership Mentorship"
      ]
    },
    online: {
      title: "Accredited Online & Distance PGDM / MBA",
      tagline: "Learn at Your Own Pace with Total Professional Flexibility",
      description: "Prestigious management credentials from top Indian institutions with 100% digital convenience, proctored examinations, and weekly faculty Q&A labs.",
      image: "/assets/pgdm/online_distance_pgdm.jpg",
      badge: "100% DIGITAL LEARNING",
      imageCaption: "Self-Paced Cloud LMS & Live Executive Mentorship",
      stats: [
        { label: "Duration", value: "24 Months" },
        { label: "Mode", value: "100% Online LMS" },
        { label: "Tuition", value: "₹1.5 - ₹3.5 Lakhs" },
        { label: "Approvals", value: "UGC-DEB, AICTE" }
      ],
      features: [
        "Recorded modules + interactive weekend live sessions",
        "Dual specializations in Business Analytics, Marketing & Finance",
        "Complimentary Coursera / LinkedIn Learning certifications",
        "Zero-cost monthly EMI options available via MBA Vidya"
      ]
    },
    fulltime: {
      title: "2-Year Flagship Full-Time PGDM/MBA",
      tagline: "Complete Campus Immersion & Corporate Industry Alignment",
      description: "The gold standard for graduate candidates aiming for top-tier corporate campus hiring, rigorous live case competitions, and 3-month summer internships.",
      image: "/assets/pgdm/flagship_fulltime_pgdm.jpg",
      badge: "FLAGSHIP CAMPUS LIFE",
      imageCaption: "Tier-1 B-School Campus Immersion & Peer Network",
      stats: [
        { label: "Duration", value: "2 Full Years" },
        { label: "Internship", value: "3 Months Summer" },
        { label: "Top CTC", value: "Up to ₹34 LPA" },
        { label: "Approvals", value: "AICTE & NBA" }
      ],
      features: [
        "Curricula updated annually with Corporate Advisory Boards",
        "Direct campus placement drives with Fortune 500 multinationals",
        "Comprehensive GD/PI finishing training included free of cost",
        "Startup incubators and international immersion modules"
      ]
    }
  };

  const current = pgdmPrograms[activeTab];

  return (
    <section id="pgdm-section" className="py-16 md:py-24 border-b border-[#CBD5E1] bg-[#ECEEF2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDCE45]/15 border border-[#D49520]/45 text-[#8A570A] text-[11px] font-sans uppercase tracking-[0.2em] font-bold">
              <Sparkles className="w-3 h-3 text-[#D49520]" />
              PROGRAM FORMATS & DUAL SPECIALIZATIONS
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              PGDM & Executive Programs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Select the optimal management program format tailored to your career stage, experience, and timeline.
            </p>
          </div>

          <button
            onClick={() => onNavigateSubpage('pgdm-executive')}
            className="vintage-btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start md:self-auto cursor-pointer shrink-0 group"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
            <span>Explore PGDM Subpage</span>
            <ArrowUpRight className="w-4 h-4 text-slate-300" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center sm:justify-start gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-[11px] sm:text-xs font-sans uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs ${
                  isActive
                    ? 'bg-slate-900 text-white font-bold border border-[#D49520]/60 shadow-md'
                    : 'bg-white text-slate-700 hover:text-black border border-[#CBD5E1] hover:border-[#D49520]/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#FDCE45]' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Box with Image in Every Toggle Slide */}
        <div key={activeTab} className="vintage-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#CBD5E1] transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            
            {/* Left: Program Details & Highlights */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FDCE45]/20 border border-[#D49520]/40 text-[#8A570A] text-[10px] font-sans uppercase tracking-widest font-bold">
                    {current.tagline}
                  </span>
                  <span className="text-[10px] font-sans text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Admissions 2026-27
                  </span>
                </div>

                <h3 className="font-vintage text-2xl sm:text-3xl font-bold text-slate-950 mt-1 leading-snug">
                  {current.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-sans uppercase text-[#8A570A] font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D49520]" />
                  Curriculum Highlights & Pedagogy:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {current.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 bg-[#F8FAFC] p-2.5 rounded-xl border border-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D49520] shrink-0 mt-0.5" />
                      <span className="text-[11px] font-medium text-slate-800">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <button
                  onClick={() => onOpenCounseling({ 
                    source: `PGDM (${current.title})`,
                    programInterest: current.title 
                  })}
                  className="vintage-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm group inline-flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
                  <span>Check Eligibility & Apply</span>
                </button>
                <button
                  onClick={() => onNavigateSubpage('pgdm-executive')}
                  className="vintage-btn-secondary px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer inline-flex items-center justify-center gap-1.5 hover:border-[#D49520]/60"
                >
                  <span>Detailed Subpage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Custom Image for Every Toggle Slide + Stats Grid */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              {/* Image Box */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] w-full rounded-2xl overflow-hidden border-2 border-white shadow-md bg-slate-900 group">
                <img 
                  src={current.image} 
                  alt={current.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                
                {/* Floating Top Badge */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white pointer-events-none">
                  <span className="px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-[#D49520]/50 text-[#FDCE45] font-sans text-[10px] font-bold shadow-xs">
                    {current.badge}
                  </span>
                </div>

                {/* Floating Bottom Caption */}
                <div className="absolute bottom-3 left-3 right-3 text-white pointer-events-none">
                  <span className="font-vintage text-xs sm:text-sm font-bold text-white drop-shadow-sm line-clamp-1">
                    {current.imageCaption}
                  </span>
                </div>
              </div>

              {/* 4 Quick Metric Stats */}
              <div className="grid grid-cols-2 gap-2.5">
                {current.stats.map((st, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white border border-[#CBD5E1] text-center shadow-2xs hover:border-[#D49520]/50 transition-colors">
                    <div className="text-[10px] font-sans text-slate-500 uppercase font-semibold">{st.label}</div>
                    <div className="font-vintage text-base font-bold text-gold-gradient mt-0.5">{st.value}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
