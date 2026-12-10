import React from 'react';
import { 
  ArrowUpRight,
  Sparkles,
  Trophy,
  MapPin
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function OurPrideSection({ onOpenCounseling, onNavigateSubpage }) {
  const { successStories: ourPrideSuccess } = useSiteData();
  return (
    <section id="our-pride" className="py-16 md:py-24 border-b border-[#CBD5E1] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDCE45]/15 border border-[#D49520]/45 text-[#8A570A] text-[11px] font-sans uppercase tracking-[0.2em] font-bold">
              <Trophy className="w-3 h-3 text-[#D49520]" />
              STUDENT OUTCOMES & ADMISSION CONVERTS
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              Our Pride: Success Stories
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Meet real candidates who converted premier B-schools and high-demand specializations through MBA Vidya's personalized counseling and GD/PI mentorship.
            </p>
          </div>

          <button
            onClick={() => onNavigateSubpage('our-pride')}
            className="vintage-btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start md:self-auto cursor-pointer shrink-0 group"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] group-hover:rotate-12 transition-transform" />
            <span>Explore All Success Stories</span>
            <ArrowUpRight className="w-4 h-4 text-slate-300" />
          </button>
        </div>

        {/* Success Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ourPrideSuccess.map((student) => (
            <div
              key={student.id}
              className="vintage-card rounded-2xl p-6 border border-[#CBD5E1] hover:border-[#D49520]/60 flex flex-col justify-between group shadow-xs transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-sans text-slate-600 mb-4">
                  <span className="flex items-center gap-1 font-semibold text-slate-700 bg-[#F1F5F9] px-2.5 py-1 rounded border border-[#CBD5E1] text-[11px]">
                    <MapPin className="w-3 h-3 text-[#D49520]" />
                    {student.location}
                  </span>
                  <span className="font-bold text-[#8A570A] bg-[#FDCE45]/20 border border-[#D49520]/40 px-2 py-0.5 rounded text-[11px]">
                    {student.batch}
                  </span>
                </div>

                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#D49520]/60 shrink-0 shadow-xs bg-slate-100">
                    <img
                      src={student.photo}
                      alt={student.studentName}
                      className="w-full h-full object-cover vintage-image"
                    />
                  </div>
                  <div>
                    <h3 className="font-vintage text-lg font-bold text-slate-950 group-hover:text-black transition-colors">
                      {student.studentName}
                    </h3>
                    <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-snug">
                      {student.specialization}
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-slate-600 mb-4">
                  <div className="text-[10px] font-sans text-slate-500 uppercase font-bold flex items-center justify-between">
                    <span>Admitted B-School:</span>
                    <span className="text-[9px] text-emerald-800 font-bold bg-emerald-100/70 px-1.5 py-0.5 rounded border border-emerald-300">
                      Verified Convert
                    </span>
                  </div>
                  <div className="font-bold text-slate-950 text-sm mt-1 truncate" title={student.college || student.convertedCollege}>
                    {student.college || student.convertedCollege}
                  </div>
                </div>

                <p className="text-xs text-slate-600 italic mb-4 leading-relaxed">
                  "{student.quote}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[10px] font-sans text-slate-500 uppercase font-bold">
                <span>MBA Vidya Mentee</span>
                <span className="text-slate-400 font-semibold">{student.location}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Admission Metrics Banner */}
        <div className="vintage-card rounded-2xl p-6 sm:p-8 border border-[#CBD5E1] grid grid-cols-2 lg:grid-cols-4 gap-6 text-center shadow-md">
          <div>
            <div className="font-vintage text-3xl sm:text-4xl font-bold text-slate-950">100%</div>
            <div className="text-[11px] font-sans text-slate-600 uppercase font-bold mt-1">Verified Convert Assistance</div>
          </div>
          <div>
            <div className="font-vintage text-3xl sm:text-4xl font-bold text-slate-800">98.4%</div>
            <div className="text-[11px] font-sans text-slate-600 uppercase font-bold mt-1">GD/PI Convert Rate</div>
          </div>
          <div>
            <div className="font-vintage text-3xl sm:text-4xl font-bold text-slate-950">64+</div>
            <div className="text-[11px] font-sans text-slate-600 uppercase font-bold mt-1">Partner B-Schools</div>
          </div>
          <div>
            <div className="font-vintage text-3xl sm:text-4xl font-bold text-slate-800">15,000+</div>
            <div className="text-[11px] font-sans text-slate-600 uppercase font-bold mt-1">Students Counseled</div>
          </div>
        </div>

      </div>
    </section>
  );
}
