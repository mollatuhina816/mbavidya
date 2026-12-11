import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  CheckCircle2,
  Briefcase,
  Rocket,
  TrendingUp,
  Award,
  ShieldCheck,
  Search,
  PhoneCall,
  Mail,
  MapPin,
  Menu,
  X,
  FileCheck2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Compass,
  Check,
  GraduationCap,
  Plane
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import CounsellorApplicationModal, {
  CounsellorApplicationForm
} from '../components/CounsellorApplicationModal';
import {
  ABROAD_COUNTRIES,
  WHAT_AFTER_MBA,
  APPLICATION_CHECKLIST
} from '../data/counsellorCountriesData';
import '../styles/counsellor.css';

const OUTCOME_ICONS = {
  briefcase: Briefcase,
  rocket: Rocket,
  globe: Globe,
  trending: TrendingUp,
  award: Award,
  shield: ShieldCheck
};

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Profile & Country Fit Audit',
    desc: 'Evaluate your academics, work experience, budget, and post-study goals across 11 countries.'
  },
  {
    step: '02',
    title: 'B-School Shortlist & SOP / LOR',
    desc: 'Craft standout Statements of Purpose, CVs, and recommender briefs tailored per university.'
  },
  {
    step: '03',
    title: 'GMAT / IELTS & Scholarships',
    desc: 'Map test waivers, merit scholarships, and education loans to maximize your net ROI.'
  },
  {
    step: '04',
    title: 'Mock Interviews & Visa Desk',
    desc: 'Prepare for admission panel interviews, financial proof checks, and student visa filing.'
  }
];

const COUNSELLOR_PHONE_DISPLAY = '+91 62922 52486';
const COUNSELLOR_TEL_HREF = 'tel:+916292252486';

export default function CounsellorApplicationPage() {
  const { settings } = useSiteData();

  const [regionFilter, setRegionFilter] = useState('all'); // 'all' | 'global' | 'europe'
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero inline form selected country (can be switched via quick flag pills too)
  const [heroSelectedCountry, setHeroSelectedCountry] = useState(ABROAD_COUNTRIES[0]);

  // Tabbed Europe Comparison Studio
  const europeCountries = useMemo(
    () => ABROAD_COUNTRIES.filter((c) => c.region === 'europe'),
    []
  );
  const [activeEuropeId, setActiveEuropeId] = useState('germany');

  // Interactive Application Checklist Readiness Meter
  const [checkedDocs, setCheckedDocs] = useState([0, 4]);

  // "I Choose" Application Form Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [chosenCountry, setChosenCountry] = useState(ABROAD_COUNTRIES[0]);

  const handleChooseCountry = (country) => {
    setChosenCountry(country || ABROAD_COUNTRIES[0]);
    setModalOpen(true);
  };

  // Dynamic SEO metadata (Title, Description, Keywords, Open Graph, JSON-LD)
  useEffect(() => {
    const prevTitle = document.title;
    const seoTitle =
      'Global MBA Counsellor Application 2027-2028 | Study MBA Abroad in 11 Countries — MBA Vidya';
    const seoDesc =
      'Choose your ideal MBA Abroad destination across USA, UK, Canada, Australia, Singapore, UAE/Dubai, Italy, Germany, Spain, France & Netherlands. Apply for free 1-on-1 global MBA counselling with MBA Vidya.';

    document.title = seoTitle;
    window.scrollTo(0, 0);

    const setMeta = (selector, attr, key, content) => {
      let el = document.head.querySelector(selector);
      const existed = Boolean(el);
      const prevContent = el ? el.getAttribute('content') : null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
      return { el, existed, prevContent };
    };

    const metaTrackers = [
      setMeta('meta[name="description"]', 'name', 'description', seoDesc),
      setMeta(
        'meta[name="keywords"]',
        'name',
        'keywords',
        'MBA Abroad, Study Abroad MBA Counselling, Global MBA USA UK Canada Australia Singapore Dubai Germany France Spain Italy Netherlands, MBA Vidya Counsellor Application'
      ),
      setMeta('meta[property="og:title"]', 'property', 'og:title', seoTitle),
      setMeta('meta[property="og:description"]', 'property', 'og:description', seoDesc),
      setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    ];

    const jsonLd = document.createElement('script');
    jsonLd.type = 'application/ld+json';
    jsonLd.id = 'counsellor-application-schema';
    jsonLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'MBA Vidya — Global MBA Concierge & Admissions Desk',
      url: `${window.location.origin}/counsellor-application`,
      description: seoDesc,
      areaServed: ABROAD_COUNTRIES.map((c) => c.fullName),
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: COUNSELLOR_PHONE_DISPLAY,
        contactType: 'Admissions Counselling',
        availableLanguage: ['English', 'Hindi']
      }
    });
    document.head.appendChild(jsonLd);

    return () => {
      document.title = prevTitle;
      metaTrackers.forEach(({ el, existed, prevContent }) => {
        if (existed && prevContent !== null) {
          el.setAttribute('content', prevContent);
        } else if (!existed && el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
      const existingSchema = document.getElementById('counsellor-application-schema');
      if (existingSchema) existingSchema.remove();
    };
  }, [settings?.primaryPhone]);

  const filteredCountries = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return ABROAD_COUNTRIES.filter((c) => {
      const matchesRegion = regionFilter === 'all' || c.region === regionFilter;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.fullName.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesRegion && matchesQuery;
    });
  }, [regionFilter, searchTerm]);

  const featuredCountry = heroSelectedCountry || ABROAD_COUNTRIES[0];
  const activeEuropeCountry =
    europeCountries.find((c) => c.id === activeEuropeId) || europeCountries[0];

  const readinessPercent = Math.round((checkedDocs.length / APPLICATION_CHECKLIST.length) * 100);

  const toggleChecklistDoc = (idx) => {
    setCheckedDocs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="counsellor-page min-h-screen flex flex-col">
      {/* ====================================================================
          1. FLOATING EDITORIAL HEADER (Warm Ivory + Deep Forest Emerald)
         ==================================================================== */}
      <header className="sticky top-0 z-50 bg-[#F9F8F4]/92 backdrop-blur-xl border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Left: Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <a href="#top" className="flex items-center gap-2.5 group shrink-0">
              <img
                src="/assets/mba-vidya-logo.png"
                alt="MBA Vidya"
                className="h-10 sm:h-12 w-auto object-contain group-hover:scale-105 transition-transform"
              />
              <div className="leading-tight hidden xs:block">
                <div className="text-sm sm:text-base font-extrabold tracking-tight text-[#0B1F22]">
                  MBA VIDYA
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C86D2D]">
                  Global Concierge
                </div>
              </div>
            </a>
          </div>

          {/* Center: Pill Nav */}
          <nav
            aria-label="Counsellor Application Sections"
            className="hidden lg:flex items-center gap-1 bg-white/90 border border-[#E5E0D5] rounded-full px-2 py-1.5 shadow-2xs text-xs font-bold text-[#0B1F22]"
          >
            <a
              href="#destinations"
              className="px-3.5 py-1.5 rounded-full hover:bg-[#0B1F22] hover:text-white transition-colors"
            >
              11 Countries Atlas
            </a>
            <a
              href="#europe-studio"
              className="px-3.5 py-1.5 rounded-full hover:bg-[#0B1F22] hover:text-white transition-colors"
            >
              Europe Focus
            </a>
            <a
              href="#checklist"
              className="px-3.5 py-1.5 rounded-full hover:bg-[#0B1F22] hover:text-white transition-colors"
            >
              Readiness &amp; Journey
            </a>
            <a
              href="#after-mba"
              className="px-3.5 py-1.5 rounded-full hover:bg-[#0B1F22] hover:text-white transition-colors"
            >
              Career Outcomes
            </a>
          </nav>

          {/* Right: Helpline + Book Counsellor CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={COUNSELLOR_TEL_HREF}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E5E0D5] text-xs font-bold text-[#0B1F22] hover:border-[#C86D2D] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#C86D2D]" />
              <span>{COUNSELLOR_PHONE_DISPLAY}</span>
            </a>

            <button
              type="button"
              onClick={() => handleChooseCountry(featuredCountry)}
              className="mv-btn-emerald hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs tracking-wide"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E0823D]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Navigation"
              className="lg:hidden p-2 rounded-xl bg-white border border-[#E5E0D5] text-[#0B1F22] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F9F8F4] border-t border-[#E5E0D5] px-4 py-4 space-y-2 shadow-xl">
            {[
              { label: '11 Countries Atlas', href: '#destinations' },
              { label: 'Europe Focus Studio', href: '#europe-studio' },
              { label: 'Readiness Checklist & Journey', href: '#checklist' },
              { label: 'Career Outcomes', href: '#after-mba' }
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/80 text-sm font-bold text-[#0B1F22] border border-[#E5E0D5]"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#C86D2D]" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleChooseCountry(featuredCountry);
              }}
              className="mv-btn-copper w-full py-3 mt-1 text-sm flex items-center justify-center gap-2"
            >
              <span>Start Counsellor Application</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* ====================================================================
            2. BESPOKE SPLIT EDITORIAL HERO + INLINE APPLICATION FORM (RIGHT)
           ==================================================================== */}
        <section className="relative pt-8 pb-14 sm:pt-12 sm:pb-18 overflow-hidden mv-atlas-grid border-b border-[#E5E0D5]">
          {/* Soft Warm Copper & Teal Ambient Glows */}
          <div className="absolute -top-32 right-1/4 w-[460px] h-[460px] rounded-full bg-[#C86D2D]/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#0F766E]/10 blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* LEFT (7 COLS): User's Exact Banner Copy, Country Flag Pills & Metrics */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6 mv-fade-rise">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DFD9CC] shadow-2xs text-[11px] font-bold uppercase tracking-[0.15em] text-[#0F766E]">
                  <Compass className="w-3.5 h-3.5 text-[#C86D2D] shrink-0" />
                  <span>MBA Vidya • Aspiring Life Consultants Pvt. Ltd.</span>
                </div>

                <h1 className="text-3xl sm:text-5xl xl:text-[3.4rem] font-extrabold text-[#0B1F22] tracking-tight leading-[1.12]">
                  Choose the Right University.{' '}
                  <span className="mv-accent-text">Accelerate Your Career.</span>
                </h1>

                <p className="text-sm sm:text-base lg:text-[17px] text-slate-700 max-w-2xl leading-relaxed font-medium">
                  Selecting the right MBA program is a critical investment in your future. At{' '}
                  <strong className="text-[#0B1F22]">MBA Vidya (Aspiring Life Consultants Pvt. Ltd.)</strong>, we offer{' '}
                  <strong className="text-[#0F766E]">unbiased, data-backed counselling</strong> tailored to your entrance scores, budget, and placement goals.
                </p>

                {/* Highlighted Editorial Callout */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border-l-4 border-[#C86D2D] border border-[#E5E0D5] shadow-2xs max-w-xl">
                  <p className="text-sm sm:text-[15px] font-bold text-[#0B1F22] leading-snug">
                    Book your personalized 1-on-1 MBA counselling session today and make an informed decision.
                  </p>
                </div>

                {/* Quick Action CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href="#destinations"
                    className="mv-btn-emerald px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2.5"
                  >
                    <Globe className="w-4 h-4 text-[#E0823D]" />
                    <span>Explore 11 Abroad Countries</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={COUNSELLOR_TEL_HREF}
                    className="mv-btn-outline px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4 text-[#C86D2D]" />
                    <span>Call {COUNSELLOR_PHONE_DISPLAY}</span>
                  </a>
                </div>

                {/* Quick Country Flag Selector Chips (Updates Right-Side Form Destination!) */}
                <div className="pt-1 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    Quick Pick Destination for Form:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ABROAD_COUNTRIES.map((c) => {
                      const isSel = heroSelectedCountry.id === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setHeroSelectedCountry(c)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[#0B1F22] text-white border-[#0B1F22] shadow-xs'
                              : 'bg-white text-[#0B1F22] border-[#DFD9CC] hover:border-[#C86D2D]'
                          }`}
                        >
                          <img
                            src={c.flagUrl}
                            alt=""
                            className="w-4 h-3 rounded-[2px] object-cover border border-white/50 shrink-0"
                          />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Crisp Editorial Metrics Strip */}
                <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 border-t border-[#E5E0D5] max-w-lg">
                  <div>
                    <div className="text-xl sm:text-3xl font-extrabold text-[#0B1F22] tracking-tight whitespace-nowrap">
                      11
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
                      Abroad Countries
                    </div>
                  </div>
                  <div className="border-x border-[#E5E0D5] px-2.5 sm:px-5">
                    <div className="text-xl sm:text-3xl font-extrabold text-[#0F766E] tracking-tight whitespace-nowrap">
                      6-Step
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
                      SOP to Visa
                    </div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-3xl font-extrabold text-[#C86D2D] tracking-tight whitespace-nowrap">
                      1-on-1
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
                      Expert Advisor
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT (5 COLS): DIRECT EMBEDDED COUNSELLOR APPLICATION FORM */}
              <div className="lg:col-span-5">
                <div className="relative bg-white rounded-[28px] border border-[#DFD9CC] shadow-[0_28px_65px_-20px_rgba(11,31,34,0.22)] overflow-hidden">
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#0B1F22] via-[#C86D2D] to-[#0F766E]" />
                  <div className="p-5 sm:p-6">
                    <CounsellorApplicationForm
                      selectedCountry={heroSelectedCountry}
                      sourceFormLabel="Hero Banner Inline Form"
                      compact
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. ALL 11 ABROAD COUNTRIES GALLERY (BOARDING-PASS EDITORIAL CARDS)
           ==================================================================== */}
        <section id="destinations" className="py-14 sm:py-20 bg-[#F9F8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Editorial Header + Region Filter & Live Search */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C86D2D]">
                  <span className="w-7 h-[2px] bg-[#C86D2D] rounded-full" />
                  <span>Management Times Global Atlas</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F22] tracking-tight">
                  Choose Your Study Abroad Country
                </h2>
                <p className="text-sm text-slate-600">
                  Every destination below includes official flag, campus &amp; city preview, career highlights, and direct{' '}
                  <strong className="text-[#0B1F22]">I Choose</strong> counselling registration.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Filter country (USA, UK, Germany...)"
                    aria-label="Filter abroad countries"
                    className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#DFD9CC] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 text-xs sm:text-sm text-[#0B1F22] focus:outline-none"
                  />
                </div>

                <div className="inline-flex items-center p-1 rounded-xl bg-white border border-[#DFD9CC]">
                  {[
                    { id: 'all', label: `All (${ABROAD_COUNTRIES.length})` },
                    { id: 'global', label: 'Global (7)' },
                    { id: 'europe', label: 'Europe (4)' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setRegionFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        regionFilter === tab.id
                          ? 'bg-[#0B1F22] text-white shadow-xs'
                          : 'text-slate-600 hover:text-[#0B1F22]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 11 Country Destination Cards */}
            {filteredCountries.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E5E0D5] p-12 text-center space-y-3">
                <p className="text-slate-600 font-semibold">
                  No destinations matched &ldquo;{searchTerm}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setRegionFilter('all');
                  }}
                  className="mv-btn-outline px-5 py-2 text-xs"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap justify-center gap-6">
                {filteredCountries.map((country, idx) => (
                  <article
                    key={country.id}
                    className="mv-country-card w-full md:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)] flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Landmark Image Frame */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                        <img
                          src={country.image}
                          alt={`${country.name} — Study MBA Abroad`}
                          className="country-photo w-full h-full object-cover block"
                          loading="eager"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F22]/75 via-[#0B1F22]/10 to-transparent pointer-events-none" />

                        {/* Top-Left Numbered Editorial Stamp */}
                        <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[11px] font-extrabold text-[#0B1F22] shadow-sm">
                          {String(idx + 1).padStart(2, '0')} • {country.badgeLabel}
                        </span>

                        {/* Top-Right Country Code Tag */}
                        <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-lg bg-[#0B1F22]/85 backdrop-blur-md text-[#FDE68A] text-[10px] font-bold uppercase tracking-wider">
                          {country.code}
                        </span>

                        {/* Bottom-Right Subtle Tagline Pill */}
                        <div className="absolute bottom-3 right-3 left-20 text-right">
                          <span className="inline-block px-2.5 py-1 rounded-lg bg-black/45 backdrop-blur-md text-[11px] font-semibold text-white/95 truncate max-w-full">
                            {country.postStudy}
                          </span>
                        </div>
                      </div>

                      {/* Overlapping Flag Emblem + Country Title Header */}
                      <div className="px-5 pt-0 pb-4">
                        <div className="flex items-end gap-3.5 -mt-6 relative z-10 mb-3">
                          <div className="w-14 h-10 rounded-xl overflow-hidden border-[3px] border-white shadow-lg shrink-0 bg-white">
                            <img
                              src={country.flagUrl}
                              alt={`${country.name} flag`}
                              className="w-full h-full object-cover block"
                              loading="eager"
                            />
                          </div>
                          <div className="pt-6 min-w-0">
                            <h3 className="text-xl font-extrabold text-[#0B1F22] leading-tight truncate group-hover:text-[#0F766E] transition-colors">
                              {country.name}
                            </h3>
                            <p className="text-xs font-medium text-slate-500 truncate">
                              {country.tagline}
                            </p>
                          </div>
                        </div>

                        {/* Authentic Bullet Highlights */}
                        <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 pt-2 border-t border-[#EFECE4]">
                          {country.highlights.map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2 leading-snug">
                              <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Warm Alabaster Metadata Strip */}
                        <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
                          <div className="p-2.5 rounded-xl bg-[#F9F8F4] border border-[#EAE6DC]">
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              Tuition &amp; Living
                            </span>
                            <span className="font-bold text-[#0B1F22] line-clamp-1 mt-0.5 block">
                              {country.tuitionCost}
                            </span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-[#F9F8F4] border border-[#EAE6DC]">
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              Language
                            </span>
                            <span className="font-bold text-[#0B1F22] line-clamp-1 mt-0.5 block">
                              {country.language}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Prominent "I Choose" Action Button */}
                    <div className="px-5 pb-5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleChooseCountry(country)}
                        className="mv-btn-emerald w-full py-3.5 px-5 text-sm flex items-center justify-center gap-2.5 group/btn"
                      >
                        <img
                          src={country.flagUrl}
                          alt=""
                          aria-hidden="true"
                          className="w-5 h-3.5 rounded-[3px] object-cover border border-white/50 shrink-0"
                        />
                        <span>I Choose {country.name}</span>
                        <ArrowRight className="w-4 h-4 text-[#E0823D] group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            4. TABBED EUROPE COMPARISON STUDIO (Germany • Spain • France • Netherlands)
           ==================================================================== */}
        <section id="europe-studio" className="py-16 sm:py-20 bg-white border-y border-[#E5E0D5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-2 mb-10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0F766E]">
                <span className="w-7 h-[2px] bg-[#0F766E] rounded-full" />
                <span>European B-School Focus</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F22] tracking-tight">
                Compare Europe&apos;s Top 4 MBA Hubs
              </h2>
              <p className="text-sm text-slate-600">
                Select any European country below to inspect its strengths, living cost, language options, and EU work pathways.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 4 Cols: Interactive Country Selector Tabs */}
              <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
                {europeCountries.map((c) => {
                  const active = activeEuropeCountry?.id === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveEuropeId(c.id)}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? 'bg-[#0B1F22] text-white border-[#0B1F22] shadow-lg'
                          : 'bg-[#F9F8F4] hover:bg-white text-[#0B1F22] border-[#E5E0D5] hover:border-[#C86D2D]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-6 rounded-md overflow-hidden border border-white/60 shrink-0 shadow-xs bg-white block">
                          <img
                            src={c.flagUrl}
                            alt={`${c.name} flag`}
                            className="w-full h-full object-cover block"
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm sm:text-base font-extrabold truncate">
                            {c.name}
                          </div>
                          <div
                            className={`text-[11px] truncate ${
                              active ? 'text-white/70' : 'text-slate-500'
                            }`}
                          >
                            {c.tuitionCost}
                          </div>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 hidden sm:block ${
                          active ? 'text-[#E0823D]' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right 8 Cols: Active European Country Visual Dossier */}
              {activeEuropeCountry && (
                <div
                  key={activeEuropeCountry.id}
                  className="lg:col-span-8 rounded-3xl bg-[#F9F8F4] border border-[#E5E0D5] p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center mv-fade-rise"
                >
                  <div className="md:col-span-5">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-white">
                      <img
                        src={activeEuropeCountry.image}
                        alt={activeEuropeCountry.name}
                        className="w-full h-full object-cover block"
                      />
                      <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 shadow-sm">
                        <img
                          src={activeEuropeCountry.flagUrl}
                          alt=""
                          className="w-5 h-3.5 rounded-[2px] object-cover"
                        />
                        <span className="text-xs font-extrabold text-[#0B1F22]">
                          {activeEuropeCountry.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C86D2D]">
                        European MBA Hub • {activeEuropeCountry.code}
                      </span>
                      <h3 className="text-2xl font-extrabold text-[#0B1F22] mt-0.5">
                        Study MBA in {activeEuropeCountry.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-white border border-[#E5E0D5]">
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">
                          Key Strengths
                        </span>
                        <span className="font-bold text-[#0B1F22] mt-0.5 block">
                          {activeEuropeCountry.tagline}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-[#E5E0D5]">
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">
                          Tuition &amp; Living Cost
                        </span>
                        <span className="font-bold text-[#0B1F22] mt-0.5 block">
                          {activeEuropeCountry.tuitionCost}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-[#E5E0D5]">
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">
                          Language
                        </span>
                        <span className="font-bold text-[#0B1F22] mt-0.5 block">
                          {activeEuropeCountry.language}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-[#E5E0D5]">
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">
                          Post-Study &amp; Family
                        </span>
                        <span className="font-bold text-[#0F766E] mt-0.5 block">
                          {activeEuropeCountry.postStudy}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChooseCountry(activeEuropeCountry)}
                      className="mv-btn-copper w-full sm:w-auto px-6 py-3 text-xs sm:text-sm inline-flex items-center justify-center gap-2"
                    >
                      <span>I Choose {activeEuropeCountry.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ====================================================================
            5. INTERACTIVE APPLICATION READINESS CHECKLIST + 4-STEP JOURNEY
           ==================================================================== */}
        <section id="checklist" className="py-16 sm:py-20 bg-[#F9F8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 6 Cols: Interactive Document Readiness Checklist */}
              <div className="lg:col-span-6 bg-white rounded-3xl border border-[#E5E0D5] p-6 sm:p-8 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C86D2D] flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5" />
                      Interactive Readiness Meter
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F22] mt-1">
                      International MBA Checklist
                    </h2>
                  </div>
                  <div className="px-3.5 py-2 rounded-2xl bg-[#0B1F22] text-white text-center shrink-0">
                    <div className="text-lg font-extrabold text-[#E0823D] leading-none">
                      {readinessPercent}%
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-white/70 mt-0.5">
                      Ready
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 rounded-full bg-[#EFECE4] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#C86D2D] transition-all duration-300"
                    style={{ width: `${readinessPercent}%` }}
                  />
                </div>

                <p className="text-xs text-slate-500">
                  Tap the documents you already have ready—our counsellors help you complete the rest:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {APPLICATION_CHECKLIST.map((doc, idx) => {
                    const isChecked = checkedDocs.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleChecklistDoc(idx)}
                        className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 text-xs font-bold ${
                          isChecked
                            ? 'bg-[#F0FDFA] border-[#0F766E] text-[#0B1F22]'
                            : 'bg-[#F9F8F4] border-[#E5E0D5] text-slate-700 hover:border-[#C86D2D]'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                            isChecked
                              ? 'bg-[#0F766E] border-[#0F766E] text-white'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                        <span className="leading-snug">{doc}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleChooseCountry(featuredCountry)}
                  className="mv-btn-emerald w-full py-3.5 text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <span>Get Free Document &amp; SOP Review</span>
                  <ArrowRight className="w-4 h-4 text-[#E0823D]" />
                </button>
              </div>

              {/* Right 6 Cols: 4-Step Counselling Roadmap */}
              <div className="lg:col-span-6 space-y-4">
                <div className="space-y-1.5 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F766E]">
                    Structured 4-Stage Mentorship
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F22]">
                    How MBA Vidya Guides You Abroad
                  </h2>
                </div>

                {JOURNEY_STEPS.map((st) => (
                  <div
                    key={st.step}
                    className="bg-white rounded-2xl border border-[#E5E0D5] hover:border-[#C86D2D] p-5 flex items-start gap-4 shadow-2xs transition-all hover:-translate-y-0.5"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0B1F22] text-[#E0823D] font-extrabold text-sm flex items-center justify-center shrink-0">
                      {st.step}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-[#0B1F22]">{st.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. WHAT AFTER GLOBAL MBA? — EDITORIAL BENTO GRID
           ==================================================================== */}
        <section id="after-mba" className="py-16 sm:py-20 bg-white border-t border-[#E5E0D5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C86D2D]">
                  <span className="w-7 h-[2px] bg-[#C86D2D] rounded-full" />
                  <span>Post-MBA Career Horizons</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F22]">
                  What After a Global MBA?
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                An international MBA opens leadership tracks across global headquarters, consulting firms, and venture ecosystems.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHAT_AFTER_MBA.map((card, idx) => {
                const Icon = OUTCOME_ICONS[card.icon] || Briefcase;
                const isDark = idx === 0 || idx === 4;
                return (
                  <div
                    key={idx}
                    onClick={() =>
                      handleChooseCountry(ABROAD_COUNTRIES[idx % ABROAD_COUNTRIES.length])
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) =>
                      (e.key === 'Enter' || e.key === ' ') &&
                      handleChooseCountry(ABROAD_COUNTRIES[idx % ABROAD_COUNTRIES.length])
                    }
                    className={`rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-5 ${
                      isDark
                        ? 'bg-[#0B1F22] border-[#1D3E43] text-white shadow-lg'
                        : 'bg-[#F9F8F4] border-[#E5E0D5] hover:border-[#C86D2D] text-[#0B1F22]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          isDark
                            ? 'bg-white/10 text-[#E0823D]'
                            : 'bg-white border border-[#E5E0D5] text-[#0F766E]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3
                        className={`text-lg font-extrabold ${
                          isDark ? 'text-white' : 'text-[#0B1F22]'
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isDark ? 'text-white/75' : 'text-slate-600'
                        }`}
                      >
                        {card.desc}
                      </p>
                    </div>

                    <div
                      className={`text-xs font-bold inline-flex items-center gap-1.5 ${
                        isDark ? 'text-[#E0823D]' : 'text-[#0F766E]'
                      }`}
                    >
                      <span>Explore Path with Counsellor</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            7. DEEP EMERALD CONCIERGE ROI COMPARISON CTA BAND
           ==================================================================== */}
        <section className="py-14 sm:py-18 bg-[#F9F8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0B1F22] p-7 sm:p-12 text-white shadow-2xl border border-[#1E4147]">
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#C86D2D]/20 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#0F766E]/25 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FDE68A] text-[11px] font-bold uppercase tracking-wider">
                    <GraduationCap className="w-3.5 h-3.5" />
                    1-on-1 Global ROI &amp; Scholarship Desk
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                    Deciding Between Two Countries? Let&apos;s Compare Your ROI Live.
                  </h2>
                  <p className="text-sm text-white/75 max-w-xl leading-relaxed">
                    Get an honest breakdown of tuition, living expenses, scholarships, GMAT waivers, and post-study work rules before paying any application fee.
                  </p>

                  {/* Clickable Comparison Pairs */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      { label: 'USA vs UK', target: ABROAD_COUNTRIES[0] },
                      { label: 'Germany vs Canada', target: ABROAD_COUNTRIES[7] },
                      { label: 'Singapore vs UAE / Dubai', target: ABROAD_COUNTRIES[4] },
                      { label: 'France vs Netherlands', target: ABROAD_COUNTRIES[9] }
                    ].map((pair) => (
                      <button
                        key={pair.label}
                        type="button"
                        onClick={() => handleChooseCountry(pair.target)}
                        className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#C86D2D] text-white text-xs font-semibold border border-white/15 transition-colors cursor-pointer"
                      >
                        {pair.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
                  <button
                    type="button"
                    onClick={() => handleChooseCountry(featuredCountry)}
                    className="mv-btn-copper px-7 py-4 text-sm sm:text-base flex items-center justify-center gap-2"
                  >
                    <span>Start Counsellor Application</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={COUNSELLOR_TEL_HREF}
                    className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-[#E0823D]" />
                    <span>Call Desk: {COUNSELLOR_PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          8. MINIMAL SINGLE-LINE FOOTER
         ==================================================================== */}
      <footer className="bg-[#091719] text-white/75 border-t border-white/10 py-4 pb-20 sm:pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-center sm:text-left">
          <p className="text-white/75">
            © {new Date().getFullYear()} <strong className="text-white">MBA Vidya</strong> (www.mbavidya.app) • Global Admissions Concierge • All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-white/75">
            <Link to="/" className="hover:text-[#E0823D] transition-colors">
              Home
            </Link>
            <span className="text-white/25">•</span>
            <a
              href={COUNSELLOR_TEL_HREF}
              className="hover:text-[#E0823D] transition-colors font-semibold text-white"
            >
              {COUNSELLOR_PHONE_DISPLAY}
            </a>
            <span className="text-white/25">•</span>
            <a
              href={`mailto:${settings?.email || 'connect@mbavidya.app'}`}
              className="hover:text-[#E0823D] transition-colors"
            >
              {settings?.email || 'connect@mbavidya.app'}
            </a>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          9. "I CHOOSE" APPLICATION FORM MODAL (EXACT REFERENCE FIELDS + CAPTCHA)
         ==================================================================== */}
      <CounsellorApplicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedCountry={chosenCountry}
      />
    </div>
  );
}
