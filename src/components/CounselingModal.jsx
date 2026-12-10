import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Phone, 
  Mail 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useSiteData } from '../context/SiteDataContext';

export default function CounselingModal({ isOpen, onClose, initialData = {} }) {
  const { submitLead, settings, primaryTelHref, secondaryTelHref } = useSiteData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'PGDM (2 Years Full-Time)',
    city: 'Bangalore',
    collegeInterest: '',
    teacherInterest: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        collegeInterest: initialData.collegeName || '',
        teacherInterest: initialData.teacherName || '',
        program: initialData.programInterest || prev.program
      }));
    }
    if (isOpen) {
      setSubmitted(false);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      await submitLead({
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.city,
        program: formData.program,
        collegeInterest: formData.collegeInterest,
        teacherInterest: formData.teacherInterest,
        sourcePage: window.location.pathname || '/',
        sourceForm: initialData?.source || 'Counseling Modal'
      });
      setSubmitted(true);
      try {
        confetti({
          particleCount: 60,
          spread: 50,
          origin: { y: 0.6 },
          colors: ['#0f172a', '#64748b', '#cbd5e1']
        });
      } catch (err) {}
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="relative w-full max-w-lg bg-[#F8FAFC] border border-[#CBD5E1] rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white text-slate-500 hover:text-black transition-colors cursor-pointer border border-[#CBD5E1] shadow-xs"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center mx-auto font-bold text-xl shadow-md">
              ✓
            </div>

            <h3 className="font-vintage text-2xl font-bold text-slate-950">
              Application & Advisory Request Logged
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
              Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our senior faculty desk will call / WhatsApp you at <strong className="text-slate-900">{formData.phone}</strong> with your <strong>subsidized college application voucher</strong> and GD/PI schedule.
            </p>

            <button
              onClick={onClose}
              className="vintage-btn-primary px-8 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Return to Catalog
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6 space-y-1">
              <span className="text-[10px] font-sans uppercase tracking-widest text-slate-600 font-bold block">
                ADVISORY & FORM SUBSIDY
              </span>
              <h3 className="font-vintage text-2xl font-bold text-slate-950 tracking-tight">
                Request Guidance
              </h3>
              <p className="text-xs text-slate-600">
                Direct faculty advice, institution comparisons, and complimentary GD/PI finish classes.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {formData.collegeInterest && (
                <div className="p-2.5 rounded-xl bg-white border border-[#CBD5E1] text-slate-800 flex items-center justify-between shadow-xs">
                  <span>Selected College: <strong>{formData.collegeInterest}</strong></span>
                  <span className="text-[10px] font-sans bg-slate-900 text-white px-2 py-0.5 rounded font-bold">50% Off</span>
                </div>
              )}

              {formData.teacherInterest && (
                <div className="p-2.5 rounded-xl bg-white border border-[#CBD5E1] text-slate-800 shadow-xs">
                  Target Mentor: <strong>{formData.teacherInterest}</strong> (1-on-1 Consultation)
                </div>
              )}

              <div>
                <label className="block text-xs font-sans uppercase text-slate-700 font-semibold mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] focus:border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans uppercase text-slate-700 font-semibold mb-1">
                    Phone / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#CBD5E1] focus:border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans uppercase text-slate-700 font-semibold mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#CBD5E1] focus:border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans uppercase text-slate-700 font-semibold mb-1">
                    Program
                  </label>
                  <select
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] focus:border-slate-800 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none"
                  >
                    <option value="PGDM (2 Years Full-Time)">PGDM (2-Year Flagship)</option>
                    <option value="Executive PGDM (Working Pros)">Executive PGDM (Working Pros)</option>
                    <option value="Online / Distance MBA">Online / Blended MBA</option>
                    <option value="GD/PI Masterclass Only">GD/PI Masterclass Only</option>
                    <option value="Global MBA 2027">Global MBA 2027</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans uppercase text-slate-700 font-semibold mb-1">
                    Preferred City
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] focus:border-slate-800 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none"
                  >
                    <option value="Bangalore">Bangalore</option>
                    <option value="Pune">Pune</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Any City">Any Top Tier City</option>
                  </select>
                </div>
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer text-xs disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>

              <div className="flex flex-col items-center justify-center gap-1.5 text-[10px] font-sans text-slate-500 text-center pt-1">
                <span>100% PRIVATE • ZERO SPAM ASSURED</span>
                <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-slate-700 font-semibold">
                  <Phone className="w-3 h-3 text-[#D49520]" />
                  <span>Helpline:</span>
                  <a href={primaryTelHref} className="hover:text-black hover:underline">
                    {settings.primaryPhone}
                  </a>
                  <span className="text-slate-400">/</span>
                  <a href={secondaryTelHref} className="hover:text-black hover:underline">
                    {settings.secondaryPhone}
                  </a>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
