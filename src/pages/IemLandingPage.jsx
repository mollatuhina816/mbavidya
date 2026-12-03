import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { defaultIemData } from '../../server/iemSeed';
import '../styles/iem.css';

function AnimatedCounter({ target, className }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const startTime = performance.now();
          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className={`text-4xl font-black ${className}`}>
      {count}
    </div>
  );
}

export default function IemLandingPage() {
  const navigate = useNavigate();
  const { iem, settings, submitLead, primaryTelHref, whatsappClean } = useSiteData();
  const page = iem || defaultIemData;

  const [industryIdx, setIndustryIdx] = useState(0);
  const [industryHovered, setIndustryHovered] = useState(false);

  const [testimonialSlide, setTestimonialSlide] = useState(0);
  const [testimonialHovered, setTestimonialHovered] = useState(false);

  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [heroForm, setHeroForm] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    currentLocation: '',
    specialization: ''
  });
  const [modalForm, setModalForm] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    currentLocation: '',
    specialization: ''
  });
  const [submittingForm, setSubmittingForm] = useState('');
  const [formError, setFormError] = useState('');

  // Dynamic page title
  useEffect(() => {
    const prev = document.title;
    document.title = `IEM — Institute of Engineering & Management | MBA Admissions ${page.session || '2026-27'}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, [page.session]);

  // Industry leaders auto-slider
  const leaders = page.industryLeaders || [];
  useEffect(() => {
    if (!leaders.length || industryHovered) return;
    const timer = setInterval(() => {
      setIndustryIdx((prev) => (prev + 1) % leaders.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [leaders.length, industryHovered]);

  // Student stories slides (2 per slide)
  const stories = page.studentStories || [];
  const storySlides = [];
  for (let i = 0; i < stories.length; i += 2) {
    storySlides.push(stories.slice(i, i + 2));
  }

  useEffect(() => {
    if (storySlides.length <= 1 || testimonialHovered) return;
    const timer = setInterval(() => {
      setTestimonialSlide((prev) => (prev + 1) % storySlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [storySlides.length, testimonialHovered]);

  // Lightbox keyboard support
  const gallery = page.gallery || [];
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') setLightboxIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev + 1) % gallery.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, gallery.length]);

  const handleLeadSubmit = async (e, formType) => {
    e.preventDefault();
    setFormError('');
    const values = formType === 'modal' ? modalForm : heroForm;
    if (!values.fullName.trim() || !values.phoneNumber.trim()) {
      setFormError('Please fill all required fields.');
      return;
    }

    setSubmittingForm(formType);
    try {
      await submitLead({
        fullName: values.fullName,
        email: values.emailAddress,
        phone: values.phoneNumber,
        location: values.currentLocation,
        specialization: values.specialization,
        program: `IEM MBA (${page.session || '2026-27'})`,
        collegeInterest: 'IEM (Institute of Engineering & Management), Kolkata',
        sourcePage: '/iem',
        sourceForm: formType === 'modal' ? 'iemModalLeadForm' : 'iemHeroLeadForm'
      });

      try {
        sessionStorage.setItem('leadName', values.fullName.trim());
      } catch {}

      setModalOpen(false);
      navigate(`/thank-you?name=${encodeURIComponent(values.fullName.trim())}&source=iem`);
    } catch (err) {
      setFormError(err.message || 'Network error. Please try again.');
    } finally {
      setSubmittingForm('');
    }
  };

  const iemPhoneDisplay = page.hero?.counselingPhone || '+91 6292 252 486';
  const iemTelHref = `tel:${String(iemPhoneDisplay).replace(/\s+/g, '')}`;
  const iemWhatsappDigits = String(page.hero?.whatsappNumber || '916292252486').replace(/[^0-9]/g, '');

  const whatsappUrl = `https://wa.me/${iemWhatsappDigits}?text=${encodeURIComponent(
    `Hello MBA Vidya, I want to take MBA Admission at IEM Kolkata for Batch ${page.session || '2026-27'}.`
  )}`;

  const recruiters = page.recruiters || [];
  const recruiterRow = [...recruiters, ...recruiters];
  const achievements = page.achievements || [];

  return (
    <div className="iem-landing-page min-h-screen">
      {/* Subtle Top Utility Strip linking back to MBA Vidya + Direct Helplines */}
      <div className="bg-slate-950/95 border-b border-white/10 text-xs py-2 px-4 sm:px-6">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 text-slate-300">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-semibold text-white hover:text-emerald-400 transition-colors"
          >
            <span>←</span>
            <span>MBA Vidya • Official Admission Partner</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span className="text-emerald-400 font-bold">ADMISSIONS {page.session || '2026-27'}</span>
            <span className="text-slate-600">|</span>
            <a href={iemTelHref} className="text-white hover:text-emerald-400 font-bold transition-colors">
              {iemPhoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================
          1. HERO SECTION
         ======================================================== */}
      <header id="hero" className="relative min-h-[92vh] lg:min-h-screen overflow-hidden bg-[#0f172a]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('${page.hero?.bgImage || '/assets/iem/formimage.jpg'}')` }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(59,130,246,.4),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(139,92,246,.3),transparent_50%)]" />

        <div className="floating-orb orb1" />
        <div className="floating-orb orb2" />
        <div className="floating-orb orb3" />
        <div className="floating-orb orb4" />
        <div className="floating-orb orb5" />
        <div className="floating-orb orb6" />

        <div className="morphing-shape shape1" />
        <div className="morphing-shape shape2" />
        <div className="morphing-shape shape3" />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-8 md:py-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <div>
              <div className="inline-flex flex-wrap items-center gap-3 sm:gap-4 bg-white border border-white/25 rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 mb-6 backdrop-blur-sm shadow-xl max-w-full">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <img
                    src={page.hero?.logoUrl || '/assets/iem/logo.png'}
                    alt="IEM Logo"
                    className="h-10 w-10 sm:h-14 sm:w-14 object-contain"
                  />
                  <span className="h-8 sm:h-9 w-[1.5px] bg-slate-200 rounded-full" />
                  <img
                    src="/assets/mba-vidya-logo.png"
                    alt="MBA Vidya Logo"
                    className="h-10 sm:h-14 w-auto object-contain"
                  />
                </div>
                <div className="h-9 w-[1.5px] bg-slate-200 rounded-full hidden sm:block" />
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                    Official Admission Partner
                  </span>
                  <span className="text-xs sm:text-sm text-blue-900 tracking-wide font-bold mt-0.5">
                    {page.hero?.badgeText || 'MBA Admissions • Batch 2026-27'}
                  </span>
                </div>
              </div>

              <h1 className="text-[clamp(1.9rem,5.2vw,3.9rem)] font-black leading-tight text-white">
                {page.hero?.headlinePrefix}{' '}
                <span className="text-emerald-400">{page.hero?.headlineHighlight}</span>
                <br className="hidden sm:block" /> {page.hero?.headlineSuffix}
              </h1>

              <p className="text-white/85 text-base sm:text-xl mt-5 sm:mt-6 max-w-xl font-light leading-relaxed">
                {page.hero?.subtitle}
              </p>

              <ul className="mt-6 sm:mt-8 space-y-3 sm:space-y-4 text-sm sm:text-base text-white/90">
                {(page.hero?.bullets || []).map((b, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 transform hover:translate-x-2 transition-transform duration-300"
                  >
                    <span className="text-emerald-400 mt-0.5 text-lg font-bold">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-pulse px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-emerald-500 text-white font-bold iem-shadow-glow hover:bg-emerald-600 hover:scale-105 transition-all duration-300 cursor-pointer text-center"
                >
                  {page.hero?.brochureBtnText || 'Download Brochure 2026-27'}
                </button>
                <a
                  href={iemTelHref}
                  className="btn-pulse px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl border-2 border-white/30 text-white/90 hover:bg-white/10 hover:border-white/50 transition-all duration-300 font-semibold text-center"
                >
                  {page.hero?.counselingBtnText || 'Schedule Counseling'}
                </a>
              </div>

              <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
                {(page.hero?.counters || []).map((c, idx) => (
                  <div
                    key={idx}
                    className="text-center transform hover:scale-110 transition-transform duration-300"
                  >
                    <AnimatedCounter target={c.target} className={`text-2xl sm:text-4xl ${c.colorClass || 'text-emerald-400'}`} />
                    <div className="text-[11px] sm:text-xs text-white/75 mt-1.5 sm:mt-2 font-medium">{c.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Glass Lead Form */}
            <div className="mt-8 lg:mt-0">
              <div className="glass-card rounded-3xl p-5 sm:p-8 iem-shadow-glass">
                <div className="bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl -mt-9 sm:-mt-12 mb-6 sm:mb-8 px-5 sm:px-8 py-5 sm:py-6 shadow-2xl">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {page.hero?.formTitle || 'Apply for MBA 2026-27'}
                  </h3>
                  <p className="text-white/90 text-xs sm:text-sm mt-1">
                    {page.hero?.formSubtitle || 'Limited seats available'}
                  </p>
                </div>

                {formError && submittingForm === '' && (
                  <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-400/50 text-red-200 text-xs font-medium">
                    {formError}
                  </div>
                )}

                <form className="space-y-4" onSubmit={(e) => handleLeadSubmit(e, 'hero')}>
                  <input
                    name="fullName"
                    value={heroForm.fullName}
                    onChange={(e) => setHeroForm({ ...heroForm, fullName: e.target.value })}
                    className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                    placeholder="Full Name *"
                    required
                  />
                  <input
                    name="emailAddress"
                    type="email"
                    value={heroForm.emailAddress}
                    onChange={(e) => setHeroForm({ ...heroForm, emailAddress: e.target.value })}
                    className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                    placeholder="Email Address *"
                    required
                  />
                  <input
                    name="phoneNumber"
                    type="tel"
                    value={heroForm.phoneNumber}
                    onChange={(e) => setHeroForm({ ...heroForm, phoneNumber: e.target.value })}
                    className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                    placeholder="Phone Number *"
                    required
                  />
                  <input
                    name="currentLocation"
                    type="text"
                    value={heroForm.currentLocation}
                    onChange={(e) => setHeroForm({ ...heroForm, currentLocation: e.target.value })}
                    className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                    placeholder="Current Location *"
                    required
                  />
                  <input
                    name="specialization"
                    type="text"
                    value={heroForm.specialization}
                    onChange={(e) => setHeroForm({ ...heroForm, specialization: e.target.value })}
                    className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                    placeholder="Choose Specialization *"
                    required
                  />
                  <button
                    type="submit"
                    disabled={submittingForm === 'hero'}
                    className="btn-pulse w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold hover:from-emerald-600 hover:to-emerald-700 transform hover:scale-[1.02] transition-all duration-300 cursor-pointer disabled:opacity-60"
                  >
                    {submittingForm === 'hero' ? 'Processing...' : 'Get Admission Details'}
                  </button>
                </form>
                <p className="text-xs text-white/70 mt-6 text-center">
                  By submitting, you agree to receive information about IEM MBA {page.session || '2026-27'} programs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================
          2. WHY CHOOSE IEM + INDUSTRY LEADERS SPEAK
         ======================================================== */}
      <section id="why" className="bg-white text-[#0f172a] py-20 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-[#0f172a]">
                Why Choose <span className="text-emerald-500">IEM MBA?</span>
              </h2>
              <div className="h-[4px] w-40 bg-gradient-to-r from-emerald-500 to-blue-600 mt-4 mb-8 rounded-full" />

              <p className="text-gray-700 font-semibold mb-8 text-lg">{page.whyIem?.subtitle}</p>

              <ul className="space-y-5 text-gray-700">
                {(page.whyIem?.points || []).map((pt, i) => (
                  <li
                    key={i}
                    className="flex gap-4 items-start transform hover:translate-x-2 transition-transform duration-300"
                  >
                    <span className="text-emerald-500 mt-0.5 text-xl font-bold">✔</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-pulse inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-all duration-300 cursor-pointer"
                >
                  <span>📥</span> Download Detailed Brochure
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pulse inline-flex items-center gap-3 px-6 py-4 rounded-xl border-2 border-gray-300 text-[#0f172a] font-semibold hover:bg-gray-50 transition-all duration-300"
                >
                  <span>💬</span> I Want To Take MBA Admission
                </a>
              </div>
            </div>

            {/* Industry Leaders Slider */}
            <div>
              <h3 className="text-3xl md:text-4xl font-black text-[#0f172a]">
                Industry <span className="text-blue-600">Leaders Speak</span>
              </h3>
              <div className="h-[4px] w-36 bg-gradient-to-r from-blue-600 to-violet-600 mt-4 mb-8 rounded-full" />

              <div
                className="relative"
                onMouseEnter={() => setIndustryHovered(true)}
                onMouseLeave={() => setIndustryHovered(false)}
              >
                {leaders[industryIdx] && (
                  <div
                    key={industryIdx}
                    className="rounded-3xl p-8 bg-gradient-to-br from-blue-600/95 to-violet-600/95 text-white shadow-2xl border border-white/20 animate-in fade-in duration-300"
                  >
                    <p className="text-xl leading-relaxed font-medium">
                      "{leaders[industryIdx].quote}"
                    </p>
                    <div className="mt-8 flex items-center gap-5">
                      <img
                        src={leaders[industryIdx].image}
                        alt={leaders[industryIdx].name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-white/80"
                      />
                      <div>
                        <div className="font-bold text-lg text-white">{leaders[industryIdx].name}</div>
                        <div className="text-white/90 text-sm">{leaders[industryIdx].designation}</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-8 flex items-center gap-3 justify-center">
                  {leaders.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndustryIdx(i)}
                      aria-label={`Leader testimonial ${i + 1}`}
                      className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                        industryIdx === i ? 'w-8 bg-blue-600' : 'w-3 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. PROMO POSTER BANNER
         ======================================================== */}
      <section className="bg-gradient-to-r from-emerald-500 to-blue-600 py-6">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center">
            <img
              src={page.whyIem?.posterImage || '/assets/iem/poster.jpeg'}
              alt="IEM MBA Promotion"
              className="w-full max-w-6xl rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ========================================================
          4. MBA PROGRAM STRUCTURE
         ======================================================== */}
      <section id="program-details" className="bg-white text-[#0f172a] py-20 md:py-24 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center text-[#0f172a]">
            MBA Program Structure
          </h2>
          <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
            Comprehensive 2-year MBA program designed to create future business leaders ({page.session || '2026-27'})
          </p>

          <div className="mt-16 grid md:grid-cols-3 gap-12">
            {(page.programStructure || []).map((block, idx) => (
              <div key={idx} className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{block.icon}</span>
                  <h3 className="text-2xl font-black tracking-tight text-blue-800">{block.title}</h3>
                </div>
                <ul className="text-gray-700 leading-relaxed list-disc pl-8 space-y-2">
                  {(block.items || []).map((item, ii) => (
                    <li key={ii}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. MBA SPECIALIZATIONS (6 CARDS)
         ======================================================== */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-[#0f172a] to-blue-900">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-4xl md:text-5xl font-black tracking-tight mb-6 text-white">
            MBA <span className="specialization-gradient">Specializations</span>
          </h2>
          <p className="text-center text-slate-300 max-w-4xl mx-auto text-lg">
            Choose from industry-focused specializations designed to meet current market demands
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {(page.specializations || []).map((spec, idx) => (
              <article key={idx} className="specialization-card">
                <div className="p-6 md:p-8 gradient-accent">
                  <div className="img-container">
                    <img src={spec.image} alt={spec.title} />
                  </div>

                  <h3 className="mt-6 text-xl md:text-2xl font-black text-slate-900">
                    {spec.title}
                  </h3>

                  <ul className="mt-4 text-slate-600 space-y-3 text-sm">
                    {(spec.points || []).map((pt, pi) => (
                      <li key={pi} className="flex items-start gap-3">
                        <span className="check-icon">✔</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <a href="#hero">
                      <button type="button" className="cta-btn w-full py-4">
                        EXPLORE PROGRAM
                      </button>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          6. OUR INDUSTRY PARTNERS MARQUEE
         ======================================================== */}
      <section className="relative bg-white text-[#0f172a] py-20">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black text-[#0f172a]">
              Our <span className="text-emerald-500">Industry Partners</span>
            </h2>
            <p className="text-gray-600 mt-4 text-lg">IEM MBA Graduates Recruited By</p>
          </div>

          <div className="relative mt-12">
            <div className="hidden md:flex items-center justify-center text-white bg-gradient-to-r from-emerald-500 to-blue-600 px-8 py-5 font-bold rounded-tr-2xl rounded-bl-2xl absolute -left-4 top-1/2 -translate-y-1/2 shadow-xl z-10">
              Top Industry Partners
            </div>

            <div className="recruiter-marquee rounded-3xl border-2 border-gray-200 shadow-lg">
              <div className="recruiter-track">
                <div className="recruiter-group">
                  {recruiterRow.map((r, i) => (
                    <div key={`a-${i}`} className="recruiter-item">
                      <img src={r.image} alt={r.name} />
                    </div>
                  ))}
                </div>
                <div className="recruiter-group" aria-hidden="true">
                  {recruiterRow.map((r, i) => (
                    <div key={`b-${i}`} className="recruiter-item">
                      <img src={r.image} alt={r.name} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="btn-pulse inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-all duration-300 cursor-pointer"
              >
                📥 Download Placement Report
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pulse inline-flex items-center gap-3 px-8 py-4 rounded-xl border-2 border-gray-300 text-[#0f172a] font-semibold hover:bg-gray-50 transition-all duration-300"
              >
                💬 I Want To Take MBA Admission
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. RECOGNITION & ACHIEVEMENTS MARQUEE
         ======================================================== */}
      <section className="bg-white py-20 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-center text-4xl md:text-5xl font-black text-[#0f172a] mb-4">
            Recognition & <span className="text-emerald-500">Achievements</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            IEM's journey of excellence and recognition
          </p>

          <div className="achievements-marquee rounded-3xl border-2 border-gray-200 shadow-lg">
            <div className="achievements-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="achievements-group" aria-hidden={dup === 1}>
                  {achievements.map((ach, i) => (
                    <div key={`${dup}-${i}`} className="achievement-card">
                      <div className="achievement-icon">{ach.icon}</div>
                      <div className="text-left">
                        <div className="achievement-title">
                          {ach.titleLine1}
                          <br />
                          <b>{ach.titleBold}</b>
                        </div>
                        <div className="achievement-sub">{ach.sub}</div>
                        <div className="achievement-year">{ach.year}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          8. PLACEMENT EXCELLENCE STATS
         ======================================================== */}
      <section className="bg-gradient-to-br from-blue-900 to-violet-900 py-20 md:py-24 text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-6 text-white">
            Placement Excellence
          </h2>
          <p className="text-white/80 text-center mb-16 text-lg">
            Outstanding placement records year after year
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {(page.placementHighlights || []).map((p, idx) => (
              <div
                key={idx}
                className="placement-card rounded-3xl p-8 border border-white/20 backdrop-blur-lg"
              >
                <div className={`text-4xl sm:text-5xl font-black mb-2 ${p.colorClass}`}>
                  {p.value}
                </div>
                <p className="text-white/90 font-medium">{p.label}</p>
                <div className="mt-4 w-full bg-white/20 rounded-full h-2">
                  <div
                    className={`${p.barClass} h-2 rounded-full`}
                    style={{ width: p.width || '100%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          9. CAMPUS LIFE MASONRY GALLERY + LIGHTBOX
         ======================================================== */}
      <section id="gallery" className="bg-white text-[#0f172a] py-20 md:py-24">
        <div className="container mx-auto px-6">
          <div className="flex items-end justify-between gap-8 mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-[#0f172a]">
                Campus <span className="text-emerald-500">Life</span>
              </h2>
              <p className="text-gray-600 mt-4 text-lg">
                Experience vibrant campus life, modern facilities, and memorable moments
              </p>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <span className="inline-block w-3 h-3 rounded-full bg-emerald-500" />
              <span className="inline-block w-3 h-3 rounded-full bg-blue-500" />
              <span className="inline-block w-3 h-3 rounded-full bg-violet-500" />
            </div>
          </div>

          <div className="campus-gallery">
            {gallery.map((item, i) => (
              <div
                key={i}
                role="button"
                tabIndex={0}
                onClick={() => setLightboxIdx(i)}
                onKeyDown={(e) => e.key === 'Enter' && setLightboxIdx(i)}
                className={`gallery-item ${item.wide ? 'wide' : ''}`}
              >
                <figure>
                  <img src={item.src} alt={item.title} />
                  <figcaption>{item.title}</figcaption>
                </figure>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <a
              href="#hero"
              className="btn-pulse inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-all duration-300"
            >
              🎯 Apply Now for MBA {page.session || '2026-27'}
            </a>
          </div>
        </div>

        {/* Lightbox */}
        {lightboxIdx !== null && gallery[lightboxIdx] && (
          <div
            className="fixed inset-0 z-[80] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-200"
            onClick={() => setLightboxIdx(null)}
          >
            <div className="relative max-w-5xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close"
                className="fixed top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xl flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + gallery.length) % gallery.length)}
                aria-label="Previous"
                className="fixed left-2 sm:left-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-2xl flex items-center justify-center cursor-pointer"
              >
                ‹
              </button>
              <img
                src={gallery[lightboxIdx].src}
                alt={gallery[lightboxIdx].title}
                className="max-h-[75vh] sm:max-h-[80vh] max-w-full rounded-2xl shadow-2xl object-contain bg-white"
              />
              <div className="mt-4 text-white font-bold text-base sm:text-lg text-center px-4">{gallery[lightboxIdx].title}</div>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % gallery.length)}
                aria-label="Next"
                className="fixed right-2 sm:right-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-2xl flex items-center justify-center cursor-pointer"
              >
                ›
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================
          10. IEM IN MEDIA + STUDENT SUCCESS STORIES
         ======================================================== */}
      <section className="py-16 md:py-20 bg-slate-100 text-[#0f172a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-8 text-[#0f172a]">
                <span>IEM</span> <span className="text-gray-600">In Media</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {(page.mediaImages || []).map((img, i) => (
                  <div key={i} className="news-card">
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div
              className="flex flex-col"
              onMouseEnter={() => setTestimonialHovered(true)}
              onMouseLeave={() => setTestimonialHovered(false)}
            >
              <h2 className="text-3xl md:text-4xl font-black mb-8 lg:text-right text-[#0f172a]">
                <span className="text-emerald-500">Student</span>{' '}
                <span className="text-gray-600">Success Stories</span>
              </h2>

              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(${-testimonialSlide * 100}%)` }}
                >
                  {storySlides.map((slidePair, sIdx) => (
                    <div key={sIdx} className="w-full shrink-0">
                      <div className="grid sm:grid-cols-2 gap-6">
                        {slidePair.map((st, idx) => (
                          <div key={idx} className="flex items-start gap-4">
                            <img
                              src={st.image}
                              alt={st.name}
                              className="w-14 h-14 rounded-full object-cover ring-4 ring-white shadow-lg shrink-0"
                            />
                            <div className="testimonial-content bg-white rounded-2xl p-5 shadow-xl flex-1">
                              <div className="testimonial-badge mb-3">{st.batch}</div>
                              <p className="text-gray-700 text-sm leading-relaxed">{st.quote}</p>
                              <div className="mt-4">
                                <div className="font-bold text-gray-900">{st.name}</div>
                                <div className="text-gray-500 text-xs">{st.role}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-center gap-2.5">
                  {storySlides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setTestimonialSlide(idx)}
                      aria-label={`Testimonial slide ${idx + 1}`}
                      className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                        testimonialSlide === idx ? 'bg-emerald-500 scale-125' : 'bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          11. FAQ SECTION
         ======================================================== */}
      <section className="bg-gradient-to-br from-blue-800 to-violet-800 py-20 md:py-24 text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-6 text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-white/80 text-center mb-16 text-lg">
            Get answers to common queries about IEM MBA {page.session || '2026-27'} programs
          </p>

          <div className="max-w-4xl mx-auto space-y-6">
            {(page.faqs || []).map((faq, idx) => (
              <details
                key={idx}
                className="faq-card glass-card rounded-2xl p-6 border border-white/15 backdrop-blur-lg"
              >
                <summary className="flex items-center justify-between cursor-pointer select-none text-lg font-semibold text-white">
                  <span>{faq.q}</span>
                  <span className="faq-icon inline-flex w-8 h-8 rounded-full bg-white/15 items-center justify-center transition-transform duration-300 shrink-0 ml-4">
                    +
                  </span>
                </summary>
                <div className="pt-5 text-white/90 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          12. FOOTER
         ======================================================== */}
      <footer className="bg-[#0f172a] pt-14 pb-24 sm:py-16 text-white">
        <div className="container mx-auto px-6">
          <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/60 text-sm text-center md:text-left">
              {page.footerText ||
                '© 2026 Institute of Engineering & Management, Kolkata • Admissions 2026-27 • Powered by MBA Vidya.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <Link to="/" className="text-white/70 hover:text-white transition-colors">
                MBA Vidya Home
              </Link>
              <Link to="/colleges" className="text-white/70 hover:text-white transition-colors">
                All 64 Colleges
              </Link>
              <a href={iemTelHref} className="text-emerald-400 hover:text-emerald-300 font-semibold">
                {iemPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ========================================================
          13. DOWNLOAD BROCHURE / APPLY MODAL
         ======================================================== */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[75] overflow-y-auto bg-black/75 backdrop-blur-sm flex justify-center items-center p-4 animate-in fade-in duration-200"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg mx-auto bg-[#0f172a] rounded-3xl p-8 border border-white/15 shadow-2xl mt-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-white text-3xl font-light leading-none z-10 hover:text-emerald-400 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              &times;
            </button>

            <div className="bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl -mt-12 mb-8 px-8 py-6 shadow-2xl">
              <h3 className="text-2xl font-bold text-white">
                {page.hero?.modalTitle || 'Apply For MBA 2026-27'}
              </h3>
              <p className="text-white/90 text-sm mt-1">
                {page.hero?.modalSubtitle || 'Fill out the form to get instant access'}
              </p>
            </div>

            <form className="space-y-4" onSubmit={(e) => handleLeadSubmit(e, 'modal')}>
              <input
                name="fullName"
                value={modalForm.fullName}
                onChange={(e) => setModalForm({ ...modalForm, fullName: e.target.value })}
                className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                placeholder="Full Name *"
                required
              />
              <input
                name="emailAddress"
                type="email"
                value={modalForm.emailAddress}
                onChange={(e) => setModalForm({ ...modalForm, emailAddress: e.target.value })}
                className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                placeholder="Email Address *"
                required
              />
              <input
                name="phoneNumber"
                type="tel"
                value={modalForm.phoneNumber}
                onChange={(e) => setModalForm({ ...modalForm, phoneNumber: e.target.value })}
                className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                placeholder="Phone Number *"
                required
              />
              <input
                name="currentLocation"
                type="text"
                value={modalForm.currentLocation}
                onChange={(e) => setModalForm({ ...modalForm, currentLocation: e.target.value })}
                className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                placeholder="Current Location *"
                required
              />
              <input
                name="specialization"
                type="text"
                value={modalForm.specialization}
                onChange={(e) => setModalForm({ ...modalForm, specialization: e.target.value })}
                className="form-input w-full px-5 py-4 rounded-xl bg-white/95 text-[#0f172a] border-2 border-transparent focus:border-blue-500 focus:outline-none"
                placeholder="Choose Specialization *"
                required
              />
              <button
                type="submit"
                disabled={submittingForm === 'modal'}
                className="btn-pulse w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold hover:from-emerald-600 hover:to-emerald-700 cursor-pointer disabled:opacity-60"
              >
                {submittingForm === 'modal' ? 'Processing...' : 'Get Admission Details'}
              </button>
            </form>
            <p className="text-xs text-white/70 mt-6 text-center">
              By submitting, you agree to receive information about IEM MBA {page.session || '2026-27'} programs.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
