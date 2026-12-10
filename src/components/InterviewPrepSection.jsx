import React from 'react';
import { 
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Brain,
  Video,
  ShieldCheck
} from 'lucide-react';

export default function InterviewPrepSection({ onOpenCounseling, onNavigateSubpage }) {
  const steps = [
    {
      step: "01",
      title: "Comprehensive Resume & Gap Audit",
      desc: "Our panel deconstructs your resume, graduation marks, work history, and gaps to anticipate tough panel questions."
    },
    {
      step: "02",
      title: "45-Minute Boardroom Simulation",
      desc: "Experience authentic technical, behavioral, and situational grilling by alumni from IIM Ahmedabad, XLRI, and SPJIMR."
    },
    {
      step: "03",
      title: "10-Parameter Scorecard & Video Replay",
      desc: "Receive instant rubric ratings across articulation, composure, domain depth, and body language."
    },
    {
      step: "04",
      title: "Storycrafting & Re-Mock Polish",
      desc: "Fine-tune your 'Why MBA?' and institution-specific answers until you hit 95%+ panel convert confidence."
    }
  ];

  return (
    <section id="interview-prep" className="py-16 md:py-24 border-b border-[#CBD5E1] relative overflow-hidden bg-[#ECEEF2]">
      
      {/* ========================================================
          REALISTIC AI BOARDROOM BACKGROUND IMAGE
         ======================================================== */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="/assets/interview/bschool_interview_ai_bg.jpg" 
          alt="B-School Interview Prep Suite AI Boardroom Simulation" 
          className="w-full h-full object-cover object-center filter brightness-100 contrast-105"
        />
        {/* Soft, Light Overlay: keeps image vividly visible while preserving text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#ECEEF2]/82 via-[#ECEEF2]/45 to-[#ECEEF2]/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#ECEEF2]/60 via-transparent to-[#ECEEF2]/30"></div>
        <div className="absolute inset-0 vintage-grid opacity-15"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: Overview & Key Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDCE45]/20 border border-[#D49520]/45 text-[#8A570A] text-[11px] font-sans uppercase tracking-[0.2em] font-bold shadow-2xs backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#D49520]" />
                1-ON-1 EXECUTIVE COACHING • ONLINE & OFFLINE
              </span>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/80 border border-[#D49520]/40 text-[#FDCE45] text-[10px] font-sans uppercase tracking-wider font-bold backdrop-blur-sm shadow-2xs">
                <Brain className="w-3 h-3 text-[#FDCE45]" />
                AI TELEMETRY • LIVE RUBRIC
              </span>
            </div>

            <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight leading-tight">
              B-School Interview Prep Suite
            </h2>

            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              Don't leave your final admission convert to chance. Our interview preparation module pairs you with veteran B-school interviewers who simulate real boardroom pressure, backed by <strong className="text-slate-950 font-bold">AI speech telemetry, composure scoring, and video replay analytics</strong>.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 bg-white/70 backdrop-blur-md p-3 rounded-xl border border-white/80 shadow-2xs">
                <div className="p-1.5 rounded-lg bg-slate-950 text-[#FDCE45] shrink-0 mt-0.5">
                  <Video className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Full Boardroom Simulation & AI Feedback</h4>
                  <p className="text-xs text-slate-600">Available face-to-face at physical centers or via HD video conference with instant telemetry.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/70 backdrop-blur-md p-3 rounded-xl border border-white/80 shadow-2xs">
                <div className="p-1.5 rounded-lg bg-slate-950 text-[#FDCE45] shrink-0 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Targeted College Question Banks</h4>
                  <p className="text-xs text-slate-600">Custom question sets for Praxis, IIEBM, GIBS, RIIM, Alliance, NDIM & IIMs.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenCounseling({ interest: '1-on-1 Mock Interview Slot', source: 'Interview Prep Section' })}
                className="vintage-btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center gap-2 group shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
                <span>Book 1-on-1 Mock Interview</span>
              </button>

              <button
                onClick={() => onNavigateSubpage('interview-suite')}
                className="vintage-btn-secondary px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer hover:border-[#D49520]/60 shadow-2xs bg-white/80 backdrop-blur-sm"
              >
                <span>Interview Suite Subpage</span>
                <ArrowUpRight className="w-4 h-4 text-slate-700" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: 4 Step Glassmorphism Cards with Visible AI Boardroom Backdrop */}
          <div className="lg:col-span-6 space-y-3.5">
            {steps.map((st, i) => (
              <div 
                key={i}
                className="textured-card-vintage rounded-2xl p-4 sm:p-5 border border-white/90 bg-white/85 backdrop-blur-md hover:bg-white/95 hover:border-[#D49520]/70 flex items-start gap-4 shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-[#D49520]/50 text-[#FDCE45] flex items-center justify-center font-sans font-bold text-xs shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  {st.step}
                </div>
                <div>
                  <h3 className="font-vintage text-base font-bold text-slate-950 mb-1 group-hover:text-black">
                    {st.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
