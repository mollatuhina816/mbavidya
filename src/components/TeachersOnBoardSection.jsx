import React, { useState } from 'react';
import {
  Calendar,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Brain,
  MessageSquare,
  Users,
  Award,
  CheckCircle2,
  Quote,
  Target,
  PhoneCall,
  GraduationCap,
  ChevronRight,
  Star
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const EXPERTISE_ICONS = [GraduationCap, Brain, BookOpen, Users, MessageSquare];

export default function TeachersOnBoardSection({ onOpenCounseling, onNavigateSubpage }) {
  const { teachers: teachersOnBoard, settings, primaryTelHref } = useSiteData();
  const teacher = teachersOnBoard[0];
  const [activeTab, setActiveTab] = useState('about');
  const [selectedExpertiseIdx, setSelectedExpertiseIdx] = useState(0);

  if (!teacher) return null;

  const tabs = [
    { id: 'about', label: 'About & Philosophy', icon: BookOpen },
    { id: 'expertise', label: 'Areas of Expertise (5)', icon: Brain },
    { id: 'why', label: 'Why Sajal Mitra?', icon: Award },
    { id: 'objective', label: 'Ultimate Objective', icon: Target },
  ];

  const handleSelectPillar = (idx) => {
    setSelectedExpertiseIdx(idx);
    setActiveTab('expertise');
  };

  return (
    <section
      id="teachers-on-board"
      className="py-16 md:py-24 border-b border-[#CBD5E1] bg-gradient-to-b from-[#E5E9EE] via-[#ECEEF2] to-[#E2E6EC] relative overflow-hidden"
    >
      {/* Subtle Architectural Background Accents */}
      <div className="absolute top-12 -left-24 w-96 h-96 rounded-full bg-[#FDCE45]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 -right-24 w-96 h-96 rounded-full bg-slate-400/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* ========================================================
            1. SECTION HEADER
           ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D49520]/50 text-[#8A570A] text-[11px] font-sans uppercase tracking-[0.2em] font-bold shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#D49520] animate-ping" />
              CHIEF MENTOR ON BOARD • 1-ON-1 GUIDANCE
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              Teachers on Board
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Learn directly from our flagship mentor — combining 20+ years of verbal mastery, competitive exam precision, and executive communication coaching.
            </p>
          </div>

          <button
            onClick={() => onNavigateSubpage('teachers-on-board')}
            className="vintage-btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start md:self-auto cursor-pointer shrink-0 group shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
            <span>Open Complete Faculty Dossier</span>
            <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* ========================================================
            2. FLAGSHIP SINGLE-MENTOR SPOTLIGHT STAGE (12-COL ASYMMETRIC)
           ======================================================== */}
        <div className="rounded-[2rem] bg-white/95 backdrop-blur-xl border border-[#CBD5E1] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)] overflow-hidden relative">
          {/* Animated Top Gold Shimmer Ribbon */}
          <div className="h-1.5 w-full bg-gradient-to-r from-slate-900 via-[#FDCE45] to-slate-900 relative overflow-hidden">
            <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-mentor-shimmer" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* ====================================================
                LEFT STAGE (5 COLS): LIVING PORTRAIT FRAME & METRICS
               ==================================================== */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-[#E9EEF5] border-b lg:border-b-0 lg:border-r border-[#CBD5E1] flex flex-col justify-between gap-6 relative overflow-hidden">
              {/* Decorative subtle grid */}
              <div className="absolute inset-0 vintage-grid opacity-30 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                {/* Availability & Rating Bar */}
                <div className="flex items-center justify-between gap-2 text-[11px] font-sans">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    ACCEPTING MENTEES
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-900 font-bold shadow-2xs">
                    <Star className="w-3.5 h-3.5 fill-[#FDCE45] text-[#D49520]" />
                    {teacher.rating}
                  </span>
                </div>

                {/* Living Portrait Container with Rotating Seal & Breathing Halo */}
                <div className="relative mx-auto max-w-[260px] sm:max-w-[310px] pt-2 space-y-4">
                  {/* Rotating Circular Academic Stamp Seal */}
                  <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-6 z-20 w-20 h-20 sm:w-24 sm:h-24 pointer-events-none select-none">
                    <svg
                      viewBox="0 0 120 120"
                      className="w-full h-full animate-rotate-badge drop-shadow-sm"
                    >
                      <defs>
                        <path
                          id="sajalSealPath"
                          d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                        />
                      </defs>
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="rgba(15,23,42,0.92)"
                        stroke="#FDCE45"
                        strokeWidth="1.5"
                      />
                      <text
                        fill="#FDCE45"
                        fontSize="8.8"
                        fontWeight="700"
                        letterSpacing="2.2"
                        fontFamily="Inter, system-ui, sans-serif"
                      >
                        <textPath href="#sajalSealPath" startOffset="0%">
                          • 20 YRS EXCELLENCE • 15,000+ MENTORED
                        </textPath>
                      </text>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-[#FDCE45]" />
                    </div>
                  </div>

                  {/* Portrait Image Frame */}
                  <div className="relative rounded-[2rem] p-2 bg-gradient-to-br from-[#FDCE45] via-[#D49520]/60 to-slate-800 animate-halo-breath group">
                    <div className="relative rounded-[1.6rem] overflow-hidden aspect-[4/4.2] bg-slate-900">
                      <img
                        src={teacher.image}
                        alt={teacher.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {/* Bottom Subtle Editorial Vignette */}
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3.5 left-4 right-4 text-white">
                        <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#FDCE45] font-bold">
                          CHIEF MENTOR
                        </div>
                        <div className="font-vintage text-xl font-extrabold tracking-tight text-white">
                          {teacher.name}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Animated Metric Stat Pods cleanly positioned beneath portrait (zero overlap) */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="px-3.5 py-2.5 rounded-2xl bg-white border border-[#D49520]/50 shadow-lg text-center animate-vintage-float">
                      <div className="font-metric text-xl font-extrabold text-slate-950 leading-none">
                        20<span className="text-[#D49520]">+</span> Yrs
                      </div>
                      <div className="text-[9px] font-sans uppercase tracking-wider text-slate-500 font-bold mt-1">
                        Teaching Excellence
                      </div>
                    </div>

                    <div className="px-3.5 py-2.5 rounded-2xl bg-slate-950 border border-[#FDCE45]/60 shadow-lg text-center animate-vintage-float-reverse">
                      <div className="font-metric text-xl font-extrabold text-[#FDCE45] leading-none">
                        15,000+
                      </div>
                      <div className="text-[9px] font-sans uppercase tracking-wider text-slate-300 font-bold mt-1">
                        Students Mentored
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action CTA Stack */}
              <div className="relative z-10 pt-3 space-y-2.5">
                <button
                  onClick={() =>
                    onOpenCounseling({
                      source: `Chief Mentor Guidance (${teacher.name})`,
                      teacherName: teacher.name,
                      specialization: teacher.specialization,
                    })
                  }
                  className="w-full py-3.5 px-5 rounded-2xl text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer flex items-center justify-center gap-2 shadow-lg group"
                >
                  <Calendar className="w-4 h-4 text-[#FDCE45] group-hover:scale-110 transition-transform" />
                  <span>Book 1-on-1 Session with Sajal Mitra</span>
                </button>

                <a
                  href={primaryTelHref}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-sans font-bold text-slate-800 bg-white hover:bg-slate-50 border border-[#CBD5E1] hover:border-[#D49520] transition-all flex items-center justify-center gap-2 shadow-2xs"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#D49520]" />
                  <span>Direct Desk: {settings.primaryPhone}</span>
                </a>
              </div>
            </div>

            {/* ====================================================
                RIGHT STAGE (7 COLS): INTERACTIVE ANIMATED DOSSIER
               ==================================================== */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Identity Title & Role Chips */}
                <div className="space-y-3 pb-4 border-b border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-vintage text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight uppercase">
                      {teacher.name}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[#FDCE45]/20 border border-[#D49520]/40 text-[#8A570A] text-[10px] font-sans font-bold uppercase tracking-wider">
                      Transforming Potential into Performance
                    </span>
                  </div>

                  {/* Role Pills */}
                  <div className="flex flex-wrap gap-2">
                    {teacher.roles.map((role, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-800"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D49520]" />
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Animated Tab Bar */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`sm:flex-1 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer text-center leading-tight ${
                          isActive
                            ? 'bg-slate-950 text-[#FDCE45] shadow-md ring-1 ring-[#FDCE45]/50'
                            : 'text-slate-600 hover:text-slate-950 hover:bg-white/80'
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#FDCE45]' : 'text-slate-500'}`} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* ================================================
                    DYNAMIC TAB CONTENT WITH UNIQUE REVEAL ANIMATION
                   ================================================ */}
                <div key={activeTab} className="animate-mentor-reveal min-h-[340px]">
                  {/* TAB 1: ABOUT ME & TEACHING PHILOSOPHY */}
                  {activeTab === 'about' && (
                    <div className="space-y-5">
                      <div className="space-y-3">
                        <div className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold text-[#8A570A] flex items-center gap-2">
                          <span className="w-5 h-0.5 bg-[#D49520]" />
                          ABOUT ME
                        </div>
                        {teacher.aboutParagraphs.map((para, i) => (
                          <p
                            key={i}
                            className="text-xs sm:text-sm text-slate-700 leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      {/* Signature Teaching Philosophy Spotlight Card */}
                      <div className="relative rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-[#162033] text-white border border-[#D49520]/50 shadow-lg overflow-hidden">
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#FDCE45]/10 rounded-full blur-2xl pointer-events-none" />
                        <div className="flex items-center gap-2 text-[10px] font-sans uppercase tracking-[0.2em] text-[#FDCE45] font-bold mb-2.5">
                          <Quote className="w-3.5 h-3.5 text-[#FDCE45]" />
                          MY TEACHING PHILOSOPHY
                        </div>
                        <blockquote className="font-editorial italic text-base sm:text-lg text-[#FDCE45] leading-snug mb-3">
                          “{teacher.philosophy.quote}”
                        </blockquote>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {teacher.philosophy.description}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: AREAS OF EXPERTISE (INTERACTIVE 5-DOMAIN EXPLORER) */}
                  {activeTab === 'expertise' && (
                    <div className="space-y-4">
                      <div className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold text-[#8A570A] flex items-center gap-2">
                        <span className="w-5 h-0.5 bg-[#D49520]" />
                        AREAS OF EXPERTISE — SELECT A DOMAIN
                      </div>

                      {/* 5 Compact Selector Pills */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {teacher.areasOfExpertise.map((area, idx) => {
                          const Icon = EXPERTISE_ICONS[idx] || Sparkles;
                          const isSelected = selectedExpertiseIdx === idx;
                          return (
                            <button
                              key={area.number}
                              type="button"
                              onClick={() => setSelectedExpertiseIdx(idx)}
                              className={`text-left p-3 rounded-xl border transition-all duration-300 cursor-pointer flex items-center gap-3 ${
                                idx === teacher.areasOfExpertise.length - 1 ? 'sm:col-span-2' : ''
                              } ${
                                isSelected
                                  ? 'bg-slate-950 text-white border-[#D49520] shadow-md'
                                  : 'bg-slate-50 hover:bg-white text-slate-800 border-slate-200 hover:border-[#D49520]/60'
                              }`}
                            >
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-sans text-xs font-bold ${
                                  isSelected
                                    ? 'bg-[#FDCE45] text-slate-950'
                                    : 'bg-white border border-slate-200 text-[#8A570A]'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="text-[10px] font-sans uppercase opacity-70">
                                  Domain {area.number}
                                </div>
                                <div className="text-xs font-bold leading-snug">
                                  {area.title}
                                </div>
                              </div>
                              <ChevronRight
                                className={`w-4 h-4 shrink-0 transition-transform ${
                                  isSelected ? 'text-[#FDCE45] translate-x-0.5' : 'text-slate-400'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      {/* Selected Expertise Detail Stage */}
                      {(() => {
                        const activeArea = teacher.areasOfExpertise[selectedExpertiseIdx];
                        return (
                          <div
                            key={activeArea.number}
                            className="animate-mentor-reveal p-5 rounded-2xl bg-[#F8FAFC] border-2 border-[#D49520]/40 space-y-3 shadow-xs"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-sans font-bold text-[#8A570A] bg-[#FDCE45]/25 px-2.5 py-0.5 rounded-lg border border-[#D49520]/40">
                                {activeArea.number} • {activeArea.shortTag}
                              </span>
                            </div>
                            <h4 className="font-vintage text-lg sm:text-xl font-bold text-slate-950">
                              {activeArea.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {activeArea.description}
                            </p>
                            {activeArea.bullets && activeArea.bullets.length > 0 && (
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                                {activeArea.bullets.map((b, bi) => (
                                  <li
                                    key={bi}
                                    className="flex items-start gap-2 p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-2xs"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* TAB 3: WHY LEARN WITH SAJAL MITRA? */}
                  {activeTab === 'why' && (
                    <div className="space-y-4">
                      <div className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold text-[#8A570A] flex items-center gap-2">
                        <span className="w-5 h-0.5 bg-[#D49520]" />
                        WHY LEARN WITH SAJAL MITRA?
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {teacher.whyLearn.map((point, idx) => (
                          <div
                            key={idx}
                            className={`p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#D49520]/70 hover:bg-white hover:-translate-y-0.5 transition-all duration-300 shadow-2xs flex items-start gap-3 ${
                              idx === teacher.whyLearn.length - 1 ? 'sm:col-span-2' : ''
                            }`}
                          >
                            <span className="w-7 h-7 rounded-xl bg-[#FDCE45]/25 border border-[#D49520]/40 text-[#8A570A] font-sans text-xs font-extrabold flex items-center justify-center shrink-0">
                              0{idx + 1}
                            </span>
                            <p className="text-xs sm:text-sm font-medium text-slate-800 leading-snug pt-0.5">
                              {point}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 4: THE ULTIMATE OBJECTIVE */}
                  {activeTab === 'objective' && (
                    <div className="space-y-5">
                      <div className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold text-[#8A570A] flex items-center gap-2">
                        <span className="w-5 h-0.5 bg-[#D49520]" />
                        THE ULTIMATE OBJECTIVE
                      </div>

                      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-[#131C2E] border border-[#D49520]/50 text-center space-y-4 shadow-xl">
                        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 font-vintage text-2xl sm:text-3xl font-extrabold tracking-tight">
                          <span className="text-white animate-kinetic-1">
                            {teacher.ultimateObjective.triad[0]}
                          </span>
                          <span className="text-[#FDCE45]">•</span>
                          <span className="text-[#FDCE45] animate-kinetic-2">
                            {teacher.ultimateObjective.triad[1]}
                          </span>
                          <span className="text-[#FDCE45]">•</span>
                          <span className="text-white animate-kinetic-3">
                            {teacher.ultimateObjective.triad[2]}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                          {teacher.ultimateObjective.description}
                        </p>

                        <div className="pt-3 border-t border-slate-800">
                          <span className="text-[11px] font-sans uppercase tracking-[0.22em] font-bold text-[#FDCE45]">
                            {teacher.closingSignature}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Signature Strip inside Right Panel */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-[11px] font-sans">
                <span className="font-bold text-slate-900 tracking-wider uppercase">
                  {teacher.closingSignature}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab(activeTab === 'expertise' ? 'why' : 'expertise')}
                  className="text-[#8A570A] hover:text-black font-bold flex items-center gap-1 cursor-pointer group"
                >
                  <span>
                    {activeTab === 'expertise' ? 'Explore Why Sajal Mitra' : 'Explore All 5 Expertise Areas'}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. ALWAYS-VISIBLE 5-PILLAR INTERACTIVE EXPERTISE DOCK
               Clicking any card jumps directly to that expertise domain!
           ======================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {teacher.areasOfExpertise.map((area, idx) => {
            const Icon = EXPERTISE_ICONS[idx] || Sparkles;
            const isHighlighted = activeTab === 'expertise' && selectedExpertiseIdx === idx;
            return (
              <button
                key={area.number}
                type="button"
                onClick={() => handleSelectPillar(idx)}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer group hover:-translate-y-1 flex flex-col justify-between gap-2.5 ${
                  idx === teacher.areasOfExpertise.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                } ${
                  isHighlighted
                    ? 'bg-slate-950 text-white border-[#FDCE45] shadow-lg'
                    : 'bg-white/90 hover:bg-white text-slate-900 border-[#CBD5E1] hover:border-[#D49520] shadow-xs hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                      isHighlighted
                        ? 'bg-[#FDCE45] text-slate-950'
                        : 'bg-slate-100 group-hover:bg-[#FDCE45]/25 text-slate-800 group-hover:text-[#8A570A]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span
                    className={`font-sans text-xs font-extrabold ${
                      isHighlighted ? 'text-[#FDCE45]' : 'text-slate-400 group-hover:text-[#D49520]'
                    }`}
                  >
                    {area.number}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-bold leading-snug">{area.title}</div>
                  <div
                    className={`text-[10px] font-sans mt-1 ${
                      isHighlighted ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {area.shortTag}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ========================================================
            4. KINETIC OBJECTIVE RIBBON (THINK • SPEAK • PERFORM)
           ======================================================== */}
        <div className="rounded-2xl bg-slate-950 border border-[#D49520]/50 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 font-vintage text-lg sm:text-xl font-bold tracking-tight">
            <span className="text-white animate-kinetic-1">Think Better.</span>
            <span className="text-[#FDCE45]">•</span>
            <span className="text-[#FDCE45] animate-kinetic-2">Speak Better.</span>
            <span className="text-[#FDCE45]">•</span>
            <span className="text-white animate-kinetic-3">Perform Better.</span>
          </div>
          <span className="text-[11px] font-sans uppercase tracking-[0.18em] text-slate-300 font-semibold text-center sm:text-right">
            {teacher.closingSignature}
          </span>
        </div>
      </div>
    </section>
  );
}
