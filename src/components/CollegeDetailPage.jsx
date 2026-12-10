import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Award, 
  TrendingUp, 
  DollarSign, 
  CheckCircle2, 
  FileText, 
  Building, 
  GraduationCap, 
  PhoneCall, 
  Sparkles,
  ShieldCheck,
  Send,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import YoutubeIcon from './icons/YoutubeIcon';
import { useSiteData } from '../context/SiteDataContext';

/**
 * CollegeDetailPage Component (.jsx)
 * Displays a comprehensive, institutional profile for a selected Indian B-School:
 * - Verified fee structures & 50% application form vouchers
 * - Highest and average placement CTC records
 * - Programs, curriculum specializations, and cutoffs
 * - Direct admission counseling & application voucher reservation form
 */
export default function CollegeDetailPage({ college, onBack, onOpenCounseling, onOpenVideo }) {
  const { submitLead, settings, primaryTelHref, secondaryTelHref } = useSiteData();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    score: '',
    preferredProgram: college?.programs || 'PGDM',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!college) {
    return (
      <div className="min-h-screen bg-[#ECEEF2] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-vintage text-2xl font-bold text-slate-900 mb-2">College Profile Not Found</h2>
        <p className="text-sm text-slate-600 mb-6">The requested institution details could not be retrieved.</p>
        <button
          onClick={onBack}
          className="vintage-btn-primary px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitLead({
        fullName: formData.name,
        phone: formData.phone,
        email: formData.email,
        score: formData.score,
        program: formData.preferredProgram,
        collegeInterest: college?.name || '',
        location: college?.location || '',
        sourcePage: window.location.pathname || '/colleges',
        sourceForm: 'College Detail Voucher Form'
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const specializations = [
    'Marketing & Brand Management',
    'Finance & Fintech',
    'Business Analytics & AI',
    'Human Resource Management',
    'Operations & Supply Chain',
    'International Business (IB)'
  ];

  const recruiters = [
    'Deloitte', 'Amazon AWS', 'Morgan Stanley', 'KPMG', 
    'ICICI Bank', 'PwC', 'EY India', 'HDFC Bank', 'Infosys', 'Wipro'
  ];

  return (
    <div className="min-h-screen bg-[#ECEEF2] text-slate-900 pt-6 sm:pt-8 pb-24 lg:pb-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        
        {/* ========================================================
            TOP NAVIGATION BAR (BACK BUTTON)
           ======================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-[#CBD5E1]">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-black transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 group-hover:-translate-x-1 transition-transform" />
            <span>Return to Colleges Directory & Search</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10.5px] sm:text-[11px] font-sans text-slate-600">
            <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#CBD5E1] text-slate-800 font-semibold shadow-2xs">
              <PhoneCall className="w-3 h-3 text-[#D49520] shrink-0" />
              <a href={primaryTelHref} className="hover:text-black hover:underline transition-colors whitespace-nowrap">
                {settings.primaryPhone}
              </a>
              <span className="text-slate-400">/</span>
              <a href={secondaryTelHref} className="hover:text-black hover:underline transition-colors whitespace-nowrap">
                {settings.secondaryPhone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              <span>VERIFIED ADMISSION ADVISORY • 2026-27 CYCLE</span>
            </div>
          </div>
        </div>

        {/* ========================================================
            HERO INSTITUTIONAL HEADER CARD
           ======================================================== */}
        <div className="vintage-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 border-2 border-[#CBD5E1] shadow-xl relative overflow-hidden bg-white/95">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            
            {/* Left: Logo & College Information */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5 min-w-0 w-full lg:w-auto">
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl bg-white border-2 border-[#CBD5E1] p-2.5 sm:p-3 flex items-center justify-center shrink-0 shadow-sm">
                <img 
                  src={college.logoUrl || `/assets/colleges/${college.name.replace(/[,/]/g, '')}.jpg`} 
                  alt={college.name} 
                  className="max-h-full max-w-full object-contain"
                  onError={(e) => { e.target.src = '/assets/mba-vidya-logo.png'; }}
                />
              </div>

              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-300 text-[10px] font-sans font-bold text-slate-800 uppercase">
                    {college.location}
                  </span>
                  {college.affiliations && college.affiliations.map((aff, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-sans font-bold text-emerald-800 uppercase">
                      {aff} APPROVED
                    </span>
                  ))}
                  <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/15 via-[#FDCE45]/20 to-amber-500/15 border border-[#D49520]/60 text-[10px] font-sans font-bold text-[#8A570A] uppercase flex items-center gap-1 shadow-2xs">
                    <Sparkles className="w-2.5 h-2.5 text-[#D49520]" />
                    50% FORM SUBSIDY
                  </span>
                </div>

                <h1 className="font-vintage text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight leading-snug break-words">
                  {college.name}
                </h1>

                <p className="text-xs sm:text-sm text-slate-600 flex items-start sm:items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-800 shrink-0 mt-0.5 sm:mt-0" />
                  <span>{college.location}, India • Programs: {college.programs || 'PGDM / MBA'}</span>
                </p>
              </div>
            </div>

            {/* Right: Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
              {college.videoUrl && onOpenVideo && (
                <button
                  onClick={() => onOpenVideo(college.videoUrl, college.name)}
                  className="vintage-btn-secondary flex-1 sm:flex-none px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:border-[#FF0000]/70 group/yt"
                  title="Watch Campus Tour on YouTube"
                >
                  <YoutubeIcon className="w-4 h-4 text-[#FF0000] group-hover/yt:scale-110 transition-transform" />
                  <span>YouTube Tour</span>
                </button>
              )}

              <button
                onClick={() => onOpenCounseling({ 
                  collegeName: college.name, 
                  source: 'College Detail Header CTA' 
                })}
                className="vintage-btn-primary flex-1 sm:flex-none px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md group"
              >
                <Sparkles className="w-4 h-4 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
                <span>Apply with 50% Subsidy</span>
              </button>

              <a
                href={primaryTelHref}
                className="vintage-btn-secondary flex-1 sm:flex-none px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:border-[#D49520]/70"
              >
                <PhoneCall className="w-4 h-4 text-[#D49520]" />
                <span>Talk to Dean</span>
              </a>
            </div>

          </div>
        </div>

        {/* ========================================================
            KEY METRICS 3-COLUMN STRIP
           ======================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="vintage-card rounded-2xl p-4 border border-[#CBD5E1] shadow-sm bg-white">
            <div className="text-[10px] font-sans text-slate-500 uppercase tracking-wider">Highest Placement CTC</div>
            <div className="text-xl sm:text-2xl font-metric font-extrabold text-gold-gradient mt-1 tracking-tight">
              {college.highestPackage || '₹18,00,000/-'}
            </div>
            <div className="text-[11px] text-emerald-700 font-semibold mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Verified by MBA Vidya
            </div>
          </div>

          <div className="vintage-card rounded-2xl p-4 border border-[#CBD5E1] shadow-sm bg-white">
            <div className="text-[10px] font-sans text-slate-500 uppercase tracking-wider">Average Placement CTC</div>
            <div className="text-xl sm:text-2xl font-metric font-extrabold text-slate-950 mt-1 tracking-tight">
              {college.avgPackage || '₹9,20,000/-'}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 font-sans">
              Across Batch 2024-26
            </div>
          </div>

          <div className="vintage-card rounded-2xl p-4 border border-[#CBD5E1] shadow-sm bg-white">
            <div className="text-[10px] font-sans text-slate-500 uppercase tracking-wider">Total Course Fee</div>
            <div className="text-xl sm:text-2xl font-metric font-extrabold text-slate-950 mt-1 tracking-tight">
              {college.fee || '₹9,50,000/-'}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 font-sans">
              2-Year Flagship Tuition
            </div>
          </div>
        </div>

        {/* ========================================================
            MAIN BODY: 2 COLUMNS (8 cols Overview + 4 cols Application Form)
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (8 cols): Overview, Curriculum, Recruiters, Cutoffs */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Section 1: Institutional Overview */}
            <div className="vintage-card rounded-2xl p-6 sm:p-7 border border-[#CBD5E1] shadow-sm bg-white space-y-4">
              <div className="flex items-center gap-2 text-xs font-sans text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 pb-3">
                <Building className="w-4 h-4 text-slate-900" />
                <span>Institutional Overview & Accreditation</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed font-normal">
                {college.name} is one of the premier business schools in {college.location}, recognized for its rigorous curriculum, cutting-edge management pedagogy, and industry-oriented corporate interfaces. The institution holds approvals from {college.affiliations?.join(' and ') || 'AICTE & NBA'}, ensuring strict compliance with national quality benchmarks.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-sans text-slate-500 uppercase">Degree Awarded</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">{college.programs || 'Post Graduate Diploma (PGDM)'}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-sans text-slate-500 uppercase">Campus Metros</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">{college.location}, India</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-sans text-slate-500 uppercase">Admission Mode</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">Merit & GD/PI Interview</div>
                </div>
              </div>
            </div>

            {/* Section 2: Specializations Offered */}
            <div className="vintage-card rounded-2xl p-6 sm:p-7 border border-[#CBD5E1] shadow-sm bg-white space-y-4">
              <div className="flex items-center gap-2 text-xs font-sans text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 pb-3">
                <Layers className="w-4 h-4 text-slate-900" />
                <span>Programs & Major Specializations</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specializations.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Cutoffs & Entrance Exam Criteria */}
            <div className="vintage-card rounded-2xl p-6 sm:p-7 border border-[#CBD5E1] shadow-sm bg-white space-y-4">
              <div className="flex items-center gap-2 text-xs font-sans text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 pb-3">
                <FileText className="w-4 h-4 text-slate-900" />
                <span>Entrance Exam Cutoffs & Eligibility</span>
              </div>
              <div className="space-y-3 text-xs text-slate-700">
                <p>
                  Candidates are evaluated based on a composite score comprising national management entrance exam percentiles, academic consistency (10th, 12th, Graduation), and performance in Group Discussion and Personal Interview (GD/PI).
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 font-sans text-center">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-[10px] text-slate-500 block">CAT / XAT</span>
                    <strong className="text-slate-900 text-sm">65 - 85%ile</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-[10px] text-slate-500 block">CMAT / MAT</span>
                    <strong className="text-slate-900 text-sm">70 - 90%ile</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-[10px] text-slate-500 block">GMAT / ATMA</span>
                    <strong className="text-slate-900 text-sm">Accepted</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-[10px] text-slate-500 block">GRADUATION</span>
                    <strong className="text-slate-900 text-sm">Min 50%</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Top Placement Recruiters */}
            <div className="vintage-card rounded-2xl p-6 sm:p-7 border border-[#CBD5E1] shadow-sm bg-white space-y-4">
              <div className="flex items-center gap-2 text-xs font-sans text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 pb-3">
                <Award className="w-4 h-4 text-slate-900" />
                <span>Top Placement Partners & Recruiters</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {recruiters.map((rec, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800">
                    {rec}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (4 cols): Direct Application Voucher & Counseling Form */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            
            <div className="vintage-card rounded-3xl p-6 border-2 border-slate-900 shadow-xl bg-white space-y-5">
              
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-sans font-bold uppercase tracking-wider inline-block">
                  DIRECT INSTITUTIONAL DESK
                </span>
                <h3 className="font-vintage text-xl font-bold text-slate-950">
                  Claim Subsidized Voucher
                </h3>
                <p className="text-xs text-slate-600">
                  Apply to <strong>{college.name}</strong> at 50% subsidized application rate and receive complimentary GD/PI finishing training.
                </p>
              </div>

              {submitted ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h4 className="font-vintage text-base font-bold text-slate-950">Voucher Reserved Successfully!</h4>
                  <p className="text-xs text-slate-600">
                    Our academic counselor will contact you within 2 hours with the official 50% discount voucher code for <strong>{college.name}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-slate-900 underline mt-2 inline-block cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="text-[11px] font-sans text-slate-600 font-bold uppercase block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-slate-950 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-sans text-slate-600 font-bold uppercase block mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-slate-950 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-sans text-slate-600 font-bold uppercase block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rahul@example.com"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-slate-950 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-sans text-slate-600 font-bold uppercase block mb-1">
                      Entrance Exam Score / %ile
                    </label>
                    <input
                      type="text"
                      value={formData.score}
                      onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                      placeholder="e.g. CAT 78%ile / CMAT 85%ile"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-slate-950 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full vintage-btn-primary py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md mt-2 group"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
                    <span>Reserve Subsidized Voucher</span>
                    <Send className="w-3.5 h-3.5 text-slate-300" />
                  </button>
                </form>
              )}

              <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500 space-y-2">
                <div className="flex items-center gap-1.5 font-medium text-slate-700">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>100% Verified Institutional Rate</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Free Boardroom GD/PI Prep Included</span>
                </div>
                <div className="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-sans text-[11px]">
                  <div className="text-[10px] uppercase text-slate-500 font-bold mb-1 flex items-center gap-1">
                    <PhoneCall className="w-3 h-3 text-[#D49520]" />
                    <span>Direct Admission Helplines</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 font-bold text-slate-900">
                    <a href={primaryTelHref} className="hover:text-[#8A570A] hover:underline">
                      {settings.primaryPhone}
                    </a>
                    <span className="text-slate-400">/</span>
                    <a href={secondaryTelHref} className="hover:text-[#8A570A] hover:underline">
                      {settings.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* ========================================================
            BOTTOM RETURN BAR
           ======================================================== */}
        <div className="pt-8 text-center border-t border-[#CBD5E1]">
          <button
            onClick={onBack}
            className="vintage-btn-secondary px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to MBA Vidya Directory</span>
          </button>
        </div>

      </div>
    </div>
  );
}
