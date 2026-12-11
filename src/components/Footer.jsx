import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin 
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Footer({ onOpenCounseling, onSelectCity, onNavigateSubpage }) {
  const { settings, primaryTelHref, secondaryTelHref } = useSiteData();
  const topCities = [
    'Bangalore', 'Pune', 'Kolkata', 'New Delhi', 'Mumbai', 
    'Greater Noida', 'Hyderabad', 'Chennai', 'Ahmedabad', 'Bhubaneswar'
  ];

  const subpages = [
    { label: 'All 64 Indian B-Schools Directory', id: 'colleges-directory' },
    { label: 'PGDM & Executive Programs', id: 'pgdm-executive' },
    { label: 'GD/PI Finishing School & Batches', id: 'gd-pi-prep' },
    { label: '1-on-1 Interview Preparation Suite', id: 'interview-suite' },
    { label: 'Management Times Research Journal', id: 'management-times' },
    { label: 'Teachers & Academic Mentors on Board', id: 'teachers-on-board' },
    { label: 'Our Pride (Alumni Success Stories)', id: 'our-pride' },
    { label: 'Global MBA & Study Abroad Roadmap', id: 'global-mba' },
  ];

  return (
    <footer className="bg-[#DFE3E8] text-slate-700 text-xs border-t border-[#CBD5E1] pt-14 sm:pt-16 pb-24 sm:pb-16 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#CBD5E1]">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="inline-block group" title="MBA Vidya">
              <img 
                src="/assets/mba-vidya-logo.png" 
                alt="MBA Vidya" 
                className="h-16 sm:h-18 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <p className="text-slate-600 leading-relaxed text-xs">
              MBA Vidya is an academic advisory and admission enablement network dedicated to India's premier management institutions. Providing verified placement metrics, subsidized application rates, and 1-on-1 on-board faculty guidance.
            </p>

            <div className="pt-2 space-y-2 font-sans text-[11px]">
              <div className="flex flex-wrap items-center gap-2 text-slate-800">
                <Phone className="w-3.5 h-3.5 text-[#D49520] shrink-0" />
                <a href={primaryTelHref} className="hover:text-black hover:underline transition-colors font-semibold">
                  {settings.primaryPhone}
                </a>
                <span className="text-slate-400">/</span>
                <a href={secondaryTelHref} className="hover:text-black hover:underline transition-colors font-semibold">
                  {settings.secondaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-800">
                <Mail className="w-3.5 h-3.5 text-[#D49520]" />
                <a href={`mailto:${settings.email || 'admissions@mbavidya.in'}`} className="hover:text-black transition-colors font-semibold">
                  {settings.email || 'admissions@mbavidya.in'}
                </a>
              </div>
              <div className="flex items-start gap-2 text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-[#D49520] shrink-0 mt-0.5" />
                <span>Advisory Hub: Kolkata & Pan-India Virtual Centers</span>
              </div>
            </div>
          </div>

          {/* Dedicated Subpages Links (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-sans uppercase tracking-wider text-slate-900 font-bold">
              Institutional Subpages
            </h4>
            <ul className="space-y-2 text-xs">
              {subpages.map((sp, i) => (
                <li key={i}>
                  <button
                    onClick={() => onNavigateSubpage(sp.id)}
                    className="text-slate-700 hover:text-black transition-colors flex items-center gap-1.5 text-left cursor-pointer font-medium"
                  >
                    <span className="text-slate-400">›</span>
                    <span>{sp.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Advisory Desk Box (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-2xl vintage-card border border-[#CBD5E1] space-y-3 shadow-sm">
              <span className="text-[10px] font-sans uppercase tracking-widest text-slate-600 font-bold block">
                ADMISSIONS 2027-28
              </span>
              <h5 className="font-vintage text-base font-bold text-slate-950">Need Personal College Shortlisting?</h5>
              <p className="text-xs text-slate-600">
                Consult with our on-board professors and claim subsidized application vouchers.
              </p>
              <button
                onClick={() => onOpenCounseling({ source: 'Footer Help Box' })}
                className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider vintage-btn-primary cursor-pointer"
              >
                Connect with Counsellor
              </button>
            </div>
          </div>

        </div>

        {/* City-Wise Directory Links for SEO */}
        <div className="py-8 border-b border-[#CBD5E1] space-y-2">
          <div className="text-[10px] font-sans text-slate-600 uppercase tracking-widest font-bold">
            EXPLORE TOP INDIAN MANAGEMENT HUBS BY METROPOLIS:
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-sans">
            {topCities.map((city) => (
              <a
                key={city}
                href="#colleges"
                onClick={() => onSelectCity && onSelectCity(city)}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-slate-100 text-slate-800 hover:text-black border border-[#CBD5E1] transition-colors shadow-xs"
              >
                MBA in {city}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Disclaimers & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans text-slate-600 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} MBA VIDYA (MBAVIDYA.IN) • EST. 2026 • ALL RIGHTS RESERVED.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/colleges" className="hover:text-black transition-colors">DIRECTORY</Link>
            <Link to="/iem" className="hover:text-black transition-colors font-bold text-slate-900">IEM 2027-28</Link>
            <Link to="/bibs" className="hover:text-black transition-colors font-bold text-slate-900">BIBS 2027-28</Link>
            <Link to="/eiilm" className="hover:text-black transition-colors font-bold text-slate-900">EIILM 2027-28</Link>
            <Link to="/counsellor-application" className="hover:text-black transition-colors font-bold text-[#0F766E]">ABROAD COUNSELLING</Link>
            <a href="#gdpi-classes" className="hover:text-black transition-colors">GD/PI</a>
            <a href="#management-times" className="hover:text-black transition-colors">E-MAGAZINE</a>
            <a href="#teachers-on-board" className="hover:text-black transition-colors">FACULTY</a>
            <Link to="/admin" className="hover:text-black transition-colors text-slate-500">ADMIN CMS</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
