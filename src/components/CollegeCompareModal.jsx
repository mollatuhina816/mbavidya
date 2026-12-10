import React from 'react';
import { 
  X, 
  MapPin, 
  Sparkles, 
  Check, 
  Award, 
  GraduationCap, 
  IndianRupee, 
  TrendingUp, 
  Layers, 
  Trash2,
  ExternalLink
} from 'lucide-react';
import YoutubeIcon from './icons/YoutubeIcon';

export default function CollegeCompareModal({ 
  isOpen, 
  onClose, 
  colleges = [], 
  onRemoveCollege, 
  onOpenCounseling, 
  onOpenVideo,
  onSelectCollege
}) {
  if (!isOpen || colleges.length === 0) return null;

  const getInitials = (name) => {
    if (!name) return 'MBA';
    const match = name.match(/\(([A-Za-z0-9]+)\)/);
    if (match) return match[1];
    const words = name.replace(/[^a-zA-Z\s]/g, '').trim().split(/\s+/);
    return words.slice(0, 3).map(w => w[0]).join('').toUpperCase() || 'MBA';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-6xl w-full max-h-[92vh] flex flex-col shadow-[0_25px_70px_rgba(0,0,0,0.25)] border border-slate-300 overflow-hidden text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FDCE45]/20 border border-[#D49520]/40 text-[#8A570A] text-[10px] font-sans uppercase tracking-wider font-bold">
                <Sparkles className="w-3 h-3 text-[#D49520]" />
                INSTITUTIONAL COMPARATIVE MATRIX
              </span>
              <span className="text-xs font-sans text-slate-500 font-semibold">
                {colleges.length} of 4 Colleges Selected
              </span>
            </div>
            <h2 className="font-vintage text-xl sm:text-2xl font-bold text-slate-950 mt-1">
              Side-by-Side B-School Comparison
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Close Comparison"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Comparison Table Matrix */}
        <div className="overflow-x-auto overflow-y-auto p-4 sm:p-6 flex-1">
          <table className="w-full border-collapse min-w-[640px]">
            <thead>
              <tr>
                <th className="w-48 p-3 text-left text-xs font-sans uppercase tracking-wider text-slate-500 bg-slate-100 rounded-l-xl">
                  Metric
                </th>
                {colleges.map((col, idx) => (
                  <th key={idx} className="p-3 text-left w-64 bg-slate-100 last:rounded-r-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-sans text-[#8A570A] font-bold uppercase bg-[#FDCE45]/20 px-2 py-0.5 rounded border border-[#D49520]/40">
                        College #{idx + 1}
                      </span>
                      {colleges.length > 1 && (
                        <button
                          onClick={() => onRemoveCollege(col.name)}
                          className="text-xs text-rose-500 hover:text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
                          title="Remove from comparison"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 text-sm">
              {/* College Card Header Row */}
              <tr>
                <td className="p-3.5 font-bold text-slate-700 text-xs font-sans uppercase bg-slate-50 align-top">
                  Institution
                </td>
                {colleges.map((col, idx) => {
                  const initials = getInitials(col.name);
                  return (
                    <td key={idx} className="p-3.5 align-top">
                      <div className="space-y-3">
                        <div className="h-28 w-full rounded-xl overflow-hidden bg-slate-100 relative border border-slate-200">
                          {col.campusImage ? (
                            <img 
                              src={col.campusImage} 
                              alt={col.name} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-sans text-xs">
                              Campus View
                            </div>
                          )}
                          <div className="absolute -bottom-2.5 left-2.5 w-10 h-10 rounded-xl bg-white border border-slate-300 p-1 shadow-md flex items-center justify-center overflow-hidden">
                            {col.logoUrl && !col.logoUrl.endsWith('logo.png') ? (
                              <img src={col.logoUrl} alt={col.name} className="max-h-full max-w-full object-contain" />
                            ) : (
                              <span className="font-bold font-sans text-[10px] text-slate-800">{initials}</span>
                            )}
                          </div>
                        </div>

                        <div className="pt-2">
                          <h4 
                            onClick={() => {
                              if (onSelectCollege) {
                                onClose();
                                onSelectCollege(col);
                              }
                            }}
                            className="font-vintage text-base font-bold text-slate-900 hover:text-[#B87A14] hover:underline cursor-pointer leading-snug transition-colors"
                          >
                            {col.name}
                          </h4>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-sans">
                            <MapPin className="w-3 h-3 text-[#D49520]" />
                            {col.location}
                          </p>
                        </div>
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* Programs */}
              <tr>
                <td className="p-3.5 font-bold text-slate-700 text-xs font-sans uppercase bg-slate-50">
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                    <span>Programs</span>
                  </div>
                </td>
                {colleges.map((col, idx) => (
                  <td key={idx} className="p-3.5">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-bold text-slate-800 text-xs font-sans">
                      {col.programs || 'MBA, PGDM'}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Accreditations / Approvals */}
              <tr>
                <td className="p-3.5 font-bold text-slate-700 text-xs font-sans uppercase bg-slate-50">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-slate-500" />
                    <span>Approvals</span>
                  </div>
                </td>
                {colleges.map((col, idx) => (
                  <td key={idx} className="p-3.5">
                    <div className="flex flex-wrap gap-1">
                      {col.affiliations && col.affiliations.length > 0 ? (
                        col.affiliations.map((aff, i) => (
                          <span 
                            key={i} 
                            className="px-2 py-0.5 rounded-md bg-[#FDCE45]/20 text-[#8A570A] border border-[#D49520]/40 font-bold text-[10px]"
                          >
                            {aff}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500 text-xs italic">AICTE Approved</span>
                      )}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Total Course Fee */}
              <tr className="bg-amber-50/50">
                <td className="p-3.5 font-bold text-slate-700 text-xs font-sans uppercase bg-amber-50">
                  <div className="flex items-center gap-1.5">
                    <IndianRupee className="w-3.5 h-3.5 text-[#D49520]" />
                    <span>Course Fee</span>
                  </div>
                </td>
                {colleges.map((col, idx) => (
                  <td key={idx} className="p-3.5 font-bold text-slate-900 text-sm font-sans">
                    {col.fee || 'N/A'}
                  </td>
                ))}
              </tr>

              {/* Average Package */}
              <tr>
                <td className="p-3.5 font-bold text-slate-700 text-xs font-sans uppercase bg-slate-50">
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-slate-500" />
                    <span>Average Package</span>
                  </div>
                </td>
                {colleges.map((col, idx) => (
                  <td key={idx} className="p-3.5 font-bold text-emerald-700 text-sm font-sans">
                    {col.avgPackage || 'N/A'}
                  </td>
                ))}
              </tr>

              {/* Highest Package */}
              <tr className="bg-amber-50/50">
                <td className="p-3.5 font-bold text-slate-700 text-xs font-sans uppercase bg-amber-50">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D49520]" />
                    <span>Highest Package</span>
                  </div>
                </td>
                {colleges.map((col, idx) => (
                  <td key={idx} className="p-3.5 font-bold text-[#B87A14] text-sm font-sans">
                    {col.highestPackage || 'N/A'}
                  </td>
                ))}
              </tr>

              {/* Action Buttons Row */}
              <tr>
                <td className="p-3.5 font-bold text-slate-700 text-xs font-sans uppercase bg-slate-50">
                  Actions
                </td>
                {colleges.map((col, idx) => (
                  <td key={idx} className="p-3.5 space-y-2">
                    <button
                      onClick={() => {
                        onClose();
                        if (onSelectCollege) {
                          onSelectCollege(col);
                        } else {
                          onOpenCounseling({ collegeName: col.name, source: 'Comparison Matrix' });
                        }
                      }}
                      className="w-full py-2 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <Sparkles className="w-3 h-3 text-[#FDCE45]" />
                      <span>View Details</span>
                    </button>
                    <button
                      onClick={() => onOpenCounseling({ collegeName: col.name, source: 'Comparison Apply' })}
                      className="w-full py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer transition-colors"
                    >
                      Apply Now
                    </button>
                    {col.videoUrl && onOpenVideo && (
                      <button
                        onClick={() => onOpenVideo(col.videoUrl, col.name)}
                        className="w-full py-1.5 rounded-xl text-xs font-medium text-slate-700 hover:text-red-600 bg-slate-100 hover:bg-red-50 border border-slate-200 hover:border-red-400 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <YoutubeIcon className="w-3.5 h-3.5 text-red-500" />
                        <span>Watch Tour</span>
                      </button>
                    )}
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs font-sans text-slate-500">
          <span>* Placement figures and fee structures sourced from official 2025-26 institutional audits.</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold cursor-pointer transition-colors uppercase tracking-wider border border-slate-300"
          >
            Close Comparison
          </button>
        </div>

      </div>
    </div>
  );
}
