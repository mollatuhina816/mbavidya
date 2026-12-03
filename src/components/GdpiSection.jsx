import React, { useState } from 'react';
import { 
  Play, 
  X,
  ArrowRight, 
  ArrowUpRight,
  Sparkles,
  Video,
  CheckCircle2,
  ExternalLink,
  Users,
  Mic,
  Brain,
  Target,
  Layers,
  Award,
  Lightbulb,
  ShieldCheck
} from 'lucide-react';

export default function GdpiSection({ onOpenCounseling, onNavigateSubpage }) {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [activeTopic, setActiveTopic] = useState('natural-intelligence');

  const topicCards = [
    {
      id: 'natural-intelligence',
      icon: Brain,
      moduleNumber: '01',
      tag: 'CORE FOUNDATION',
      title: 'Natural Intelligence vs. AI Communication',
      tagline: 'Master spontaneous empathy, emotional nuance, and contextual judgment that algorithms cannot replicate.',
      points: [
        'Nuanced boardroom empathy vs. mechanical AI responses',
        'Formulating high-scoring arguments on technology ethics in IIM GDs',
        'Spontaneous thinking drills under panel scrutiny'
      ]
    },
    {
      id: 'boardroom-case',
      icon: Users,
      moduleNumber: '02',
      tag: 'GROUP ROUNDS',
      title: 'Group Discussion & Boardroom Case Cracking',
      tagline: 'Proven frameworks to initiate, steer, counter-argue, and synthesize chaotic group discussions.',
      points: [
        'The 60-Second impactful opening & closing formula',
        'Steering aggressive GD groups towards structured consensus',
        'Live case-study deconstruction across marketing, finance & strategy'
      ]
    },
    {
      id: 'personal-interview',
      icon: Target,
      moduleNumber: '03',
      tag: 'PI FINISHING',
      title: '1-on-1 Personal Interview & Stress Drills',
      tagline: 'Deconstructing panel psychology, eliminating rehearsed answers, and converting tough interviews.',
      points: [
        'Defending low graduation marks, career switches & gap years',
        'Tackling high-pressure ethical & behavioral stress questions',
        'Polishing your unique "Why MBA & Why This College" story'
      ]
    },
    {
      id: 'vocal-modulation',
      icon: Mic,
      moduleNumber: '04',
      tag: 'SPOKEN PRESENCE',
      title: 'Vocal Modulation & Executive Presence',
      tagline: 'Voice control, deliberate cadence, eliminating verbal fillers, and commanding boardroom body language.',
      points: [
        'Pitch, inflection, and strategic pause techniques',
        'Eliminating filler words ("um", "like", "you know")',
        'Non-verbal composure: eye contact, posture, and hands placement'
      ]
    }
  ];

  const upcomingBatches = [
    {
      title: "Weekend GD/PI Intensive Batch",
      mode: "Online (Live Zoom) & Offline Hubs",
      days: "Saturday & Sunday",
      timings: "10:30 AM - 1:30 PM",
      status: "8 Seats Left"
    },
    {
      title: "Corporate Communication & Executive Presence",
      mode: "Online Interactive LMS",
      days: "Tue, Thu, Fri",
      timings: "7:00 PM - 9:00 PM",
      status: "Open Enrollment"
    },
    {
      title: "7-Day Tier-1 Convert Bootcamp",
      mode: "Physical Classroom & Boardrooms",
      days: "Daily Workshops",
      timings: "Full Day Sessions",
      status: "High Demand"
    }
  ];

  return (
    <section id="gdpi-classes" className="py-16 md:py-24 border-b border-[#CBD5E1] relative overflow-hidden bg-[#ECEEF2]">
      
      {/* Decorative textured grain watermark and ambient golden glow */}
      <div className="absolute inset-0 vintage-grid opacity-35 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[850px] h-[400px] bg-[#FDCE45]/10 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================
            1. SECTION HEADER
           ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDCE45]/20 border border-[#D49520]/45 text-[#8A570A] text-[11px] font-mono uppercase tracking-[0.2em] font-bold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#D49520]" />
              EXECUTIVE FINISHING SCHOOL • ONLINE & OFFLINE
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              GD/PI & Soft Communication Classes
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Master the art of structured arguments, vocal modulation, and case cracking through interactive masterclasses and boardroom simulations.
            </p>
          </div>

          <button
            onClick={() => onNavigateSubpage('gd-pi-prep')}
            className="vintage-btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start md:self-auto cursor-pointer shrink-0 group shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
            <span>Explore GD/PI Subpage</span>
            <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* ========================================================
            2. TWO-COLUMN LAYOUT: ONE PROMINENT VIDEO (LEFT) + ALL TOPIC CARDS (RIGHT)
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
          
          {/* ========================================================
              LEFT COLUMN: THE ONLY VIDEO IN THIS SECTION + DISCUSSION TAKEAWAYS + 1-ON-1 EVALUATION
             ======================================================== */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-4">
            
            {/* 1. Main Featured Masterclass Video Card */}
            <div className="textured-card-vintage rounded-3xl p-5 sm:p-6 border border-white/80 shadow-2xl relative overflow-hidden">
              
              {/* Gold Ambient Shimmer Top Line */}
              <div className="gold-divider-line absolute top-0 left-0 right-0 opacity-60"></div>

              {/* Video Player Box */}
              <div 
                className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 shadow-xl border border-slate-800 group cursor-pointer"
                onClick={() => {
                  if (!isPlayingVideo) setIsPlayingVideo(true);
                }}
              >
                
                {isPlayingVideo ? (
                  <div className="relative w-full h-full cursor-default" onClick={(e) => e.stopPropagation()}>
                    <iframe
                      src="https://www.youtube.com/embed/-r6wng9nChs?autoplay=1&rel=0"
                      title="Can AI Replace Human Communication? Natural Intelligence vs AI | Soft Skills Podcast"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>

                    {/* Floating Close Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPlayingVideo(false);
                      }}
                      className="absolute top-2.5 right-2.5 z-30 p-1.5 rounded-full bg-slate-950/90 text-white hover:bg-red-600 transition-colors shadow-lg cursor-pointer"
                      title="Close Video"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    {/* High-Resolution Poster Image */}
                    <img 
                      src="/assets/video/video_1_ai_comm.jpg" 
                      alt="Can AI Replace Human Communication? Soft Skills Podcast"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 filter brightness-95"
                    />

                    {/* Cinematic Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/40 pointer-events-none"></div>

                    {/* Top Badges & Animated Soundwave */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-white pointer-events-none z-10">
                      <span className="px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-[#D49520]/50 text-[#FDCE45] font-mono text-[10px] font-bold flex items-center gap-1.5 shadow-sm">
                        <Video className="w-3 h-3 text-[#FDCE45]" />
                        MBA VIDYA PODCAST • 1080P HD
                      </span>

                      {/* Equalizer Soundwave Visualizer */}
                      <div className="flex items-end gap-0.5 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20">
                        <span className="w-1 bg-[#FDCE45] rounded-full animate-wave-1"></span>
                        <span className="w-1 bg-white rounded-full animate-wave-2"></span>
                        <span className="w-1 bg-[#FDCE45] rounded-full animate-wave-3"></span>
                        <span className="w-1 bg-white rounded-full animate-wave-4"></span>
                        <span className="w-1 bg-[#FDCE45] rounded-full animate-wave-5"></span>
                      </div>
                    </div>

                    {/* Center Animated Radar Play Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPlayingVideo(true);
                      }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#FDCE45] via-[#D49520] to-[#8A570A] text-slate-950 flex items-center justify-center shadow-[0_0_35px_rgba(253,206,69,0.55)] hover:scale-110 active:scale-95 transition-all cursor-pointer group/btn"
                      aria-label="Play Masterclass Video"
                    >
                      <span className="absolute inset-0 rounded-full border-2 border-[#FDCE45] animate-ping opacity-75 pointer-events-none"></span>
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 text-slate-950 fill-slate-950 ml-1 group-hover/btn:scale-110 transition-transform" />
                    </button>

                    {/* Bottom Video Bar */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-[11px] font-mono pointer-events-none z-10">
                      <span className="text-[#FDCE45] font-bold uppercase tracking-wider flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FDCE45] animate-pulse"></span>
                        22 MIN PODCAST
                      </span>
                      <span className="text-slate-300">Click to Play Inline</span>
                    </div>
                  </>
                )}

              </div>

              {/* Video Title & Takeaway Description */}
              <div className="mt-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FDCE45]/15 border border-[#D49520]/40 text-[#8A570A] text-[10px] font-mono uppercase tracking-widest font-bold">
                    FEATURED GD/PI MASTERCLASS
                  </span>
                  <span className="text-[10px] font-mono text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Trending 2026-27
                  </span>
                </div>

                <h3 className="font-vintage text-xl sm:text-2xl font-bold text-slate-950 leading-snug">
                  Can AI Replace Human Communication? Natural Intelligence vs AI
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  In premier B-School GD/PI rounds, admission panels routinely test candidates on <strong className="text-slate-900 font-semibold">emerging technology vs. human ethics</strong>. This masterclass breaks down the irreplaceable value of <strong className="text-[#8A570A] font-bold">Natural Intelligence</strong>, spontaneous empathy, and boardroom leadership.
                </p>

                {/* Video Action Controls */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                    className="vintage-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-sm group"
                  >
                    <Play className="w-3.5 h-3.5 text-[#FDCE45] group-hover:scale-110 transition-transform" />
                    <span>{isPlayingVideo ? 'Close Player' : 'Watch Masterclass'}</span>
                  </button>

                  <button
                    onClick={() => onOpenCounseling({ 
                      source: 'GD/PI Single Video Masterclass',
                      interest: 'GD/PI & Soft Communication Classes' 
                    })}
                    className="vintage-btn-secondary px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-2xs hover:border-[#D49520]"
                  >
                    <Users className="w-3.5 h-3.5 text-[#D49520]" />
                    <span>Book 1-on-1 Session</span>
                  </button>

                  <a
                    href="https://youtu.be/-r6wng9nChs?si=WiWyy-gOc72VpUD_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl text-xs font-mono text-slate-600 hover:text-black flex items-center gap-1 transition-colors"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>

              </div>

            </div>

            {/* 2. Key Boardroom Discussion Angles Card (Bottom Left - Fills space seamlessly) */}
            <div className="textured-card-vintage rounded-2xl p-4 sm:p-5 border border-[#CBD5E1] bg-white/95 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A570A] font-bold flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-[#D49520]" />
                  WAT & GD DEBATE ANGLES • PANEL CRITERIA
                </span>
                <span className="text-[10px] font-mono text-slate-500 font-semibold bg-slate-100 px-2 py-0.5 rounded">IIM / XLRI Focus</span>
              </div>

              <h4 className="font-vintage text-base font-bold text-slate-950 mb-2.5">
                How To Defend "Natural Intelligence" in GD & WAT
              </h4>
              
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2.5 bg-[#F8FAFC] p-3 rounded-xl border border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-[#FDCE45]/30 text-[#8A570A] font-mono font-bold flex items-center justify-center shrink-0 text-[10px] mt-0.5">1</span>
                  <div>
                    <strong className="text-slate-900 font-semibold">Empathy & Moral Accountability:</strong>
                    <span className="text-slate-600 ml-1">AI synthesizes patterns, but boardroom crises require ethical discretion, intuitive courage, and human responsibility.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 bg-[#F8FAFC] p-3 rounded-xl border border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-[#FDCE45]/30 text-[#8A570A] font-mono font-bold flex items-center justify-center shrink-0 text-[10px] mt-0.5">2</span>
                  <div>
                    <strong className="text-slate-900 font-semibold">Spontaneous Contextual Judgment:</strong>
                    <span className="text-slate-600 ml-1">In high-stakes corporate negotiations, reading micro-expressions and unsaid body language beats pre-trained AI prompts.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Personalized Mock GD/PI Drill Booking Banner (Bottom Left - Matches Modules 03 & 04 height) */}
            <div className="rounded-2xl p-4 sm:p-5 border border-[#D49520]/50 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FDCE45]/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FDCE45]/20 border border-[#FDCE45]/40 text-[#FDCE45] text-[10px] font-mono uppercase tracking-widest font-bold flex items-center gap-1">
                  <Award className="w-3 h-3 text-[#FDCE45]" />
                  1-ON-1 EXECUTIVE EVALUATION
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Slots Open Today
                </span>
              </div>

              <h4 className="font-vintage text-base sm:text-lg font-bold text-white mb-1.5">
                Book Your 1-on-1 Mock PI & GD Evaluation Drill
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Get evaluated by ex-IIM & corporate panelists with recorded video feedback, personalized question drills, and stress test scoring.
              </p>

              {/* Metric highlights */}
              <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 mb-4 text-center">
                <div>
                  <div className="font-vintage text-base font-bold text-[#FDCE45]">98.6%</div>
                  <div className="text-[9px] font-mono text-slate-300 uppercase">Convert Rate</div>
                </div>
                <div className="border-x border-white/10">
                  <div className="font-vintage text-base font-bold text-white">1:1</div>
                  <div className="text-[9px] font-mono text-slate-300 uppercase">Panel Mentors</div>
                </div>
                <div>
                  <div className="font-vintage text-base font-bold text-[#FDCE45]">48-Hr</div>
                  <div className="text-[9px] font-mono text-slate-300 uppercase">Scorecard</div>
                </div>
              </div>

              <button
                onClick={() => onOpenCounseling({ 
                  source: 'GD/PI Left Banner Mock Slot',
                  interest: 'Book 1-on-1 Mock GD/PI Evaluation' 
                })}
                className="w-full vintage-btn-primary py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md group"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
                <span>Schedule Free Mock Evaluation</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-900 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

          {/* ========================================================
              RIGHT COLUMN: ALL TOPIC CARDS SHOWN ON THE RIGHT SIDE
             ======================================================== */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-4">
            
            <div className="flex items-center justify-between pb-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#8A570A] font-bold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#D49520]" />
                GD/PI CURRICULUM TOPICS & FINISHING MODULES
              </span>
              <span className="text-[11px] font-mono text-slate-500">4 Modules</span>
            </div>

            {topicCards.map((topic) => {
              const Icon = topic.icon;
              const isSelected = activeTopic === topic.id;

              return (
                <div
                  key={topic.id}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`textured-card-vintage rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${
                    isSelected 
                      ? 'border-[#D49520] ring-1 ring-[#FDCE45]/50 bg-white shadow-md -translate-y-1' 
                      : 'border-[#CBD5E1] hover:border-[#D49520]/60 bg-white/90 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl transition-colors ${
                        isSelected 
                          ? 'bg-slate-950 text-[#FDCE45]' 
                          : 'bg-[#FDCE45]/20 text-[#8A570A]'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-500">
                          MODULE {topic.moduleNumber} • {topic.tag}
                        </span>
                        <h4 className="font-vintage text-base sm:text-lg font-bold text-slate-950 leading-snug">
                          {topic.title}
                        </h4>
                      </div>
                    </div>

                    <span className="w-2 h-2 rounded-full bg-[#FDCE45] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal mb-3 sm:pl-11">
                    {topic.tagline}
                  </p>

                  {/* Bullet Takeaways */}
                  <div className="sm:pl-11 pt-2 border-t border-slate-100 space-y-1.5">
                    {topic.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 text-[11px] text-slate-700">
                        <CheckCircle2 className="w-3 h-3 text-[#D49520] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>

                  {/* Quick Action */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:pl-11">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCounseling({ 
                          source: `GD/PI Module: ${topic.title}`,
                          interest: `GD/PI Topic: ${topic.title}` 
                        });
                      }}
                      className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-800 hover:text-black flex items-center gap-1 group/btn cursor-pointer"
                    >
                      <span>Inquire This Module</span>
                      <ArrowRight className="w-3 h-3 text-[#D49520] group-hover/btn:translate-x-1 transition-transform" />
                    </button>

                    <span className="text-[10px] font-mono text-slate-500">
                      Live Cohort Ready
                    </span>
                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* ========================================================
            3. TIMETABLE OVERVIEW STRIP
           ======================================================== */}
        <div className="vintage-card rounded-3xl p-6 sm:p-8 border border-[#CBD5E1] shadow-md bg-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FDCE45] animate-pulse"></span>
                ACTIVE BATCH TIMETABLE • 2026-27
              </span>
              <h3 className="font-vintage text-xl font-bold text-slate-950 mt-1">
                Upcoming GD/PI Cohorts
              </h3>
            </div>
            
            <button
              onClick={() => onNavigateSubpage('gd-pi-prep')}
              className="text-xs font-mono uppercase tracking-wider text-slate-800 hover:text-black flex items-center gap-1 cursor-pointer font-bold"
            >
              <span>View Full Syllabus & Centers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
            {upcomingBatches.map((b, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] space-y-2 shadow-xs hover:border-[#D49520]/50 transition-colors">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>{b.days}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                    {b.status}
                  </span>
                </div>
                <h4 className="font-vintage text-sm font-bold text-slate-950">{b.title}</h4>
                <p className="text-xs text-slate-600">{b.mode}</p>
                <div className="text-[11px] font-mono text-slate-500 font-semibold">{b.timings}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
