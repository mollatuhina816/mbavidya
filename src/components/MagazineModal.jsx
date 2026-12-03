import React, { useEffect } from 'react';
import { X, Download } from 'lucide-react';

export default function MagazineModal({ isOpen, onClose, issue, onOpenCounseling }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !issue) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-[#F8FAFC] border border-[#CBD5E1] rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#CBD5E1] bg-white">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-700 font-bold">
              MANAGEMENT TIMES JOURNAL • {issue.edition}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:text-black transition-colors cursor-pointer border border-[#CBD5E1]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="w-full sm:w-44 h-56 rounded-2xl overflow-hidden shrink-0 border border-[#CBD5E1] shadow-xs">
              <img
                src={issue.coverImage}
                alt={issue.title}
                className="w-full h-full object-cover vintage-image"
              />
            </div>

            <div className="space-y-3">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold bg-slate-900 text-white shadow-xs">
                {issue.coverTag}
              </span>

              <h2 className="font-vintage text-xl sm:text-2xl font-bold text-slate-950">
                {issue.title}
              </h2>

              <p className="text-xs text-slate-600 leading-relaxed">
                {issue.description}
              </p>

              <div className="text-[11px] font-mono text-slate-500 pt-1">
                <span>{issue.readTime}</span> • <span>{issue.downloads}</span>
              </div>
            </div>
          </div>

          {/* Table of Contents */}
          <div className="p-4 rounded-xl bg-white border border-[#CBD5E1] space-y-2 shadow-xs">
            <div className="text-[10px] font-mono uppercase text-slate-600 font-bold">Core Research Themes:</div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {issue.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-slate-400">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onOpenCounseling({ 
                  source: `Download E-Magazine (${issue.title})`,
                  interest: `PDF Download: ${issue.title}` 
                });
              }}
              className="w-full sm:flex-1 py-3 rounded-xl vintage-btn-primary text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF E-Magazine (Free)</span>
            </button>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 rounded-xl vintage-btn-secondary text-xs font-mono uppercase tracking-wider cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
