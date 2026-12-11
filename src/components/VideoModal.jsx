import React, { useEffect } from 'react';
import { X, Video } from 'lucide-react';

export default function VideoModal({ isOpen, onClose, videoUrl, title }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !videoUrl) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-[#F8FAFC] border border-[#CBD5E1] rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#CBD5E1] bg-white">
          <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-wider text-slate-900 font-bold">
            <Video className="w-4 h-4 text-slate-700" />
            <span className="truncate">{title || 'Campus Tour & B-School Walkthrough'}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:text-black transition-colors cursor-pointer border border-[#CBD5E1]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Embed */}
        <div className="relative w-full aspect-video bg-black">
          <iframe
            src={videoUrl}
            title={title || 'Campus Tour'}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* Bottom Banner */}
        <div className="px-5 py-2.5 bg-white flex items-center justify-between text-[11px] font-sans text-slate-600 border-t border-[#CBD5E1]">
          <span>AUTHENTIC CAMPUS MEDIA</span>
          <span className="text-slate-900 font-bold">ADMISSIONS 2027-28</span>
        </div>
      </div>
    </div>
  );
}
